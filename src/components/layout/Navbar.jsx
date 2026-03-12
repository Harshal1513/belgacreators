import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import toast from 'react-hot-toast'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { user, role, signOut } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSignOut = async () => {
    await signOut()
    toast.success('Signed out successfully')
    navigate('/')
  }

  const dashLink = role === 'creator' ? '/creator/dashboard' : '/brand/dashboard'

  return (
    <nav style={{ height: 'var(--nav-h)' }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-cream/95 backdrop-blur-xl shadow-[0_1px_0_#DDD8CF]' : ''}`}>
      <div className="max-w-[1280px] mx-auto h-full flex items-center justify-between px-4 md:px-16">

        {/* Logo */}
        <Link to="/" className="flex items-center group">
          <span className="text-[26px] font-black tracking-[-1.5px]">Belga</span>
          <span className="bg-[var(--black)] text-[var(--cream)] px-2 py-1 rounded-[7px] text-[14px] font-black tracking-[-0.5px] shadow-[3px_3px_0_rgba(0,0,0,.25)] ml-1 transition-transform group-hover:translate-x-[-1px] group-hover:translate-y-[-1px]">
            Creators
          </span>
        </Link>

        {/* Center nav */}
        <div className="hidden md:flex gap-0.5 bg-white/50 border border-black/10 rounded-full px-1.5 py-1.5 backdrop-blur-sm">
          {[
            { label: 'Explore Creators', path: '/explore' },
            { label: 'For Creators', path: '/for-creators' },
            { label: 'For Brands', path: '/for-brands' },
            { label: 'How It Works', path: '/how-it-works' },
          ].map(({ label, path }) => (
            <Link key={path} to={path}
              className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-colors ${location.pathname === path ? 'bg-[var(--black)] text-white' : 'hover:bg-black/7'}`}>
              {label}
            </Link>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link to={dashLink}
                className="text-[13.5px] font-semibold px-4 py-2 rounded-full hover:bg-black/7 transition-colors">
                Dashboard
              </Link>
              <button onClick={handleSignOut}
                className="btn-orange !text-[13.5px] !py-2.5 !px-5">
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/auth" className="text-[13.5px] font-semibold px-4 py-2 rounded-full hover:bg-black/7 transition-colors">
                Sign in
              </Link>
              <Link to="/auth?tab=signup"
                className="flex items-center gap-1.5 text-[13.5px] font-bold text-white bg-[var(--black)] px-5 py-2.5 rounded-full transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,0,0,.3)]">
                Get Started <span>→</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
