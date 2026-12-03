export interface ApiSuccessEnvelope<TData, TMeta = unknown> {
  success: true
  data: TData
  meta?: TMeta
}

export interface ApiErrorEnvelope {
  success: false
  error: {
    code: string
    message: string
    details?: unknown
  }
}

export type ApiEnvelope<TData, TMeta = unknown> =
  | ApiSuccessEnvelope<TData, TMeta>
  | ApiErrorEnvelope

export class ApiError extends Error {
  readonly status: number
  readonly code: string
  readonly details?: unknown

  constructor(status: number, code: string, message: string, details?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.details = details
  }
}

export type QueryParamValue = string | number | boolean | null | undefined

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  query?: Record<string, QueryParamValue>
  body?: unknown
  headers?: HeadersInit
  signal?: AbortSignal
  skipUnauthorizedHandler?: boolean
}

export type UnauthorizedHandler = (context: { path: string; error: ApiError }) => void

let unauthorizedHandler: UnauthorizedHandler | null = null

export function setUnauthorizedHandler(handler: UnauthorizedHandler | null): void {
  unauthorizedHandler = handler
}

const RAW_API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1'
export const API_BASE_URL = RAW_API_URL.replace(/\/+$/, '')

function buildRequestUrl(path: string, query?: Record<string, QueryParamValue>): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const url = `${API_BASE_URL}${normalizedPath}`
  if (!query) return url

  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== '') {
      params.set(key, String(value))
    }
  }
  const qs = params.toString()
  return qs ? `${url}?${qs}` : url
}

export async function apiRequest<TData, TMeta = undefined>(
  path: string,
  options: ApiRequestOptions = {}
): Promise<{ data: TData; meta?: TMeta }> {
  const { method = 'GET', query, body, headers: customHeaders, signal } = options
  const url = buildRequestUrl(path, query)

  const headers = new Headers(customHeaders)
  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json')
  }

  let preparedBody: BodyInit | undefined
  if (body instanceof FormData) {
    // Let the browser set Content-Type with the correct multipart boundary
    headers.delete('Content-Type')
    preparedBody = body
  } else if (body !== undefined) {
    if (!headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json')
    }
    preparedBody = JSON.stringify(body)
  }

  let response: Response
  try {
    response = await fetch(url, {
      method,
      headers,
      body: preparedBody,
      credentials: 'include',
      signal,
    })
  } catch (err) {
    throw new ApiError(
      0,
      'NETWORK_ERROR',
      err instanceof Error ? err.message : 'Unable to reach the server.'
    )
  }

  if (response.status === 204) {
    return { data: undefined as TData }
  }

  let parsed: ApiEnvelope<TData, TMeta> | null = null
  try {
    parsed = (await response.json()) as ApiEnvelope<TData, TMeta>
  } catch {
    parsed = null
  }

  if (!response.ok || !parsed || parsed.success === false) {
    const errorBody = parsed && parsed.success === false ? parsed.error : undefined
    const apiError = new ApiError(
      response.status,
      errorBody?.code ?? `HTTP_${response.status}`,
      errorBody?.message ?? (response.statusText || 'Request failed'),
      errorBody?.details
    )
    if (
      response.status === 401 &&
      !options.skipUnauthorizedHandler &&
      unauthorizedHandler
    ) {
      unauthorizedHandler({ path, error: apiError })
    }
    throw apiError
  }

  return {
    data: parsed.data,
    meta: parsed.meta,
  }
}

export const api = {
  request: apiRequest,

  async get<TData>(
    path: string,
    options?: Omit<ApiRequestOptions, 'method' | 'body'>
  ): Promise<TData> {
    const res = await apiRequest<TData>(path, { ...options, method: 'GET' })
    return res.data
  },

  async post<TData>(
    path: string,
    body?: unknown,
    options?: Omit<ApiRequestOptions, 'method' | 'body'>
  ): Promise<TData> {
    const res = await apiRequest<TData>(path, { ...options, method: 'POST', body })
    return res.data
  },

  async put<TData>(
    path: string,
    body?: unknown,
    options?: Omit<ApiRequestOptions, 'method' | 'body'>
  ): Promise<TData> {
    const res = await apiRequest<TData>(path, { ...options, method: 'PUT', body })
    return res.data
  },

  async patch<TData>(
    path: string,
    body?: unknown,
    options?: Omit<ApiRequestOptions, 'method' | 'body'>
  ): Promise<TData> {
    const res = await apiRequest<TData>(path, { ...options, method: 'PATCH', body })
    return res.data
  },

  async delete<TData = void>(
    path: string,
    options?: Omit<ApiRequestOptions, 'method' | 'body'>
  ): Promise<TData> {
    const res = await apiRequest<TData>(path, { ...options, method: 'DELETE' })
    return res.data
  },

  async upload<TData>(
    path: string,
    formData: FormData,
    options?: Omit<ApiRequestOptions, 'method' | 'body'>
  ): Promise<TData> {
    const res = await apiRequest<TData>(path, { ...options, method: 'POST', body: formData })
    return res.data
  },
}
