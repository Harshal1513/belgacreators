import { Link } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar'
import { useRevealAll } from '../../hooks/useReveal'

export function ForCreatorsPage() {
  useRevealAll('.reveal', [])
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <div style={{ paddingTop: 'var(--nav-h)' }}>
        {/* Hero */}
        <div className="contour py-28 px-4 md:px-16">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <span className="section-kicker">For Creators</span>
              <h1 className="section-h mt-3 mb-5">Turn your audience<br/>into a business.</h1>
              <p className="text-lg text-[var(--gray)] leading-relaxed mb-8 max-w-[440px]">BelgaCreators gives Belgaum creators a professional profile, a BelgaScore™ that proves your value, and a direct line to local brands — no more chaotic DMs.</p>
              <div className="flex gap-3 flex-wrap">
                <Link to="/auth?tab=signup" className="btn-orange">Join Free →</Link>
                <Link to="/explore" className="btn-outline">See Creator Profiles →</Link>
              </div>
            </div>
            <div className="reveal-r space-y-4">
              {[
                { icon: '📱', title: 'Connect Your Instagram', desc: 'Enter your stats and we instantly calculate your BelgaScore™ and fill your profile.' },
                { icon: '⭐', title: 'Get a BelgaScore™', desc: 'A single number that combines engagement, reach, consistency, and local relevance.' },
                { icon: '📬', title: 'Receive Structured Requests', desc: 'Brands send campaigns with budget, brief, and timeline — no more ambiguous DMs.' },
                { icon: '📍', title: 'Prove Your Local Audience', desc: 'Upload Instagram Insights screenshots to show brands your Belgaum viewer breakdown.' },
              ].map((s, i) => (
                <div key={i} className={`white-card p-5 flex items-start gap-4 hover:-translate-y-1 hover:shadow-lg transition-all stagger-${i}`}>
                  <span className="text-3xl">{s.icon}</span>
                  <div><div className="font-black text-sm mb-1">{s.title}</div><div className="text-sm text-[var(--gray)]">{s.desc}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="py-24 px-4 md:px-16 bg-white">
          <div className="max-w-[1280px] mx-auto">
            <div className="reveal text-center mb-16">
              <span className="section-kicker">How it works</span>
              <h2 className="section-h mt-2">5 steps to your<br/>first brand deal.</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                { n: '1', icon: '✍️', title: 'Sign Up Free', desc: 'Create your creator account in 60 seconds.' },
                { n: '2', icon: '📱', title: 'Connect Instagram', desc: 'Enter your Instagram stats to auto-fill your profile.' },
                { n: '3', icon: '📍', title: 'Upload Location Proof', desc: 'Show brands exactly where your audience is from.' },
                { n: '4', icon: '🔍', title: 'Brands Discover You', desc: 'Appear in search results sorted by BelgaScore™.' },
                { n: '5', icon: '🤝', title: 'Accept & Collaborate', desc: 'Review requests, accept deals, get paid.' },
              ].map((s, i) => (
                <div key={i} className={`reveal stagger-${i} text-center`}>
                  <div className="w-14 h-14 rounded-2xl bg-[rgba(123,47,224,.1)] flex items-center justify-center text-2xl mx-auto mb-3">{s.icon}</div>
                  <div className="text-[11px] font-black uppercase tracking-wider text-[var(--purple)] mb-1">Step {s.n}</div>
                  <div className="font-black text-sm mb-2">{s.title}</div>
                  <div className="text-xs text-[var(--gray)] leading-relaxed">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="purple-grid py-24 px-4 md:px-16 text-center">
          <h2 className="reveal font-black text-white mb-5" style={{ fontSize: 'clamp(36px,4vw,64px)' }}>Ready to get discovered?</h2>
          <p className="reveal text-white/70 mb-8 max-w-md mx-auto">Join 500+ creators already building their brand in Belgaum.</p>
          <Link to="/auth?tab=signup" className="btn-orange reveal text-lg px-10 py-5 inline-flex">Create Free Profile →</Link>
        </div>
      </div>
    </div>
  )
}

export function ForBrandsPage() {
  useRevealAll('.reveal', [])
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <div style={{ paddingTop: 'var(--nav-h)' }}>
        <div className="py-28 px-4 md:px-16" style={{ background: 'linear-gradient(180deg,var(--cream) 0%,white 100%)' }}>
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <span className="section-kicker">For Brands</span>
              <h1 className="section-h mt-3 mb-5">Find creators who<br/>actually reach<br/><span style={{ color: 'var(--orange)' }}>your customers.</span></h1>
              <p className="text-lg text-[var(--gray)] leading-relaxed mb-8 max-w-[440px]">Stop guessing who has the right audience. Filter Belgaum creators by score, engagement, and verified local audience data — then send a structured campaign request in minutes.</p>
              <div className="flex gap-3 flex-wrap">
                <Link to="/auth?tab=signup" className="btn-orange">Start Discovering →</Link>
                <Link to="/explore" className="btn-outline">Browse Creators →</Link>
              </div>
            </div>
            <div className="reveal-r space-y-4">
              {[
                { icon: '🔍', title: 'Smart Discovery', desc: 'Filter by BelgaScore™, category, engagement rate, and follower count.' },
                { icon: '📊', title: 'Transparent Data', desc: 'See real engagement stats and Instagram analytics before reaching out.' },
                { icon: '📍', title: 'Verified Local Audience', desc: 'See screenshots proving the creator\'s viewers are from Belgaum.' },
                { icon: '🤝', title: 'Structured Campaigns', desc: 'Send requests with budget, brief, and timeline — professional end-to-end.' },
              ].map((s, i) => (
                <div key={i} className={`white-card p-5 flex items-start gap-4 hover:-translate-y-1 hover:shadow-lg transition-all stagger-${i}`}>
                  <span className="text-3xl">{s.icon}</span>
                  <div><div className="font-black text-sm mb-1">{s.title}</div><div className="text-sm text-[var(--gray)]">{s.desc}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="purple-grid py-24 px-4 md:px-16 text-center">
          <h2 className="reveal font-black text-white mb-5" style={{ fontSize: 'clamp(36px,4vw,64px)' }}>Start your first campaign today.</h2>
          <p className="reveal text-white/70 mb-8 max-w-md mx-auto">120+ brands in Belgaum already using BelgaCreators to find the right creators.</p>
          <Link to="/auth?tab=signup" className="btn-orange reveal text-lg px-10 py-5 inline-flex">Sign Up Free →</Link>
        </div>
      </div>
    </div>
  )
}

export function HowItWorksPage() {
  useRevealAll('.reveal', [])
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <div style={{ paddingTop: 'var(--nav-h)' }}>
        <div className="contour py-28 px-4 md:px-16 text-center">
          <span className="section-kicker">How It Works</span>
          <h1 className="section-h mt-3 mb-5">Two paths. One platform.</h1>
          <p className="text-lg text-[var(--gray)] max-w-[500px] mx-auto">Whether you're a creator or brand, BelgaCreators makes the collaboration process fast, transparent, and professional.</p>
        </div>

        <div className="max-w-[1280px] mx-auto px-4 md:px-16 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Creator path */}
          <div>
            <div className="reveal mb-8 p-6 rounded-2xl" style={{ background: 'rgba(123,47,224,.06)', border: '2px solid rgba(123,47,224,.15)' }}>
              <div className="text-2xl mb-2">🎨 Creator Path</div>
              <div className="font-black text-lg">Build your profile and get discovered</div>
            </div>
            {[
              { n: '01', icon: '✍️', title: 'Create Account', desc: 'Sign up free as a creator. Choose your category and set your location to Belgaum.' },
              { n: '02', icon: '📱', title: 'Connect Instagram Stats', desc: 'Enter your follower count, engagement rate, avg likes — we auto-calculate your BelgaScore™.' },
              { n: '03', icon: '📍', title: 'Upload Location Proof', desc: 'Screenshot your Instagram Audience Insights showing Belgaum viewers. Brands trust location-verified creators.' },
              { n: '04', icon: '🔍', title: 'Get Discovered', desc: 'Your profile appears in brand searches. Higher BelgaScore = better visibility in rankings.' },
              { n: '05', icon: '✅', title: 'Accept & Earn', desc: 'Review campaign requests from brands. Accept deals with clear budget, brief, and timelines.' },
            ].map((s, i) => (
              <div key={i} className={`reveal stagger-${i} flex gap-5 mb-6`}>
                <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center font-black text-sm text-[var(--purple)] border-2 border-[rgba(123,47,224,.25)]">{s.n}</div>
                <div className="pt-1">
                  <div className="font-black text-base mb-1">{s.icon} {s.title}</div>
                  <div className="text-sm text-[var(--gray)] leading-relaxed">{s.desc}</div>
                </div>
              </div>
            ))}
            <Link to="/auth?tab=signup" className="btn-purple inline-flex mt-2">Join as Creator →</Link>
          </div>

          {/* Brand path */}
          <div>
            <div className="reveal mb-8 p-6 rounded-2xl" style={{ background: 'rgba(232,67,26,.06)', border: '2px solid rgba(232,67,26,.15)' }}>
              <div className="text-2xl mb-2">🏢 Brand Path</div>
              <div className="font-black text-lg">Discover creators and launch campaigns</div>
            </div>
            {[
              { n: '01', icon: '✍️', title: 'Create Brand Account', desc: 'Sign up as a brand. Add your business name, category, and Belgaum location.' },
              { n: '02', icon: '🔍', title: 'Discover Creators', desc: 'Browse 500+ verified creators. Filter by BelgaScore, category, engagement, and verified local audience.' },
              { n: '03', icon: '📊', title: 'Review Profiles', desc: 'See real Instagram stats, BelgaScore breakdown, location proof, and portfolio for each creator.' },
              { n: '04', icon: '📤', title: 'Send Structured Request', desc: 'Send a campaign request with campaign name, budget range, timeline, and creative brief.' },
              { n: '05', icon: '🤝', title: 'Collaborate & Grow', desc: 'Creator accepts, work begins. Track all your campaigns in your brand dashboard.' },
            ].map((s, i) => (
              <div key={i} className={`reveal stagger-${i} flex gap-5 mb-6`}>
                <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center font-black text-sm text-[var(--orange)] border-2 border-[rgba(232,67,26,.25)]">{s.n}</div>
                <div className="pt-1">
                  <div className="font-black text-base mb-1">{s.icon} {s.title}</div>
                  <div className="text-sm text-[var(--gray)] leading-relaxed">{s.desc}</div>
                </div>
              </div>
            ))}
            <Link to="/auth?tab=signup" className="btn-orange inline-flex mt-2">Start Discovering →</Link>
          </div>
        </div>

        {/* BelgaScore explained */}
        <div className="py-24 px-4 md:px-16 bg-[var(--black)] text-white">
          <div className="max-w-[800px] mx-auto text-center">
            <h2 className="reveal font-black mb-5" style={{ fontSize: 'clamp(36px,4vw,64px)' }}>What is BelgaScore™?</h2>
            <p className="reveal text-white/60 mb-12 text-lg leading-relaxed">BelgaScore is our proprietary 0–100 score that measures a creator's true value for Belgaum brands. It's calculated from 4 key pillars:</p>
            <div className="grid grid-cols-2 gap-5">
              {[
                { label: 'Engagement Rate', desc: 'Likes + comments per follower. High engagement = real, active audience.', pts: '40 pts', color: 'var(--purple)' },
                { label: 'Followers & Reach', desc: 'Total follower count scaled for local creator benchmarks.', pts: '25 pts', color: 'var(--orange)' },
                { label: 'Posting Consistency', desc: 'Number of posts per month. Active creators rank higher.', pts: '20 pts', color: 'var(--pink)' },
                { label: 'Local Relevance', desc: 'Creators based in Belgaum/Belagavi get a 15-point local bonus.', pts: '15 pts', color: '#22C55E' },
              ].map((p, i) => (
                <div key={i} className={`reveal stagger-${i} glass-card p-6 text-left`}>
                  <div className="text-lg font-black mb-1" style={{ color: p.color }}>{p.label}</div>
                  <div className="text-sm text-white/60 leading-relaxed mb-3">{p.desc}</div>
                  <div className="text-xs font-black text-white/40 uppercase tracking-wider">Up to {p.pts}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
