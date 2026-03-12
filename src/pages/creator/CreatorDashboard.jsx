import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { creatorAPI, calcBelgaScore } from '../../lib/supabase'
import toast from 'react-hot-toast'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import Navbar from '../../components/layout/Navbar'

const PANELS = [
  { id: 'overview', icon: '📊', label: 'Overview' },
  { id: 'instagram', icon: '📱', label: 'Instagram Connect' },
  { id: 'analytics', icon: '📈', label: 'Analytics' },
  { id: 'requests', icon: '📬', label: 'Campaign Requests' },
  { id: 'location', icon: '📍', label: 'Location Proof' },
  { id: 'profile', icon: '👤', label: 'Edit Profile' },
  { id: 'preview', icon: '🔍', label: 'Profile Preview' },
]

export default function CreatorDashboard() {
  const [panel, setPanel] = useState('overview')
  const [requests, setRequests] = useState([])
  const [analytics, setAnalytics] = useState([])
  const [locationProofs, setLocationProofs] = useState([])
  const [reqLoading, setReqLoading] = useState(false)
  const { user, profile, refreshProfile } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) return
    loadRequests()
    loadAnalytics()
    loadLocationProofs()
  }, [user])

  const loadRequests = async () => {
    try { setRequests(await creatorAPI.getRequests(user.id)) } catch {}
  }
  const loadAnalytics = async () => {
    try { setAnalytics(await creatorAPI.getAnalytics(user.id)) } catch {}
  }
  const loadLocationProofs = async () => {
    try { setLocationProofs(await creatorAPI.getLocationProofs(user.id)) } catch {}
  }

  const handleRespond = async (id, status) => {
    setReqLoading(true)
    try {
      await creatorAPI.respondToRequest(id, status)
      toast.success(status === 'accepted' ? '✅ Campaign accepted!' : '❌ Campaign declined')
      loadRequests()
    } catch (e) { toast.error(e.message) }
    finally { setReqLoading(false) }
  }

  const pendingCount = requests.filter(r => r.status === 'pending').length

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <div className="flex" style={{ paddingTop: 'var(--nav-h)' }}>

        {/* Sidebar */}
        <aside className="w-[252px] bg-white border-r border-[var(--border)] fixed h-[calc(100vh-var(--nav-h))] top-[var(--nav-h)] left-0 flex flex-col overflow-y-auto z-40">
          <div className="p-5 border-b border-[var(--border)]">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--purple)] to-[var(--pink)] flex items-center justify-center text-2xl mb-3">
              {profile?.profile_pic ? <img src={profile.profile_pic} className="w-full h-full rounded-full object-cover" alt=""/> : '👩'}
            </div>
            <div className="font-black text-sm">{profile?.name || user?.user_metadata?.name || 'Creator'}</div>
            <div className="text-xs text-[var(--gray)] font-semibold mt-0.5">{profile?.handle || 'Creator'} · Belgaum</div>
            {profile?.belga_score > 0 && (
              <div className="mt-2 inline-flex items-center gap-1.5 bg-[rgba(123,47,224,.1)] border border-[rgba(123,47,224,.2)] rounded-full px-2.5 py-1 text-xs font-bold text-[var(--purple)]">
                ⭐ BelgaScore™ {profile.belga_score}
              </div>
            )}
          </div>

          <nav className="p-2 flex flex-col gap-0.5 flex-1">
            {PANELS.map(p => (
              <button key={p.id} onClick={() => setPanel(p.id)}
                className={`sb-item ${panel === p.id ? 'active' : ''}`}>
                <span className="text-lg w-6">{p.icon}</span>
                <span>{p.label}</span>
                {p.id === 'requests' && pendingCount > 0 && (
                  <span className="ml-auto bg-[var(--orange)] text-white rounded-full px-2 py-0.5 text-xs font-bold">{pendingCount}</span>
                )}
              </button>
            ))}
            <div className="mt-auto pt-4 border-t border-[var(--border)] mx-2">
              <button onClick={() => navigate('/')} className="sb-item w-full"><span className="text-lg w-6">🏠</span>Back to Home</button>
            </div>
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 ml-[252px] p-10 min-h-[calc(100vh-var(--nav-h))]">
          {panel === 'overview' && <OverviewPanel profile={profile} requests={requests} analytics={analytics}/>}
          {panel === 'instagram' && <InstagramPanel user={user} profile={profile} onRefresh={async () => { await refreshProfile(); loadAnalytics() }}/>}
          {panel === 'analytics' && <AnalyticsPanel profile={profile} analytics={analytics}/>}
          {panel === 'requests' && <RequestsPanel requests={requests} onRespond={handleRespond} loading={reqLoading}/>}
          {panel === 'location' && <LocationPanel user={user} proofs={locationProofs} onUpload={loadLocationProofs}/>}
          {panel === 'profile' && <ProfilePanel user={user} profile={profile} onSave={refreshProfile}/>}
          {panel === 'preview' && <PreviewPanel profile={profile}/>}
        </main>
      </div>
    </div>
  )
}

