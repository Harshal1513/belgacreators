import { useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import toast from 'react-hot-toast'
import Navbar from '../../components/layout/Navbar'

export default function AuthPage() {
  const [params] = useSearchParams()
  const [tab, setTab] = useState(params.get('tab') === 'signup' ? 'signup' : 'signin')
  const [role, setRole] = useState('creator')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const { signIn, signUp } = useAuthStore()
  const navigate = useNavigate()

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (tab === 'signup') {
        if (!form.name || !form.email || !form.password) { toast.error('Fill all fields'); return }
        if (form.password.length < 6) { toast.error('Password min 6 chars'); return }
        await signUp({ ...form, role })
        toast.success('Account created! Check email to confirm.')
        navigate(role === 'creator' ? '/creator/dashboard' : '/brand/dashboard')
      } else {
        await signIn({ email: form.email, password: form.password })
        toast.success('Welcome back!')
        const { role: r } = useAuthStore.getState()
        navigate(r === 'creator' ? '/creator/dashboard' : '/brand/dashboard')
      }
    } catch (err) {
      toast.error(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream contour">
      <Navbar />
      <div className="flex items-center justify-center min-h-screen px-4" style={{ paddingTop: 'calc(var(--nav-h) + 32px)', paddingBottom: '40px' }}>
        <div className="w-full max-w-md bg-white rounded-[26px] p-10 shadow-[0_28px_72px_rgba(0,0,0,.1)] animate-[slideUp_.4s_cubic-bezier(.22,1,.36,1)]"
          style={{ animation: 'slideUp .4s cubic-bezier(.22,1,.36,1)' }}>

          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center">
              <span className="text-xl font-black tracking-tight">Belga</span>
              <span className="bg-[var(--black)] text-[var(--cream)] px-2 py-0.5 rounded-md text-sm font-black ml-1">Creators</span>
            </Link>
          </div>

          <h2 className="text-[28px] font-black tracking-tight text-center mb-2">
            {tab === 'signup' ? 'Create your account' : 'Welcome back'}
          </h2>
          <p className="text-[var(--gray)] text-center mb-6 text-sm">
            {tab === 'signup' ? "Join Belgaum's creator–brand platform" : 'Sign in to BelgaCreators'}
          </p>

          {/* Role selector — only on signup */}
          {tab === 'signup' && (
            <div className="grid grid-cols-2 gap-3 mb-5">
              {[
                { id: 'creator', icon: '🎨', label: 'Creator', desc: 'I make content' },
                { id: 'brand', icon: '🏢', label: 'Brand', desc: 'I run a business' },
              ].map(r => (
                <button key={r.id} type="button" onClick={() => setRole(r.id)}
                  className={`border-2 rounded-2xl p-5 text-center transition-all ${role === r.id ? 'border-[var(--purple)] bg-[rgba(123,47,224,.05)]' : 'border-[var(--border)] hover:border-[rgba(123,47,224,.4)] hover:-translate-y-0.5'}`}>
                  <div className="text-3xl mb-2">{r.icon}</div>
                  <div className="text-sm font-black">{r.label}</div>
                  <div className="text-xs text-[var(--gray)] mt-1">{r.desc}</div>
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === 'signup' && (
              <div>
                <label className="form-label">Full Name</label>
                <input className="form-input" placeholder="Priya Desai" value={form.name} onChange={set('name')} required/>
              </div>
            )}
            <div>
              <label className="form-label">Email</label>
              <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} required/>
            </div>
            <div>
              <label className="form-label">Password</label>
              <input className="form-input" type="password" placeholder={tab === 'signup' ? 'Min 6 characters' : 'Your password'} value={form.password} onChange={set('password')} required/>
            </div>
            <button type="submit" disabled={loading}
              className="btn-orange w-full justify-center text-[15px] mt-2 disabled:opacity-60">
              {loading ? '...' : tab === 'signup' ? 'Create Account →' : 'Sign In →'}
            </button>
          </form>

          {/* Toggle */}
          <p className="text-center text-sm text-[var(--gray)] mt-5">
            {tab === 'signup' ? 'Already have an account? ' : "Don't have one? "}
            <button onClick={() => setTab(tab === 'signup' ? 'signin' : 'signup')}
              className="text-[var(--purple)] font-bold hover:underline">
              {tab === 'signup' ? 'Sign in' : 'Sign up'}
            </button>
          </p>

          {/* Demo buttons */}
          <div className="mt-6 pt-5 border-t border-[var(--border)]">
            <p className="text-center text-xs font-bold text-[var(--gray)] uppercase tracking-wider mb-3">Quick Demo</p>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => { setForm({ email: 'demo.creator@belgacreators.in', password: 'demo1234', name: 'Demo Creator' }); setRole('creator'); setTab('signin') }}
                className="btn-sm-ghost text-center">Creator Demo</button>
              <button onClick={() => { setForm({ email: 'demo.brand@belgacreators.in', password: 'demo1234', name: 'Demo Brand' }); setRole('brand'); setTab('signin') }}
                className="btn-sm-ghost text-center">Brand Demo</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
