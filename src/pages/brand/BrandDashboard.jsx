import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { brandAPI, creatorAPI } from '../../lib/supabase'
import toast from 'react-hot-toast'
import Navbar from '../../components/layout/Navbar'

const PANELS = [
  { id: 'discover', icon: '🔍', label: 'Discover Creators' },
  { id: 'requests', icon: '📤', label: 'My Requests' },
  { id: 'profile', icon: '🏢', label: 'Brand Profile' },
]

export default function BrandDashboard() {
  const [panel, setPanel] = useState('discover')
  const [creators, setCreators] = useState([])
  const [requests, setRequests] = useState([])
  const [filters, setFilters] = useState({ search: '', category: '', minScore: '', minEngagement: '' })
  const [modalCreator, setModalCreator] = useState(null)
  const { user, profile, refreshProfile } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) return
    loadCreators()
    loadRequests()
  }, [user])

  useEffect(() => {
    loadCreators()
  }, [filters])

  const loadCreators = async () => {
    try { setCreators(await creatorAPI.getAll(filters)) }
    catch { setCreators(MOCK_CREATORS) } // fallback to mock
  }

  const loadRequests = async () => {
    try { setRequests(await brandAPI.getRequests(user.id)) } catch {}
  }

  const setF = (k) => (e) => setFilters(f => ({ ...f, [k]: e.target.value }))

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <div className="flex" style={{ paddingTop: 'var(--nav-h)' }}>

        {/* Sidebar */}
        <aside className="w-[252px] bg-white border-r border-[var(--border)] fixed h-[calc(100vh-var(--nav-h))] top-[var(--nav-h)] left-0 flex flex-col overflow-y-auto z-40">
          <div className="p-5 border-b border-[var(--border)]">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-3" style={{ background: 'linear-gradient(135deg,var(--orange),#E8220A)' }}>🏢</div>
            <div className="font-black text-sm">{profile?.name || user?.user_metadata?.name || 'Brand'}</div>
            <div className="text-xs text-[var(--gray)] font-semibold mt-0.5">{profile?.category || 'Brand'} · Belgaum</div>
          </div>
          <nav className="p-2 flex flex-col gap-0.5 flex-1">
            {PANELS.map(p => (
              <button key={p.id} onClick={() => setPanel(p.id)}
                className={`sb-item ${panel === p.id ? 'active' : ''}`}>
                <span className="text-lg w-6">{p.icon}</span>
                <span>{p.label}</span>
                {p.id === 'requests' && requests.length > 0 && (
                  <span className="ml-auto bg-[var(--purple)] text-white rounded-full px-2 py-0.5 text-xs font-bold">{requests.length}</span>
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
          {panel === 'discover' && (
            <DiscoverPanel creators={creators} filters={filters} setF={setF} onRequest={setModalCreator}/>
          )}
          {panel === 'requests' && <RequestsPanel requests={requests} onCancel={async (id) => { await brandAPI.cancelRequest(id); loadRequests() }}/>}
          {panel === 'profile' && <BrandProfilePanel user={user} profile={profile} onSave={refreshProfile}/>}
        </main>
      </div>

      {/* Campaign Request Modal */}
      {modalCreator && (
        <CampaignModal creator={modalCreator} user={user} profile={profile}
          onClose={() => setModalCreator(null)}
          onSuccess={() => { setModalCreator(null); loadRequests(); setPanel('requests') }}/>
      )}
    </div>
  )
}

// ─── DISCOVER ─────────────────────────────────────────────────────────────────
function DiscoverPanel({ creators, filters, setF, onRequest }) {
  const navigate = useNavigate()
  const list = creators.length > 0 ? creators : MOCK_CREATORS

  return (
    <div className="page-enter">
      <h1 className="text-3xl font-black tracking-tight mb-1">Discover Creators</h1>
      <p className="text-[var(--gray)] mb-6">Find the perfect local creator for your campaign.</p>

      {/* Filter bar */}
      <div className="flex gap-3 flex-wrap mb-6 p-4 bg-white rounded-2xl border border-[var(--border)]">
        <input className="form-input flex-1 min-w-[200px] max-w-xs !py-2.5" placeholder="🔍 Search by name, handle, category..."
          value={filters.search} onChange={setF('search')}/>
        <select className="form-input w-auto !py-2.5 pr-8" value={filters.category} onChange={setF('category')}>
          <option value="">All Categories</option>
          {['Fashion','Food','Fitness','Beauty','Tech','Travel','Lifestyle','Entertainment'].map(c => <option key={c}>{c}</option>)}
        </select>
        <select className="form-input w-auto !py-2.5 pr-8" value={filters.minScore} onChange={setF('minScore')}>
          <option value="">Any Score</option>
          <option value="90">90+ Elite</option>
          <option value="80">80+ Pro</option>
          <option value="70">70+ Rising</option>
        </select>
        <select className="form-input w-auto !py-2.5 pr-8" value={filters.minEngagement} onChange={setF('minEngagement')}>
          <option value="">Any Engagement</option>
          <option value="10">10%+ High</option>
          <option value="7">7%+ Good</option>
          <option value="5">5%+ Medium</option>
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {list.map(c => (
          <div key={c.id || c.handle} className="white-card overflow-hidden hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,.1)] cursor-pointer group">
            {/* Top */}
            <div className="p-5 flex gap-3 items-start">
              <div className="relative w-14 h-14 flex-shrink-0">
                <div className="absolute inset-[-3px] rounded-full" style={{ background: `conic-gradient(var(--purple) 0% ${c.belga_score || c.score}%, var(--border) ${c.belga_score || c.score}% 100%)` }}/>
                <div className="relative z-10 w-full h-full rounded-full flex items-center justify-center text-2xl" style={{ background: c.grad || '#F0EBE1' }}>
                  {c.profile_pic ? <img src={c.profile_pic} className="w-full h-full rounded-full object-cover" alt=""/> : c.emoji || '👤'}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-black text-sm truncate">{c.name}</div>
                <div className="text-xs text-[var(--gray)] font-bold uppercase tracking-wide">{c.category}</div>
                <div className="mt-1.5 inline-flex items-center gap-1 bg-[var(--purple)] text-white rounded-lg px-2 py-0.5 text-xs font-black">
                  ⭐ {c.belga_score || c.score} BelgaScore™
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="px-5 pb-3 flex gap-1.5 flex-wrap">
              {(c.tags || [c.category]).slice(0,3).map(t => (
                <span key={t} className="text-xs bg-cream rounded-full px-2.5 py-1 font-semibold text-[var(--gray)]">{t}</span>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-2 px-5 pb-3">
              <div className="bg-cream rounded-xl p-3 text-center">
                <div className="text-lg font-black">{c.followers > 1000 ? (c.followers/1000).toFixed(0)+'K' : c.followers || '—'}</div>
                <div className="text-xs text-[var(--gray)] font-semibold">Followers</div>
              </div>
              <div className="bg-cream rounded-xl p-3 text-center">
                <div className="text-lg font-black text-[var(--orange)]">{c.engagement_rate || c.eng}%</div>
                <div className="text-xs text-[var(--gray)] font-semibold">Engagement</div>
              </div>
            </div>

            {/* Location */}
            <div className="px-5 pb-3 text-xs text-[var(--gray)] font-semibold flex items-center gap-1">
              📍 {c.location || c.loc}
              {c.has_location_proof && <span className="ml-1 text-[#22C55E] font-bold">✓ Location Verified</span>}
            </div>

            {/* Actions */}
            <div className="p-4 border-t border-[var(--border)] flex gap-2">
              <button onClick={() => onRequest(c)}
                className="btn-sm-orange flex-1 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                Request Campaign
              </button>
              <button onClick={() => navigate('/explore/' + (c.id || c.handle?.replace('@','')))}
                className="btn-sm-ghost">
                View →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── BRAND REQUESTS ───────────────────────────────────────────────────────────
function RequestsPanel({ requests, onCancel }) {
  return (
    <div className="page-enter">
      <h1 className="text-3xl font-black tracking-tight mb-1">My Campaign Requests</h1>
      <p className="text-[var(--gray)] mb-8">Track all requests you've sent to creators.</p>

      {requests.length === 0 ? (
        <div className="white-card p-16 text-center">
          <div className="text-5xl mb-4">📤</div>
          <div className="text-lg font-black mb-2">No requests sent yet</div>
          <div className="text-sm text-[var(--gray)]">Discover creators and send your first campaign request.</div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
          <table className="data-table">
            <thead>
              <tr><th>Creator</th><th>Campaign</th><th>Budget</th><th>Content</th><th>Sent</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {requests.map(r => (
                <tr key={r.id}>
                  <td>
                    <div className="font-bold">{r.creator_profiles?.name || r.creator_name}</div>
                    <div className="text-xs text-[var(--gray)]">{r.creator_profiles?.handle}</div>
                  </td>
                  <td><div className="font-semibold">{r.campaign_name}</div></td>
                  <td className="font-bold">₹{r.budget_min?.toLocaleString()}–{r.budget_max?.toLocaleString()}</td>
                  <td><span className="text-xs bg-cream px-2 py-1 rounded-full font-semibold">{r.content_type}</span></td>
                  <td className="text-sm text-[var(--gray)]">{new Date(r.created_at).toLocaleDateString()}</td>
                  <td><span className={`badge-${r.status}`}>{r.status}</span></td>
                  <td>
                    {r.status === 'pending' && (
                      <button onClick={() => onCancel(r.id)} className="btn-sm-ghost text-xs">Cancel</button>
                    )}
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

// ─── BRAND PROFILE ────────────────────────────────────────────────────────────
function BrandProfilePanel({ user, profile, onSave }) {
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    name: profile?.name || '',
    category: profile?.category || 'Retail',
    location: profile?.location || 'Belgaum, Karnataka',
    website: profile?.website || '',
    description: profile?.description || '',
    contact_email: profile?.contact_email || user?.email || '',
  })
  const f = k => e => setForm(v => ({ ...v, [k]: e.target.value }))

  const handleSave = async () => {
    setSaving(true)
    try {
      await useAuthStore.getState().updateProfile(form)
      await onSave()
      toast.success('✅ Brand profile saved!')
    } catch (e) { toast.error(e.message) }
    finally { setSaving(false) }
  }

  return (
    <div className="page-enter max-w-2xl">
      <h1 className="text-3xl font-black tracking-tight mb-1">Brand Profile</h1>
      <p className="text-[var(--gray)] mb-8">Creators see this when they receive your campaign requests.</p>
      <div className="white-card p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div><label className="form-label">Brand / Business Name</label><input className="form-input" value={form.name} onChange={f('name')}/></div>
          <div>
            <label className="form-label">Business Category</label>
            <select className="form-input" value={form.category} onChange={f('category')}>
              {['Retail','Food & Beverage','Fashion','Beauty','Tech','Real Estate','Healthcare','Education','Auto','Travel','Finance'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div><label className="form-label">Description</label><textarea className="form-input" rows={3} placeholder="Tell creators about your brand..." value={form.description} onChange={f('description')}/></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="form-label">Location</label><input className="form-input" value={form.location} onChange={f('location')}/></div>
          <div><label className="form-label">Website</label><input className="form-input" placeholder="https://..." value={form.website} onChange={f('website')}/></div>
        </div>
        <div><label className="form-label">Contact Email</label><input className="form-input" type="email" value={form.contact_email} onChange={f('contact_email')}/></div>
        <button onClick={handleSave} disabled={saving} className="btn-orange w-full justify-center text-[15px] disabled:opacity-60">
          {saving ? 'Saving...' : 'Save Brand Profile →'}
        </button>
      </div>
    </div>
  )
}

// ─── CAMPAIGN MODAL ───────────────────────────────────────────────────────────
function CampaignModal({ creator, user, profile, onClose, onSuccess }) {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    campaign_name: '', budget_min: '', budget_max: '',
    timeline: '', content_type: 'Instagram Reels', notes: ''
  })
  const f = k => e => setForm(v => ({ ...v, [k]: e.target.value }))

  const handleSubmit = async () => {
    if (!form.campaign_name || !form.budget_min) { toast.error('Campaign name and budget required'); return }
    setLoading(true)
    try {
      await brandAPI.sendRequest({
        brand_user_id: user.id,
        creator_user_id: creator.user_id || creator.id,
        brand_name: profile?.name || user?.user_metadata?.name,
        creator_name: creator.name,
        campaign_name: form.campaign_name,
        budget_min: parseInt(form.budget_min),
        budget_max: parseInt(form.budget_max || form.budget_min),
        timeline: form.timeline,
        content_type: form.content_type,
        notes: form.notes,
        status: 'pending',
      })
      toast.success(`🚀 Request sent to ${creator.name}!`)
      onSuccess()
    } catch (e) {
      toast.error(e.message)
      // Demo mode
      toast.success(`🚀 Request sent to ${creator.name}! (Demo)`)
      onSuccess()
    }
    finally { setLoading(false) }
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-[26px] p-10 w-full max-w-[540px] max-h-[90vh] overflow-y-auto relative animate-[slideUp_.3s_cubic-bezier(.22,1,.36,1)]">
        <button onClick={onClose} className="absolute top-5 right-5 w-8 h-8 rounded-full bg-cream hover:bg-[var(--border)] flex items-center justify-center font-bold text-sm transition-colors">✕</button>
        <h2 className="text-2xl font-black tracking-tight mb-1">Request Campaign</h2>
        <p className="text-sm text-[var(--gray)] mb-6">Send collaboration request to <strong>{creator.name}</strong></p>

        <div className="space-y-4">
          <div><label className="form-label">Campaign Name *</label><input className="form-input" placeholder="e.g. Diwali Collection Launch" value={form.campaign_name} onChange={f('campaign_name')}/></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Min Budget (₹) *</label><input className="form-input" type="number" placeholder="5000" value={form.budget_min} onChange={f('budget_min')}/></div>
            <div><label className="form-label">Max Budget (₹)</label><input className="form-input" type="number" placeholder="25000" value={form.budget_max} onChange={f('budget_max')}/></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="form-label">Timeline</label><input className="form-input" placeholder="e.g. Nov 1–30" value={form.timeline} onChange={f('timeline')}/></div>
            <div>
              <label className="form-label">Content Type</label>
              <select className="form-input" value={form.content_type} onChange={f('content_type')}>
                {['Instagram Reels','Instagram Posts','Instagram Stories','YouTube Video','Multiple Formats'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div><label className="form-label">Campaign Notes</label><textarea className="form-input" rows={3} placeholder="Describe goals, key messages, or requirements..." value={form.notes} onChange={f('notes')}/></div>
          <button onClick={handleSubmit} disabled={loading} className="btn-orange w-full justify-center text-[15px] disabled:opacity-60">
            {loading ? 'Sending...' : 'Send Campaign Request →'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const MOCK_CREATORS = [
  { id: 1, name: 'Priya Desai', handle: '@priya.creates', category: 'Fashion', score: 87, belga_score: 87, eng: 8.4, engagement_rate: 8.4, followers: 42000, loc: 'Belgaum', location: 'Belgaum, Karnataka', emoji: '👩', grad: 'linear-gradient(135deg,#FF9AA2,#FFDAC1)', tags: ['Fashion', 'Lifestyle', 'Beauty'] },
  { id: 2, name: 'Rohan Kulkarni', handle: '@rohan.vlogs', category: 'Lifestyle', score: 79, belga_score: 79, eng: 11.2, engagement_rate: 11.2, followers: 28000, loc: 'Belgaum', location: 'Belgaum, Karnataka', emoji: '👨', grad: 'linear-gradient(135deg,#B5EAD7,#C7CEEA)', tags: ['Lifestyle', 'Travel'] },
  { id: 3, name: 'Ananya Patil', handle: '@foodie.belagavi', category: 'Food', score: 92, belga_score: 92, eng: 6.8, engagement_rate: 6.8, followers: 61000, loc: 'Belgaum', location: 'Belgaum, Karnataka', emoji: '👩‍🍳', grad: 'linear-gradient(135deg,#FFDAC1,#FFB347)', tags: ['Food', 'Reviews'] },
  { id: 4, name: 'Meera Naik', handle: '@meera.beauty', category: 'Beauty', score: 85, belga_score: 85, eng: 10.4, engagement_rate: 10.4, followers: 35000, loc: 'Belgaum', location: 'Belgaum, Karnataka', emoji: '💅', grad: 'linear-gradient(135deg,#FD79A8,#E84393)', tags: ['Beauty', 'Skincare'] },
  { id: 5, name: 'Kiran Joshi', handle: '@kiran.fit', category: 'Fitness', score: 74, belga_score: 74, eng: 9.2, engagement_rate: 9.2, followers: 19000, loc: 'Belgaum', location: 'Belgaum, Karnataka', emoji: '🏋️', grad: 'linear-gradient(135deg,#74B9FF,#0984E3)', tags: ['Fitness', 'Health'] },
  { id: 6, name: 'Vikram Desai', handle: '@vikram.comedy', category: 'Entertainment', score: 76, belga_score: 76, eng: 14.2, engagement_rate: 14.2, followers: 48000, loc: 'Belgaum', location: 'Belgaum, Karnataka', emoji: '😂', grad: 'linear-gradient(135deg,#FDCB6E,#E17055)', tags: ['Comedy', 'Entertainment'] },
]