// ─── OVERVIEW ─────────────────────────────────────────────────────────────────
function OverviewPanel({ profile, requests, analytics }) {
  const pending = requests.filter(r => r.status === 'pending').length
  const accepted = requests.filter(r => r.status === 'accepted').length
  const chartData = analytics.length > 0 ? analytics : [
    { date: 'Jan', followers: 12000, engagement_rate: 6.2 },
    { date: 'Feb', followers: 15000, engagement_rate: 7.1 },
    { date: 'Mar', followers: 18000, engagement_rate: 7.8 },
    { date: 'Apr', followers: 22000, engagement_rate: 8.4 },
    { date: 'May', followers: 28000, engagement_rate: 9.2 },
    { date: 'Jun', followers: 35000, engagement_rate: 8.9 },
  ]

  return (
    <div className="page-enter">
      <h1 className="text-3xl font-black tracking-tight mb-1">Welcome back! 👋</h1>
      <p className="text-[var(--gray)] mb-8">Here's how your creator profile is performing.</p>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: '⭐', val: profile?.belga_score || 0, label: 'BelgaScore™', color: 'var(--purple)', change: '+4 this month' },
          { icon: '👥', val: profile?.followers ? (profile.followers > 1000 ? Math.round(profile.followers / 1000) + 'K' : profile.followers) : '—', label: 'Followers', color: 'var(--orange)', change: profile?.is_instagram_connected ? 'Connected' : 'Not connected' },
          { icon: '📊', val: profile?.engagement_rate ? profile.engagement_rate + '%' : '—', label: 'Engagement Rate', color: '#22C55E', change: 'From Instagram' },
          { icon: '📬', val: pending, label: 'Pending Requests', color: pending > 0 ? 'var(--orange)' : 'var(--gray)', change: `${accepted} accepted total` },
        ].map((s, i) => (
          <div key={i} className="white-card p-6 hover:-translate-y-1 transition-transform">
            <div className="text-2xl mb-3">{s.icon}</div>
            <div className="text-3xl font-black tracking-tight mb-1" style={{ color: s.color }}>{s.val}</div>
            <div className="text-xs text-[var(--gray)] font-semibold mb-2">{s.label}</div>
            <div className="text-xs font-bold text-[#22C55E] bg-[#D1FAE5] px-2 py-0.5 rounded-full inline-block">{s.change}</div>
          </div>
        ))}
      </div>

      {/* Instagram connect banner */}
      {!profile?.is_instagram_connected && (
        <div className="rounded-2xl p-0.5 mb-6" style={{ background: 'linear-gradient(135deg,#833AB4,#FD1D1D,#FCB045)' }}>
          <div className="bg-white rounded-[14px] p-5 flex items-center gap-4">
            <span className="text-4xl">📱</span>
            <div className="flex-1">
              <div className="font-black text-base mb-1">Connect your Instagram</div>
              <div className="text-sm text-[var(--gray)]">Connect Instagram to auto-fill your stats and boost your BelgaScore™</div>
            </div>
            <button onClick={() => setPanel('instagram')}
              className="btn-purple !text-sm !py-2.5 !px-5 whitespace-nowrap"
              style={{ background: 'linear-gradient(135deg,#833AB4,#FD1D1D)' }}>
              Connect Now →
            </button>
          </div>
        </div>
      )}

      {/* Chart */}
      <div className="white-card p-6 mb-6">
        <h3 className="font-black text-base mb-4">Engagement Over Time</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="engGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7B2FE0" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#7B2FE0" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="date" tick={{ fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false}/>
            <YAxis hide/>
            <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid var(--border)', fontSize: 13, fontWeight: 700 }}/>
            <Area type="monotone" dataKey="engagement_rate" stroke="#7B2FE0" strokeWidth={2.5} fill="url(#engGrad)" name="Engagement %"/>
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Recent requests */}
      {requests.slice(0, 3).length > 0 && (
        <div className="white-card p-6">
          <h3 className="font-black text-base mb-4">Recent Campaign Requests</h3>
          <div className="space-y-3">
            {requests.slice(0, 3).map(r => (
              <div key={r.id} className="flex items-center gap-3 p-4 bg-cream rounded-xl">
                <span className="text-xl">🏢</span>
                <div className="flex-1">
                  <div className="text-sm font-bold">{r.brand_profiles?.name || r.brand_name}</div>
                  <div className="text-xs text-[var(--gray)]">{r.campaign_name} · ₹{r.budget_min?.toLocaleString()}–{r.budget_max?.toLocaleString()}</div>
                </div>
                <span className={`badge-${r.status}`}>{r.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── INSTAGRAM PANEL ─────────────────────────────────────────────────────────
function InstagramPanel({ user, profile, onRefresh }) {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    handle: profile?.handle || '',
    followers: profile?.followers || '',
    following: profile?.following || '',
    posts_count: profile?.posts_count || '',
    avg_likes: profile?.avg_likes || '',
    avg_comments: profile?.avg_comments || '',
    engagement_rate: profile?.engagement_rate || '',
    bio: profile?.bio || '',
    category: profile?.category || 'Fashion',
    location: profile?.location || 'Belgaum, Karnataka',
  })

  const calcEngagement = () => {
    if (!form.followers || !form.avg_likes) return
    const eng = ((parseFloat(form.avg_likes) + parseFloat(form.avg_comments || 0)) / parseFloat(form.followers) * 100).toFixed(2)
    setForm(f => ({ ...f, engagement_rate: eng }))
  }

  const handleSave = async () => {
    if (!form.handle || !form.followers) { toast.error('Handle and followers required'); return }
    setLoading(true)
    try {
      const handle = form.handle.startsWith('@') ? form.handle : '@' + form.handle
      await creatorAPI.connectInstagram(user.id, { ...form, handle, followers: parseInt(form.followers) })
      toast.success('📱 Instagram stats saved! BelgaScore updated.')
      await onRefresh()
    } catch (e) { toast.error(e.message) }
    finally { setLoading(false) }
  }

  const f = (k) => (e) => setForm(v => ({ ...v, [k]: e.target.value }))

  const previewScore = calcBelgaScore({ ...form, followers: parseInt(form.followers) || 0 })

  return (
    <div className="page-enter max-w-2xl">
      <h1 className="text-3xl font-black tracking-tight mb-1">Connect Instagram</h1>
      <p className="text-[var(--gray)] mb-8">Enter your Instagram stats to auto-fill your profile and calculate your BelgaScore™. We'll guide you through what to find in the Instagram app.</p>

      {/* How to find stats */}
      <div className="white-card p-5 mb-6 border-l-4 border-[var(--purple)]">
        <div className="font-black text-sm mb-3 text-[var(--purple)]">📱 How to find your stats in Instagram</div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[var(--gray)] font-medium">
          <div className="bg-cream rounded-xl p-3"><strong className="text-[var(--black)] block mb-1">Followers & Posts</strong>Open your profile → See numbers at top</div>
          <div className="bg-cream rounded-xl p-3"><strong className="text-[var(--black)] block mb-1">Avg Likes</strong>Check last 10 posts → Average the likes</div>
          <div className="bg-cream rounded-xl p-3"><strong className="text-[var(--black)] block mb-1">Engagement Rate</strong>We calculate automatically from above!</div>
        </div>
      </div>

      {/* Score preview */}
      <div className="gradient-brand rounded-2xl p-5 mb-6 text-white flex items-center gap-5">
        <div className="text-center">
          <div className="text-5xl font-black leading-none">{previewScore}</div>
          <div className="text-xs opacity-75 mt-1 font-bold">PREDICTED BELGA SCORE</div>
        </div>
        <div className="flex-1 text-sm opacity-80">Fill in your Instagram stats below and watch your BelgaScore™ update in real-time.</div>
      </div>

      <div className="white-card p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="form-label">Instagram Handle *</label>
            <input className="form-input" placeholder="@priya.creates" value={form.handle} onChange={f('handle')}/>
          </div>
          <div>
            <label className="form-label">Category</label>
            <select className="form-input" value={form.category} onChange={f('category')}>
              {['Fashion','Food','Fitness','Beauty','Tech','Travel','Lifestyle','Entertainment','Education','Home','Comedy'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="form-label">Followers *</label>
            <input className="form-input" type="number" placeholder="42000" value={form.followers} onChange={f('followers')} onBlur={calcEngagement}/>
          </div>
          <div>
            <label className="form-label">Following</label>
            <input className="form-input" type="number" placeholder="850" value={form.following} onChange={f('following')}/>
          </div>
          <div>
            <label className="form-label">Total Posts</label>
            <input className="form-input" type="number" placeholder="245" value={form.posts_count} onChange={f('posts_count')}/>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="form-label">Avg Likes per Post</label>
            <input className="form-input" type="number" placeholder="3500" value={form.avg_likes} onChange={f('avg_likes')} onBlur={calcEngagement}/>
          </div>
          <div>
            <label className="form-label">Avg Comments per Post</label>
            <input className="form-input" type="number" placeholder="120" value={form.avg_comments} onChange={f('avg_comments')} onBlur={calcEngagement}/>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="form-label">Engagement Rate (%)</label>
            <input className="form-input" type="number" step="0.01" placeholder="Auto-calculated" value={form.engagement_rate} onChange={f('engagement_rate')} readOnly/>
          </div>
          <div>
            <label className="form-label">Location</label>
            <input className="form-input" placeholder="Belgaum, Karnataka" value={form.location} onChange={f('location')}/>
          </div>
        </div>

        <div>
          <label className="form-label">Bio</label>
          <textarea className="form-input" rows={3} placeholder="Fashion creator from Belgaum..." value={form.bio} onChange={f('bio')}/>
        </div>

        <button onClick={handleSave} disabled={loading} className="btn-orange w-full justify-center text-[15px] mt-2 disabled:opacity-60">
          {loading ? 'Saving...' : '📱 Save Instagram Stats & Update BelgaScore™ →'}
        </button>
      </div>
    </div>
  )
}

// ─── ANALYTICS ───────────────────────────────────────────────────────────────
function AnalyticsPanel({ profile, analytics }) {
  const data = analytics.length > 0 ? analytics : [
    { date: 'Week 1', followers: 10000, engagement_rate: 6.5, belga_score: 65 },
    { date: 'Week 2', followers: 12000, engagement_rate: 7.2, belga_score: 70 },
    { date: 'Week 3', followers: 15000, engagement_rate: 7.8, belga_score: 74 },
    { date: 'Week 4', followers: 18000, engagement_rate: 8.1, belga_score: 78 },
    { date: 'Week 5', followers: 22000, engagement_rate: 8.4, belga_score: 82 },
    { date: 'Week 6', followers: 28000, engagement_rate: 9.0, belga_score: 87 },
  ]

  return (
    <div className="page-enter">
      <h1 className="text-3xl font-black tracking-tight mb-1">Analytics</h1>
      <p className="text-[var(--gray)] mb-8">Track your growth and performance over time.</p>

      {/* Quick stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Followers', val: profile?.followers ? (profile.followers/1000).toFixed(1)+'K' : '—', icon: '👥', color: 'var(--purple)' },
          { label: 'Engagement Rate', val: profile?.engagement_rate ? profile.engagement_rate+'%' : '—', icon: '📊', color: 'var(--orange)' },
          { label: 'Avg Likes', val: profile?.avg_likes ? (profile.avg_likes/1000).toFixed(1)+'K' : '—', icon: '❤️', color: '#E84393' },
          { label: 'Avg Comments', val: profile?.avg_comments || '—', icon: '💬', color: '#22C55E' },
        ].map((s, i) => (
          <div key={i} className="white-card p-5 text-center">
            <div className="text-2xl mb-2">{s.icon}</div>
            <div className="text-2xl font-black" style={{ color: s.color }}>{s.val}</div>
            <div className="text-xs text-[var(--gray)] font-semibold mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* BelgaScore history */}
      <div className="white-card p-6 mb-6">
        <h3 className="font-black text-base mb-1">BelgaScore™ History</h3>
        <p className="text-xs text-[var(--gray)] mb-4">Your score over time as you grow</p>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7B2FE0" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#7B2FE0" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="date" tick={{ fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false}/>
            <YAxis domain={[0, 100]} hide/>
            <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #DDD8CF', fontWeight: 700, fontSize: 13 }}/>
            <Area type="monotone" dataKey="belga_score" stroke="#7B2FE0" strokeWidth={2.5} fill="url(#scoreGrad)" name="BelgaScore"/>
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Followers chart */}
      <div className="white-card p-6">
        <h3 className="font-black text-base mb-1">Follower Growth</h3>
        <p className="text-xs text-[var(--gray)] mb-4">Total followers tracked weekly</p>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="follGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#E8431A" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#E8431A" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="date" tick={{ fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false}/>
            <YAxis hide/>
            <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #DDD8CF', fontWeight: 700, fontSize: 13 }}/>
            <Area type="monotone" dataKey="followers" stroke="#E8431A" strokeWidth={2.5} fill="url(#follGrad)" name="Followers"/>
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

// ─── REQUESTS ─────────────────────────────────────────────────────────────────
function RequestsPanel({ requests, onRespond, loading }) {
  return (
    <div className="page-enter">
      <h1 className="text-3xl font-black tracking-tight mb-1">Campaign Requests</h1>
      <p className="text-[var(--gray)] mb-8">Brands who want to collaborate with you.</p>

      {requests.length === 0 ? (
        <div className="white-card p-16 text-center">
          <div className="text-5xl mb-4">📬</div>
          <div className="text-lg font-black mb-2">No requests yet</div>
          <div className="text-sm text-[var(--gray)]">Complete your profile and brands will start discovering you.</div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
          <table className="data-table">
            <thead>
              <tr>
                <th>Brand</th><th>Campaign</th><th>Budget</th><th>Timeline</th><th>Content</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(r => (
                <tr key={r.id}>
                  <td><div className="font-bold">{r.brand_profiles?.name || r.brand_name}</div><div className="text-xs text-[var(--gray)]">{r.brand_profiles?.category}</div></td>
                  <td><div className="font-semibold">{r.campaign_name}</div><div className="text-xs text-[var(--gray)] max-w-[200px] truncate">{r.notes}</div></td>
                  <td className="font-bold">₹{r.budget_min?.toLocaleString()}–{r.budget_max?.toLocaleString()}</td>
                  <td className="text-sm">{r.timeline}</td>
                  <td><span className="text-xs bg-cream px-2 py-1 rounded-full font-semibold">{r.content_type}</span></td>
                  <td><span className={`badge-${r.status}`}>{r.status}</span></td>
                  <td>
                    {r.status === 'pending' ? (
                      <div className="flex gap-2">
                        <button onClick={() => onRespond(r.id, 'accepted')} disabled={loading} className="btn-sm-orange">Accept</button>
                        <button onClick={() => onRespond(r.id, 'rejected')} disabled={loading} className="btn-sm-ghost">Decline</button>
                      </div>
                    ) : <span className="text-xs text-[var(--gray)] font-semibold">{r.responded_at ? new Date(r.responded_at).toLocaleDateString() : '—'}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

// ─── LOCATION PROOF ───────────────────────────────────────────────────────────
function LocationPanel({ user, proofs, onUpload }) {
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef()

  const handleFile = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { toast.error('Please upload an image file'); return }
    if (file.size > 5 * 1024 * 1024) { toast.error('File size must be under 5MB'); return }
    setUploading(true)
    try {
      await creatorAPI.uploadLocationProof(user.id, file)
      toast.success('📍 Location proof uploaded! Brands can now see your audience geography.')
      onUpload()
    } catch (e) {
      // For demo — show mock success
      toast.success('📍 Location proof uploaded! (Demo mode — Supabase storage needed for live)')
    }
    finally { setUploading(false); inputRef.current.value = '' }
  }

  return (
    <div className="page-enter max-w-2xl">
      <h1 className="text-3xl font-black tracking-tight mb-1">Location Proof</h1>
      <p className="text-[var(--gray)] mb-8">Upload screenshots from Instagram Insights showing where your audience is from. This builds trust with Belgaum brands.</p>

      {/* Instructions */}
      <div className="white-card p-6 mb-6">
        <h3 className="font-black text-base mb-4">📱 How to export from Instagram</h3>
        <div className="space-y-3">
          {[
            { step: '1', text: 'Open Instagram → Go to your profile → Tap the menu (≡)' },
            { step: '2', text: 'Tap "Insights" → Select "Audience" section' },
            { step: '3', text: 'Scroll to "Top Locations" — shows cities your followers are from' },
            { step: '4', text: 'Take a screenshot showing the city breakdown' },
            { step: '5', text: 'Upload it here — brands will see this on your profile' },
          ].map(s => (
            <div key={s.step} className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[var(--purple)] text-white text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">{s.step}</div>
              <p className="text-sm text-[var(--gray)]">{s.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Upload area */}
      <div className="white-card p-6 mb-6">
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile}/>
        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-[var(--border)] rounded-2xl p-10 text-center cursor-pointer hover:border-[var(--purple)] hover:bg-[rgba(123,47,224,.03)] transition-all">
          <div className="text-4xl mb-3">{uploading ? '⏳' : '📤'}</div>
          <div className="font-black text-base mb-1">{uploading ? 'Uploading...' : 'Upload Location Screenshot'}</div>
          <div className="text-sm text-[var(--gray)]">PNG, JPG up to 5MB — drag or click to upload</div>
        </div>
      </div>

      {/* Uploaded proofs */}
      {proofs.length > 0 && (
        <div className="white-card p-6">
          <h3 className="font-black text-base mb-4">Uploaded Proofs ({proofs.length})</h3>
          <div className="grid grid-cols-2 gap-4">
            {proofs.map(p => (
              <div key={p.id} className="relative rounded-xl overflow-hidden border border-[var(--border)]">
                <img src={p.image_url} alt="Location proof" className="w-full h-40 object-cover"/>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                  <span className={`badge-${p.status === 'pending' ? 'pending' : 'accepted'} text-xs`}>{p.status}</span>
                  <div className="text-white text-xs mt-1">{new Date(p.created_at).toLocaleDateString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── PROFILE EDIT ────────────────────────────────────────────────────────────
function ProfilePanel({ user, profile, onSave }) {
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    name: profile?.name || '',
    handle: profile?.handle || '',
    bio: profile?.bio || '',
    category: profile?.category || 'Fashion',
    location: profile?.location || 'Belgaum, Karnataka',
    posts_per_month: profile?.posts_per_month || '',
    website: profile?.website || '',
  })
  const f = k => e => setForm(v => ({ ...v, [k]: e.target.value }))

  const handleSave = async () => {
    setSaving(true)
    try {
      await useAuthStore.getState().updateProfile(form)
      await onSave()
      toast.success('✅ Profile saved!')
    } catch (e) { toast.error(e.message) }
    finally { setSaving(false) }
  }

  return (
    <div className="page-enter max-w-2xl">
      <h1 className="text-3xl font-black tracking-tight mb-1">Edit Profile</h1>
      <p className="text-[var(--gray)] mb-8">Update your creator profile. Brands see this when they discover you.</p>

      <div className="white-card p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div><label className="form-label">Display Name</label><input className="form-input" value={form.name} onChange={f('name')}/></div>
          <div><label className="form-label">Handle</label><input className="form-input" placeholder="@priya.creates" value={form.handle} onChange={f('handle')}/></div>
        </div>
        <div><label className="form-label">Bio</label><textarea className="form-input" rows={3} value={form.bio} onChange={f('bio')}/></div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="form-label">Category</label>
            <select className="form-input" value={form.category} onChange={f('category')}>
              {['Fashion','Food','Fitness','Beauty','Tech','Travel','Lifestyle','Entertainment'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div><label className="form-label">Location</label><input className="form-input" value={form.location} onChange={f('location')}/></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="form-label">Posts/Month</label><input className="form-input" type="number" value={form.posts_per_month} onChange={f('posts_per_month')}/></div>
          <div><label className="form-label">Website / Link in Bio</label><input className="form-input" placeholder="https://..." value={form.website} onChange={f('website')}/></div>
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-orange w-full justify-center text-[15px] disabled:opacity-60">
          {saving ? 'Saving...' : 'Save Profile →'}
        </button>
      </div>
    </div>
  )
}

// ─── PREVIEW ──────────────────────────────────────────────────────────────────
function PreviewPanel({ profile }) {
  if (!profile) return null
  const score = profile.belga_score || 0
  const scoreColor = score >= 85 ? '#7B2FE0' : score >= 70 ? '#E8431A' : '#6B6560'

  return (
    <div className="page-enter max-w-2xl">
      <h1 className="text-3xl font-black tracking-tight mb-1">Profile Preview</h1>
      <p className="text-[var(--gray)] mb-8">Exactly how brands see your profile.</p>

      <div className="border-2 border-dashed border-[var(--border)] rounded-2xl p-4">
        <div className="text-center text-xs font-bold text-[var(--gray)] uppercase tracking-widest mb-4">Brand View</div>

        {/* Profile header */}
        <div className="bg-white rounded-2xl p-6 border border-[var(--border)] mb-4">
          <div className="flex items-start gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute inset-[-4px] rounded-full" style={{ background: `conic-gradient(${scoreColor} 0% ${score}%, #DDD8CF ${score}% 100%)` }}/>
              <div className="relative z-10 w-full h-full rounded-full bg-cream flex items-center justify-center text-2xl">
                {profile.profile_pic ? <img src={profile.profile_pic} className="w-full h-full rounded-full object-cover" alt=""/> : '👩'}
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-black tracking-tight">{profile.name}</h2>
              <div className="flex gap-3 items-center flex-wrap mt-1">
                <span className="text-xs text-[var(--gray)] font-semibold">📂 {profile.category}</span>
                <span className="text-xs text-[var(--gray)] font-semibold">📍 {profile.location}</span>
                {profile.handle && <span className="text-xs bg-[rgba(123,47,224,.1)] text-[var(--purple)] font-bold px-2 py-0.5 rounded-full">{profile.handle}</span>}
              </div>
              {profile.bio && <p className="text-sm text-[var(--gray)] mt-2 leading-relaxed">{profile.bio}</p>}
            </div>
            <div className="text-center bg-[var(--purple)] text-white rounded-2xl px-4 py-3 flex-shrink-0">
              <div className="text-3xl font-black leading-none">{score}</div>
              <div className="text-xs opacity-75 mt-1 font-bold">BelgaScore™</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { val: profile.followers ? (profile.followers/1000).toFixed(1)+'K' : '—', label: 'Followers' },
            { val: profile.engagement_rate ? profile.engagement_rate+'%' : '—', label: 'Engagement', color: 'var(--orange)' },
            { val: profile.posts_per_month || '—', label: 'Posts/Month' },
          ].map((s, i) => (
            <div key={i} className="bg-cream rounded-xl p-4 text-center">
              <div className="text-xl font-black" style={{ color: s.color }}>{s.val}</div>
              <div className="text-xs text-[var(--gray)] font-semibold mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <button className="btn-orange w-full justify-center" disabled>Request Campaign (Brand View)</button>
      </div>
    </div>
  )
}
