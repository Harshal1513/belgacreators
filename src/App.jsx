import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useAuthStore } from './store/authStore'
import Cursor from './components/ui/Cursor'
import ProtectedRoute from './components/layout/ProtectedRoute'
import HomePage from './pages/public/HomePage'
import ExplorePage from './pages/public/ExplorePage'
import CreatorProfilePage from './pages/public/CreatorProfilePage'
import { ForCreatorsPage, ForBrandsPage, HowItWorksPage } from './pages/public/InfoPages'
import AuthPage from './pages/auth/AuthPage'
import CreatorDashboard from './pages/creator/CreatorDashboard'
import BrandDashboard from './pages/brand/BrandDashboard'

export default function App() {
  const { initialize } = useAuthStore()
  useEffect(() => { initialize() }, [])
  return (
    <BrowserRouter>
      <Cursor />
      <Toaster position="bottom-right" toastOptions={{ style: { fontFamily: '"Helvetica Neue", Arial, sans-serif', fontWeight: 700, borderRadius: 13, fontSize: 14 }, success: { iconTheme: { primary: '#7B2FE0', secondary: '#fff' } }, error: { iconTheme: { primary: '#E8431A', secondary: '#fff' } } }}/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/explore/:id" element={<CreatorProfilePage />} />
        <Route path="/for-creators" element={<ForCreatorsPage />} />
        <Route path="/for-brands" element={<ForBrandsPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/creator/*" element={<ProtectedRoute requiredRole="creator"><CreatorDashboard /></ProtectedRoute>} />
        <Route path="/brand/*" element={<ProtectedRoute requiredRole="brand"><BrandDashboard /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
