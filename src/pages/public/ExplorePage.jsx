import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { creatorAPI } from '../../lib/supabase'
import { useAuthStore } from '../../store/authStore'
import Navbar from '../../components/layout/Navbar'
import { useRevealAll } from '../../hooks/useReveal'

const MOCK = [
  { id: '1', name: 'Priya Desai', handle: '@priya.creates', category: 'Fashion', belga_score: 87, engagement_rate: 8.4, followers: 42000, location: 'Belgaum, Karnataka', bio: 'Fashion & lifestyle creator from Belgaum.', emoji: '👩', grad: 'linear-gradient(135deg,#E84393,#FF9AA2)', has_location_proof: true, tags: ['Fashion','Lifestyle','Beauty'] },
  { id: '2', name: 'Rohan Kulkarni', handle: '@rohan.vlogs', category: 'Lifestyle', belga_score: 79, engagement_rate: 11.2, followers: 28000, location: 'Belgaum, Karnataka', bio: 'Daily vlogs and travel stories.', emoji: '👨', grad: 'linear-gradient(135deg,#2C3E50,#3498DB)', has_location_proof: false, tags: ['Lifestyle','Travel'] },
  { id: '3', name: 'Ananya Patil', handle: '@foodie.belagavi', category: 'Food', belga_score: 92, engagement_rate: 6.8, followers: 61000, location: 'Belgaum, Karnataka', bio: 'Documenting the best food in Belagavi.', emoji: '👩‍🍳', grad: 'linear-gradient(135deg,#E17055,#FDCB6E)', has_location_proof: true, tags: ['Food','Reviews','Local'] },
  { id: '4', name: 'Meera Naik', handle: '@meera.beauty', category: 'Beauty', belga_score: 85, engagement_rate: 10.4, followers: 35000, location: 'Belgaum, Karnataka', bio: 'Beauty & skincare tips for the modern woman.', emoji: '💅', grad: 'linear-gradient(135deg,#6C5CE7,#A29BFE)', has_location_proof: true, tags: ['Beauty','Skincare','Makeup'] },
  { id: '5', name: 'Kiran Joshi', handle: '@kiran.fit', category: 'Fitness', belga_score: 74, engagement_rate: 9.2, followers: 19000, location: 'Belgaum, Karnataka', bio: 'Fitness coach sharing workouts & nutrition.', emoji: '🏋️', grad: 'linear-gradient(135deg,#00B894,#55EFC4)', has_location_proof: false, tags: ['Fitness','Health','Nutrition'] },
  { id: '6', name: 'Deepa Shetty', handle: '@deepa.travel', category: 'Travel', belga_score: 81, engagement_rate: 8.9, followers: 27000, location: 'Belgaum, Karnataka', bio: 'Exploring Karnataka one trip at a time.', emoji: '✈️', grad: 'linear-gradient(135deg,#FD79A8,#E84393)', has_location_proof: true, tags: ['Travel','Karnataka','Adventure'] },
  { id: '7', name: 'Arjun Patil', handle: '@techie.belgaum', category: 'Tech', belga_score: 68, engagement_rate: 7.6, followers: 14000, location: 'Belgaum, Karnataka', bio: 'Tech reviews and gadget unboxing.', emoji: '👨‍💻', grad: 'linear-gradient(135deg,#74B9FF,#0984E3)', has_location_proof: false, tags: ['Tech','Gadgets','Reviews'] },
  { id: '8', name: 'Vikram Desai', handle: '@vikram.comedy', category: 'Entertainment', belga_score: 76, engagement_rate: 14.2, followers: 48000, location: 'Belgaum, Karnataka', bio: 'Comedy sketches and relatable reels.', emoji: '😂', grad: 'linear-gradient(135deg,#FDCB6E,#E17055)', has_location_proof: false, tags: ['Comedy','Entertainment','Reels'] },
]

