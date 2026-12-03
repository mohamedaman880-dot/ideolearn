import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ScrollManager } from '@/components/routing/ScrollManager'
import { TableSkeleton } from '@/components/ui/States'
import { AuthProvider } from '@/context/AuthContext'
import { CmsProvider } from '@/context/CmsContext'
import { LanguageProvider } from '@/context/LanguageContext'
import { ThemeProvider } from '@/context/ThemeContext'
import { ToastProvider } from '@/context/ToastContext'
import { AdminLayout } from '@/layouts/AdminLayout'
import { PublicLayout } from '@/layouts/PublicLayout'
import { ArticleDetailPage } from '@/pages/public/ArticleDetailPage'
import { ArticlesPage } from '@/pages/public/ArticlesPage'
import { FaqsPage } from '@/pages/public/FaqsPage'
import { HomePage } from '@/pages/public/HomePage'
import { ProgramDetailPage } from '@/pages/public/ProgramDetailPage'
import { ProgramsPage } from '@/pages/public/ProgramsPage'
import { ServicesPage } from '@/pages/public/ServicesPage'
import { UniversitiesPage } from '@/pages/public/UniversitiesPage'
import { UniversityDetailPage } from '@/pages/public/UniversityDetailPage'

// Lazy-load Admin CMS routes so the public student bundle remains lean
const AdminLoginPage = lazy(() =>
  import('@/pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage }))
)
const AdminDashboardPage = lazy(() =>
  import('@/pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
)
const AdminUniversitiesPage = lazy(() =>
  import('@/pages/admin/AdminUniversitiesPage').then((m) => ({ default: m.AdminUniversitiesPage }))
)
const AdminProgramsPage = lazy(() =>
  import('@/pages/admin/AdminProgramsPage').then((m) => ({ default: m.AdminProgramsPage }))
)
const AdminServicesPage = lazy(() =>
  import('@/pages/admin/AdminServicesPage').then((m) => ({ default: m.AdminServicesPage }))
)
const AdminArticlesPage = lazy(() =>
  import('@/pages/admin/AdminArticlesPage').then((m) => ({ default: m.AdminArticlesPage }))
)
const AdminFaqsPage = lazy(() =>
  import('@/pages/admin/AdminFaqsPage').then((m) => ({ default: m.AdminFaqsPage }))
)
const AdminMediaPage = lazy(() =>
  import('@/pages/admin/AdminMediaPage').then((m) => ({ default: m.AdminMediaPage }))
)
const AdminSectionsPage = lazy(() =>
  import('@/pages/admin/AdminSectionsPage').then((m) => ({ default: m.AdminSectionsPage }))
)
const AdminSettingsPage = lazy(() =>
  import('@/pages/admin/AdminSettingsPage').then((m) => ({ default: m.AdminSettingsPage }))
)
const AdminAuditLogsPage = lazy(() =>
  import('@/pages/admin/AdminAuditLogsPage').then((m) => ({ default: m.AdminAuditLogsPage }))
)

function AdminFallback() {
  return (
    <div className="container-page py-12">
      <TableSkeleton rows={6} />
    </div>
  )
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ToastProvider>
          <BrowserRouter>
            <AuthProvider>
              <CmsProvider>
                <ScrollManager />
              <Suspense fallback={<AdminFallback />}>
                <Routes>
                  {/* Public Student Website */}
                  <Route element={<PublicLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/universities" element={<UniversitiesPage />} />
                    <Route path="/universities/:slug" element={<UniversityDetailPage />} />
                    <Route path="/programs" element={<ProgramsPage />} />
                    <Route path="/programs/:slug" element={<ProgramDetailPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/articles" element={<ArticlesPage />} />
                    <Route path="/articles/:slug" element={<ArticleDetailPage />} />
                    <Route path="/faqs" element={<FaqsPage />} />
                  </Route>

                  {/* Private Admin CMS */}
                  <Route path="/admin/login" element={<AdminLoginPage />} />
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminDashboardPage />} />
                    <Route path="universities" element={<AdminUniversitiesPage />} />
                    <Route path="programs" element={<AdminProgramsPage />} />
                    <Route path="services" element={<AdminServicesPage />} />
                    <Route path="articles" element={<AdminArticlesPage />} />
                    <Route path="faqs" element={<AdminFaqsPage />} />
                    <Route path="media" element={<AdminMediaPage />} />
                    <Route path="sections" element={<AdminSectionsPage />} />
                    <Route path="settings" element={<AdminSettingsPage />} />
                    <Route path="audit-logs" element={<AdminAuditLogsPage />} />
                  </Route>

                  {/* Fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </CmsProvider>
          </AuthProvider>
        </BrowserRouter>
      </ToastProvider>
    </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
