import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { creatorAPI } from '../../lib/supabase'
import { useAuthStore } from '../../store/authStore'
import Navbar from '../../components/layout/Navbar'
import CampaignModal from '../../components/brand/CampaignModal'
import toast from 'react-hot-toast'

const MOCK_PROFILES = {
  '1': { id: '1', user_id: '1', name: 'Priya Desai', handle: '@priya.creates', category: 'Fashion', belga_score: 87, engagement_rate: 8.4, followers: 42000, following: 850, posts_count: 245, avg_likes: 3528, avg_comments: 142, location: 'Belgaum, Karnataka', bio: 'Fashion & lifestyle creator from Belgaum. Helping brands connect with authentic audiences. 📍 Belgaum | 🤝 Open to collabs', is_instagram_connected: true, has_location_proof: true, emoji: '👩', grad: 'linear-gradient(135deg,#E84393,#FF9AA2)', tags: ['Fashion','Lifestyle','Beauty','OOTD'] },
  '3': { id: '3', user_id: '3', name: 'Ananya Patil', handle: '@foodie.belagavi', category: 'Food', belga_score: 92, engagement_rate: 6.8, followers: 61000, following: 420, posts_count: 412, avg_likes: 4148, avg_comments: 210, location: 'Belgaum, Karnataka', bio: 'Food explorer & restaurant reviewer in Belagavi. Every reel is a food adventure. 🍽️ Honest reviews | 📍 Local first', is_instagram_connected: true, has_location_proof: true, emoji: '👩‍🍳', grad: 'linear-gradient(135deg,#E17055,#FDCB6E)', tags: ['Food','Reviews','Restaurant','Local'] },
}