export default function ExplorePage() {
  const [creators, setCreators] = useState(MOCK)
  const [filters, setFilters] = useState({ search: '', category: '', minScore: '', sort: 'score' })
  const [loading, setLoading] = useState(false)
  const { user, role } = useAuthStore()
  const navigate = useNavigate()
  useRevealAll('.reveal', [])

  useEffect(() => {
    loadCreators()
  }, [filters])

  const loadCreators = async () => {
    setLoading(true)
    try {
      const data = await creatorAPI.getAll({ search: filters.search, category: filters.category, minScore: filters.minScore })
      if (data.length > 0) setCreators(data)
      else setCreators(MOCK)
    } catch { setCreators(MOCK) }
    finally { setLoading(false) }
  }

  const sorted = [...creators].sort((a, b) => {
    if (filters.sort === 'score') return (b.belga_score||0) - (a.belga_score||0)
    if (filters.sort === 'engagement') return (b.engagement_rate||0) - (a.engagement_rate||0)
    if (filters.sort === 'followers') return (b.followers||0) - (a.followers||0)
    return 0
  })

  const handleRequest = (c) => {
    if (!user) { navigate('/auth'); return }
    if (role === 'brand') navigate('/brand/dashboard')
    else navigate('/auth')
  }

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <div style={{ paddingTop: 'var(--nav-h)' }}>
        {/* Header */}
        <div className="contour py-24 px-4 md:px-16 text-center">
          <span className="section-kicker">500+ creators verified</span>
          <h1 className="section-h mt-3 mb-4">Explore Local Creators</h1>
          <p className="text-lg text-[var(--gray)] max-w-[500px] mx-auto">Discover Belgaum's best content creators ranked by BelgaScore™ — real engagement, local audience, verified.</p>
        </div>

        {/* Filters */}
        <div className="sticky top-[72px] z-30 bg-white/90 backdrop-blur-xl border-b border-[var(--border)] px-4 md:px-16 py-4">
          <div className="max-w-[1280px] mx-auto flex gap-3 flex-wrap items-center">
            <input
              className="form-input flex-1 min-w-[200px] max-w-sm !py-2.5"
              placeholder="🔍  Search name, handle, or category..."
              value={filters.search}
              onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
            />
            <select className="form-input !w-auto !py-2.5" value={filters.category} onChange={e => setFilters(f => ({ ...f, category: e.target.value }))}>
              <option value="">All Categories</option>
              {['Fashion','Food','Fitness','Beauty','Tech','Travel','Lifestyle','Entertainment','Education'].map(c => <option key={c}>{c}</option>)}
            </select>
            <select className="form-input !w-auto !py-2.5" value={filters.minScore} onChange={e => setFilters(f => ({ ...f, minScore: e.target.value }))}>
              <option value="">Any BelgaScore™</option>
              <option value="90">90+ Elite</option>
              <option value="80">80+ Pro</option>
              <option value="70">70+ Rising</option>
            </select>
            <select className="form-input !w-auto !py-2.5" value={filters.sort} onChange={e => setFilters(f => ({ ...f, sort: e.target.value }))}>
              <option value="score">Sort: BelgaScore™</option>
              <option value="engagement">Sort: Engagement</option>
              <option value="followers">Sort: Followers</option>
            </select>
            <span className="text-sm font-bold text-[var(--gray)] ml-auto">{sorted.length} creators</span>
          </div>
        </div>

        {/* Grid */}
        <div className="max-w-[1280px] mx-auto px-4 md:px-16 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {sorted.map((c, i) => (
              <CreatorCard key={c.id || i} creator={c} onRequest={handleRequest} delay={i % 4 * 0.08} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function CreatorCard({ creator: c, onRequest, delay }) {
  const scoreColor = (c.belga_score || 0) >= 85 ? '#7B2FE0' : (c.belga_score || 0) >= 70 ? '#E8431A' : '#6B6560'

  return (
    <Link to={`/explore/${c.id}`}
      className="reveal white-card overflow-hidden group hover:-translate-y-2 hover:shadow-[0_24px_56px_rgba(0,0,0,.1)] transition-all duration-300 block"
      style={{ transitionDelay: delay + 's' }}>

      {/* Card top */}
      <div className="h-28 relative" style={{ background: c.grad || 'linear-gradient(135deg,var(--purple),var(--pink))' }}>
        <div className="absolute inset-0 flex items-center justify-center text-[52px] group-hover:scale-110 transition-transform duration-300">
          {c.profile_pic ? <img src={c.profile_pic} className="w-24 h-24 object-cover rounded-full border-4 border-white/30" alt=""/> : c.emoji || '👤'}
        </div>
        <div className="absolute top-3 right-3 bg-black/60 text-white rounded-xl px-2.5 py-1 text-sm font-black backdrop-blur-sm flex items-center gap-1">
          ⭐ {c.belga_score || 0}
        </div>
        {c.has_location_proof && (
          <div className="absolute top-3 left-3 bg-[#22C55E]/90 text-white rounded-full px-2 py-0.5 text-[10px] font-bold backdrop-blur-sm">
            📍 Verified
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-black text-base">{c.name}</h3>
        <div className="flex items-center gap-2 mt-1 mb-3">
          <span className="text-xs text-[var(--purple)] font-bold">{c.handle}</span>
          <span className="w-1 h-1 rounded-full bg-[var(--border)]"/>
          <span className="text-xs text-[var(--gray)] font-semibold">{c.category}</span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="bg-cream rounded-lg p-2.5 text-center">
            <div className="text-base font-black">{c.followers >= 1000 ? (c.followers/1000).toFixed(0)+'K' : c.followers || '—'}</div>
            <div className="text-[10px] text-[var(--gray)] font-semibold">Followers</div>
          </div>
          <div className="bg-cream rounded-lg p-2.5 text-center">
            <div className="text-base font-black" style={{ color: 'var(--orange)' }}>{c.engagement_rate || '—'}%</div>
            <div className="text-[10px] text-[var(--gray)] font-semibold">Engagement</div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex gap-1.5 flex-wrap mb-4">
          {(c.tags || [c.category]).slice(0,3).map(t => (
            <span key={t} className="text-[10px] bg-cream rounded-full px-2 py-0.5 font-semibold text-[var(--gray)]">{t}</span>
          ))}
        </div>

        {/* Action */}
        <button
          onClick={e => { e.preventDefault(); onRequest(c) }}
          className="w-full btn-sm-orange opacity-0 group-hover:opacity-100 transition-opacity py-2.5">
          {role === 'brand' ? 'Send Campaign Request →' : 'View Profile →'}
        </button>
      </div>
    </Link>
  )
}
