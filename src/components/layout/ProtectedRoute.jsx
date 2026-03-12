import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'

export default function ProtectedRoute({ children, requiredRole }) {
  const { user, role, loading } = useAuthStore()
  const location = useLocation()

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[var(--purple)] border-t-transparent rounded-full animate-spin mx-auto mb-4"/>
          <p className="font-bold text-[var(--gray)]">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) return <Navigate to="/auth" state={{ from: location }} replace />
  if (requiredRole && role !== requiredRole) {
    return <Navigate to={role === 'creator' ? '/creator/dashboard' : '/brand/dashboard'} replace />
  }

  return children
}