export default function CreatorProfilePage() {
  const { id } = useParams()
  const [creator, setCreator] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [showLocationProof, setShowLocationProof] = useState(false)
  const [proofs, setProofs] = useState([])
  const scoreRef = useRef(null)
  const [scoreAnimated, setScoreAnimated] = useState(false)
  const { user, role } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    loadCreator()
  }, [id])

  useEffect(() => {
    if (!creator) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !scoreAnimated) setScoreAnimated(true)
    }, { threshold: 0.5 })
    if (scoreRef.current) io.observe(scoreRef.current)
    return () => io.disconnect()
  }, [creator])

  const loadCreator = async () => {
    setLoading(true)
    try {
      const data = await creatorAPI.getById(id)
      setCreator(data)
      const lp = await creatorAPI.getLocationProofs(data.user_id)
      setProofs(lp)
    } catch {
      setCreator(MOCK_PROFILES[id] || MOCK_PROFILES['1'])
    }
    setLoading(false)
  }

  const handleRequest = () => {
    if (!user) { navigate('/auth'); return }
    if (role !== 'brand') { toast.error('Only brands can send campaign requests. Please sign in as a brand.'); return }
    setShowModal(true)
  }

  if (loading) return (
    <div className="min-h-screen bg-cream flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-[var(--purple)] border-t-transparent rounded-full animate-spin"/>
    </div>
  )
  if (!creator) return null

  const score = creator.belga_score || 0
  const circumference = 2 * Math.PI * 90
  const dashOffset = circumference - (score / 100) * circumference
  const scoreColor = score >= 85 ? '#7B2FE0' : score >= 70 ? '#E8431A' : '#6B6560'

  const pillars = [
    { label: 'Engagement Rate', val: Math.min((creator.engagement_rate || 0) / 10 * 100, 100), pts: Math.round(Math.min((creator.engagement_rate || 0) / 10 * 40, 40)), max: 40, color: '#7B2FE0' },
    { label: 'Followers & Reach', val: Math.min((creator.followers || 0) / 50000 * 100, 100), pts: Math.round(Math.min((creator.followers || 0) / 50000 * 25, 25)), max: 25, color: '#E8431A' },
    { label: 'Posting Consistency', val: Math.min((creator.posts_per_month || creator.posts_count || 0) / 15 * 100, 100), pts: Math.round(Math.min((creator.posts_per_month || 0) / 15 * 20, 20)), max: 20, color: '#E040A0' },
    { label: 'Local Relevance', val: (creator.location || '').toLowerCase().includes('belgaum') || (creator.location || '').toLowerCase().includes('belagavi') ? 100 : 0, pts: (creator.location || '').toLowerCase().includes('belgaum') ? 15 : 0, max: 15, color: '#22C55E' },
  ]

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <div style={{ paddingTop: 'var(--nav-h)' }}>

        {/* Back */}
        <div className="max-w-[1100px] mx-auto px-4 md:px-8 pt-8 pb-4">
          <Link to="/explore" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--gray)] hover:text-[var(--black)] transition-colors">
            ← Back to Explore
          </Link>
        </div>

        <div className="max-w-[1100px] mx-auto px-4 md:px-8 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">

            {/* Left column */}
            <div className="space-y-6">

              {/* Hero card */}
              <div className="white-card overflow-hidden">
                <div className="h-48 relative" style={{ background: creator.grad || 'linear-gradient(135deg,var(--purple),var(--pink))' }}>
                  <div className="absolute inset-0 flex items-center justify-center text-8xl">{creator.emoji || '👤'}</div>
                  {creator.has_location_proof && (
                    <div className="absolute bottom-4 left-4 bg-[#22C55E] text-white rounded-full px-3 py-1 text-xs font-bold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-white"/>
                      📍 Location Verified
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <h1 className="text-3xl font-black tracking-tight">{creator.name}</h1>
                      <div className="flex items-center gap-3 mt-2 flex-wrap">
                        <span className="text-sm font-bold text-[var(--purple)]">{creator.handle}</span>
                        <span className="w-1 h-1 rounded-full bg-[var(--border)]"/>
                        <span className="text-sm font-semibold text-[var(--gray)]">📂 {creator.category}</span>
                        <span className="w-1 h-1 rounded-full bg-[var(--border)]"/>
                        <span className="text-sm font-semibold text-[var(--gray)]">📍 {creator.location}</span>
                      </div>
                      {creator.bio && <p className="text-sm text-[var(--gray)] mt-3 leading-relaxed max-w-xl">{creator.bio}</p>}
                    </div>
                    <div className="text-center bg-[var(--purple)] text-white rounded-2xl px-5 py-4 flex-shrink-0">
                      <div className="text-4xl font-black leading-none">{score}</div>
                      <div className="text-xs opacity-75 mt-1 font-bold">BelgaScore™</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instagram stats */}
              {creator.is_instagram_connected && (
                <div className="white-card p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <span className="text-xl">📱</span>
                    <h2 className="font-black text-base">Instagram Stats</h2>
                    <span className="ml-auto text-xs font-bold text-[#22C55E] bg-[#D1FAE5] px-2 py-0.5 rounded-full">Connected</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { val: creator.followers >= 1000 ? (creator.followers/1000).toFixed(1)+'K' : creator.followers, label: 'Followers', color: 'var(--purple)' },
                      { val: creator.following || '—', label: 'Following', color: 'var(--gray)' },
                      { val: creator.posts_count || '—', label: 'Posts', color: 'var(--gray)' },
                      { val: (creator.engagement_rate || 0) + '%', label: 'Engagement', color: 'var(--orange)' },
                    ].map((s, i) => (
                      <div key={i} className="bg-cream rounded-xl p-4 text-center">
                        <div className="text-xl font-black" style={{ color: s.color }}>{s.val}</div>
                        <div className="text-xs text-[var(--gray)] font-semibold mt-1">{s.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    <div className="bg-cream rounded-xl p-4 text-center">
                      <div className="text-xl font-black text-[var(--pink)]">{creator.avg_likes >= 1000 ? (creator.avg_likes/1000).toFixed(1)+'K' : creator.avg_likes || '—'}</div>
                      <div className="text-xs text-[var(--gray)] font-semibold mt-1">Avg Likes/Post</div>
                    </div>
                    <div className="bg-cream rounded-xl p-4 text-center">
                      <div className="text-xl font-black text-[#22C55E]">{creator.avg_comments || '—'}</div>
                      <div className="text-xs text-[var(--gray)] font-semibold mt-1">Avg Comments/Post</div>
                    </div>
                  </div>
                </div>
              )}

              {/* BelgaScore breakdown */}
              <div ref={scoreRef} className="white-card p-6">
                <h2 className="font-black text-base mb-5">BelgaScore™ Breakdown</h2>
                <div className="space-y-4">
                  {pillars.map((p, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm font-bold">{p.label}</span>
                        <span className="text-sm font-black" style={{ color: p.color }}>{p.pts}/{p.max} pts</span>
                      </div>
                      <div className="h-2.5 bg-[var(--border)] rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-1000"
                          style={{ background: p.color, width: scoreAnimated ? p.val + '%' : '0%', transitionDelay: i * 0.15 + 's' }}/>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 p-4 bg-cream rounded-xl flex items-center gap-3">
                  <div className="text-3xl font-black" style={{ color: scoreColor }}>{score}</div>
                  <div>
                    <div className="text-sm font-black">Total BelgaScore™</div>
                    <div className="text-xs text-[var(--gray)]">
                      {score >= 85 ? 'Elite creator — top 10% in Belgaum' : score >= 70 ? 'Professional creator — strong performer' : 'Rising creator — growing steadily'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Location proof */}
              {(creator.has_location_proof || proofs.length > 0) && (
                <div className="white-card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="font-black text-base">Audience Location Proof</h2>
                      <p className="text-xs text-[var(--gray)] mt-1">Verified Instagram Insights screenshots showing local audience</p>
                    </div>
                    <span className="text-xs font-bold text-[#22C55E] bg-[#D1FAE5] px-2 py-1 rounded-full">✓ Verified</span>
                  </div>
                  {proofs.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3">
                      {proofs.map(p => (
                        <img key={p.id} src={p.image_url} alt="Location proof" className="rounded-xl border border-[var(--border)] w-full h-48 object-cover"/>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-cream rounded-xl p-6 text-center">
                      <div className="text-3xl mb-2">📍</div>
                      <div className="text-sm font-bold mb-1">Location screenshots uploaded</div>
                      <div className="text-xs text-[var(--gray)]">This creator has verified their Belgaum audience data.</div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right sidebar */}
            <div className="space-y-4">
              {/* CTA */}
              <div className="white-card p-6 sticky top-[88px]">
                <div className="text-center mb-5">
                  <div className="text-3xl font-black tracking-tight">{creator.name.split(' ')[0]}</div>
                  <div className="text-sm text-[var(--gray)] mt-1">{creator.category} Creator · Belgaum</div>
                </div>
                <button onClick={handleRequest} className="btn-orange w-full justify-center mb-3 text-[15px]">
                  Request Campaign →
                </button>
                <div className="text-center text-xs text-[var(--gray)] font-semibold">Free to send · No commission fees</div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center gap-2.5 text-sm">
                    <span className="text-[#22C55E] font-black text-lg">✓</span>
                    <span className="font-semibold">BelgaScore™ {score} verified</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm">
                    <span className="text-[#22C55E] font-black text-lg">✓</span>
                    <span className="font-semibold">{creator.engagement_rate}% engagement rate</span>
                  </div>
                  {creator.has_location_proof && (
                    <div className="flex items-center gap-2.5 text-sm">
                      <span className="text-[#22C55E] font-black text-lg">✓</span>
                      <span className="font-semibold">Belgaum audience verified</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2.5 text-sm">
                    <span className="text-[#22C55E] font-black text-lg">✓</span>
                    <span className="font-semibold">Instagram connected</span>
                  </div>
                </div>
              </div>

              {/* Quick stats */}
              <div className="white-card p-5">
                <h3 className="font-black text-sm mb-3 uppercase tracking-wider text-[var(--gray)]">Quick Stats</h3>
                {[
                  { icon: '👥', label: 'Total Followers', val: creator.followers >= 1000 ? (creator.followers/1000).toFixed(1)+'K' : creator.followers || '—' },
                  { icon: '💥', label: 'Avg Likes / Post', val: creator.avg_likes >= 1000 ? (creator.avg_likes/1000).toFixed(1)+'K' : creator.avg_likes || '—' },
                  { icon: '💬', label: 'Avg Comments', val: creator.avg_comments || '—' },
                  { icon: '📅', label: 'Posts Count', val: creator.posts_count || '—' },
                ].map((s, i) => (
                  <div key={i} className="flex items-center justify-between py-2.5 border-b border-[var(--border)] last:border-0">
                    <span className="flex items-center gap-2 text-sm text-[var(--gray)] font-semibold">{s.icon} {s.label}</span>
                    <span className="font-black text-sm">{s.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <CampaignModal
          creator={creator}
          user={user}
          onClose={() => setShowModal(false)}
          onSuccess={() => { setShowModal(false); navigate('/brand/dashboard') }}
        />
      )}
    </div>
  )
}
