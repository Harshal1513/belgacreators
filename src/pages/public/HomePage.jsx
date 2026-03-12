import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useRevealAll } from '../../hooks/useReveal'
import { creatorAPI } from '../../lib/supabase'
import Navbar from '../../components/layout/Navbar'

const CREATORS = [
  { id: 1, name: 'Priya Desai', handle: '@priya.creates', cat: 'Fashion', score: 87, eng: 8.4, followers: '42K', grad: 'linear-gradient(135deg,#E84393,#FF9AA2)', emoji: '👩' },
  { id: 2, name: 'Rohan Kulkarni', handle: '@rohan.vlogs', cat: 'Lifestyle', score: 79, eng: 11.2, followers: '28K', grad: 'linear-gradient(135deg,#2C3E50,#3498DB)', emoji: '👨' },
  { id: 3, name: 'Ananya Patil', handle: '@foodie.belagavi', cat: 'Food', score: 92, eng: 6.8, followers: '61K', grad: 'linear-gradient(135deg,#E17055,#FDCB6E)', emoji: '👩‍🍳' },
  { id: 4, name: 'Meera Naik', handle: '@meera.beauty', cat: 'Beauty', score: 85, eng: 10.4, followers: '35K', grad: 'linear-gradient(135deg,#6C5CE7,#A29BFE)', emoji: '💅' },
  { id: 5, name: 'Kiran Joshi', handle: '@kiran.fit', cat: 'Fitness', score: 74, eng: 9.2, followers: '19K', grad: 'linear-gradient(135deg,#00B894,#55EFC4)', emoji: '🏋️' },
]

const REEL_DATA = [
  { emoji: '🍽️', label: 'Food', score: 92, bg: 'linear-gradient(135deg,#FF9AA2,#FFDAC1)' },
  { emoji: '💄', label: 'Beauty', score: 85, bg: 'linear-gradient(135deg,#B5EAD7,#C7CEEA)' },
  { emoji: '👗', label: 'Fashion', score: 87, bg: 'linear-gradient(135deg,#FFB7B2,#FFDAC1)' },
  { emoji: '🍜', label: 'Lifestyle', score: 79, bg: 'linear-gradient(135deg,#FFD93D,#FF6B6B)' },
  { emoji: '📱', label: 'Tech', score: 68, bg: 'linear-gradient(135deg,#6C5CE7,#A29BFE)' },
  { emoji: '🏃', label: 'Fitness', score: 74, bg: 'linear-gradient(135deg,#55EFC4,#00B894)' },
  { emoji: '✈️', label: 'Travel', score: 81, bg: 'linear-gradient(135deg,#FD79A8,#E84393)' },
  { emoji: '🎨', label: 'Art', score: 76, bg: 'linear-gradient(135deg,#FDCB6E,#E17055)' },
  { emoji: '🎬', label: 'Video', score: 80, bg: 'linear-gradient(135deg,#A29BFE,#6C5CE7)' },
  { emoji: '☕', label: 'Café', score: 72, bg: 'linear-gradient(135deg,#F0E68C,#DAA520)' },
]

const BRANDS = ['Belgaum Silk', 'Gold Palace', 'Café Corner', 'Fashion Hub', 'Tech Zone', 'Hotel Pearl', 'Kirana Mart', 'Belgaum Honda', 'Navrang Jewels', 'Star Mobile']

export default function HomePage() {
  const [cycleWord, setCycleWord] = useState('local')
  const [cycleColor, setCycleColor] = useState('#7B2FE0')
  const navigate = useNavigate()
  useRevealAll('.reveal', [])

  // Cycling word
  const words = ['local', 'creator', 'Belgaum', 'social']
  const colors = ['#7B2FE0', '#E8431A', '#E040A0', '#9B4DFF']
  useEffect(() => {
    let i = 0
    const iv = setInterval(() => {
      i = (i + 1) % words.length
      setCycleWord(words[i])
      setCycleColor(colors[i])
    }, 2200)
    return () => clearInterval(iv)
  }, [])

  return (
    <div className="overflow-x-hidden">
      <Navbar />

      {/* ── HERO ────────────────────────────── */}
      <section className="contour min-h-screen grid" style={{ gridTemplateColumns: '50% 50%', paddingTop: 'var(--nav-h)' }}>
        <div className="flex flex-col justify-center px-4 md:px-16 py-20 relative z-10">
          <div className="inline-flex items-center gap-2 bg-[rgba(123,47,224,.1)] border border-[rgba(123,47,224,.2)] rounded-full px-4 py-1.5 text-xs font-bold text-[var(--purple)] uppercase tracking-widest mb-7 w-fit">
            <span className="w-2 h-2 rounded-full bg-[var(--purple)]" style={{ animation: 'pulseDot 2s ease-in-out infinite' }}/>
            Belgaum's #1 Creator Platform
          </div>
          <h1 className="font-black leading-[.93] tracking-[-0.035em] mb-7 overflow-hidden" style={{ fontSize: 'clamp(52px,5.8vw,88px)' }}>
            <span className="hero-line" style={{ animationDelay: '.1s' }}>Where Brands</span>
            <span className="hero-line" style={{ animationDelay: '.2s' }}>meet the{' '}
              <em style={{ fontStyle: 'normal', color: 'var(--orange)', position: 'relative' }}>
                right
                <span className="absolute bottom-[-4px] left-0 right-0 h-[5px] bg-[var(--orange)] rounded" style={{ animation: 'underline .5s .8s cubic-bezier(.22,1,.36,1) forwards', transform: 'scaleX(0)', transformOrigin: 'left' }}/>
              </em>
            </span>
            <span className="hero-line" style={{ animationDelay: '.3s' }}>Creators.</span>
          </h1>
          <p className="text-lg leading-[1.7] text-[var(--gray)] max-w-[420px] mb-10" style={{ animation: 'fadeUp .7s .5s ease forwards', opacity: 0 }}>
            Stop relying on random DMs. BelgaCreators is the structured platform for local creators to showcase their value and brands to discover, compare, and collaborate.
          </p>
          <div className="flex gap-3 flex-wrap" style={{ animation: 'fadeUp .7s .65s ease forwards', opacity: 0 }}>
            <Link to="/explore" className="btn-orange">Explore Creators →</Link>
            <Link to="/auth?tab=signup" className="btn-outline">Join as Creator →</Link>
          </div>
          <div className="flex items-center gap-3 mt-9" style={{ animation: 'fadeUp .7s .8s ease forwards', opacity: 0 }}>
            <div className="flex">
              {['👩','👨','👩‍🎨','🧑'].map((e, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-[2.5px] border-[var(--cream)] flex items-center justify-center text-sm -ml-2.5 first:ml-0" style={{ background: 'linear-gradient(135deg,var(--purple),var(--pink))' }}>{e}</div>
              ))}
            </div>
            <p className="text-sm font-semibold text-[var(--gray)]">Trusted by <strong className="text-[var(--black)]">500+ creators</strong> in Belgaum</p>
          </div>
        </div>

        {/* Mosaic right */}
        <div className="relative overflow-hidden hidden md:block" style={{ clipPath: 'polygon(6% 0,100% 0,100% 100%,0 100%)' }}>
          <div className="absolute inset-0 grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', gridTemplateRows: 'repeat(4,1fr)', gap: '3px' }}>
            {[
              { bg: 'linear-gradient(135deg,#FF9AA2,#FFDAC1)', e: '🍽️', lbl: 'Food' },
              { bg: 'linear-gradient(135deg,#B5EAD7,#C7CEEA)', e: '💄', lbl: 'Beauty' },
              { bg: 'linear-gradient(135deg,#FFB7B2,#FFDAC1)', e: '👗', lbl: 'Fashion' },
              { bg: 'linear-gradient(135deg,#C7CEEA,#B5EAD7)', e: '🎵', lbl: 'Music' },
              { bg: 'linear-gradient(135deg,#FFD93D,#FF6B6B)', e: '🍜', lbl: 'Lifestyle' },
              { bg: 'linear-gradient(135deg,#6C5CE7,#A29BFE)', e: '📱', lbl: 'Tech' },
              { bg: 'linear-gradient(135deg,#55EFC4,#00B894)', e: '🏃', lbl: 'Fitness' },
              { bg: 'linear-gradient(135deg,#FD79A8,#E84393)', e: '✈️', lbl: 'Travel' },
              { bg: 'linear-gradient(135deg,#74B9FF,#0984E3)', e: '📸', lbl: 'Photo' },
              { bg: 'linear-gradient(135deg,#FDCB6E,#E17055)', e: '🎨', lbl: 'Art' },
              { bg: 'linear-gradient(135deg,#a29bfe,#6c5ce7)', e: '🎬', lbl: 'Video' },
              { bg: 'linear-gradient(135deg,#fd79a8,#6c5ce7)', e: '💅', lbl: 'Nails' },
            ].map((m, i) => (
              <div key={i} className="relative overflow-hidden group cursor-pointer">
                <div className="w-full h-full flex items-center justify-center text-5xl transition-transform duration-300 group-hover:scale-110" style={{ background: m.bg }}>{m.e}</div>
                <div className="absolute inset-0 bg-[rgba(123,47,224,.6)] flex items-center justify-center text-white text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">{m.lbl}</div>
              </div>
            ))}
          </div>
          {/* Floating cards */}
          <div className="absolute z-10" style={{ bottom: '28%', left: 0, transform: 'translateX(-50%)', animation: 'float 3s ease-in-out infinite alternate' }}>
            <div className="bg-white rounded-2xl px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,.18)] flex items-center gap-2.5 text-sm font-bold">
              <span className="bg-[var(--purple)] text-white rounded-lg px-2 py-1 text-sm font-black">87</span>
              <span>BelgaScore™</span>
            </div>
          </div>
          <div className="absolute top-[26%] right-5 z-10" style={{ animation: 'float 3.8s .8s ease-in-out infinite alternate' }}>
            <div className="bg-white rounded-2xl px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,.18)] flex items-center gap-2 text-sm font-bold">
              <span className="w-2 h-2 rounded-full bg-[#22C55E]"/>
              24 requests this week
            </div>
          </div>
        </div>
      </section>

      {/* ── LOGO BAR ────────────────────────── */}
      <div className="py-8 border-y border-[var(--border)] overflow-hidden bg-[var(--cream)]">
        <p className="text-center text-[11px] font-black uppercase tracking-[.14em] text-[var(--gray)] mb-5">Trusted by Belgaum's leading brands</p>
        <div className="overflow-hidden"><div className="mq-l">{[...BRANDS,...BRANDS].map((b,i)=><span key={i} className="text-[15px] font-black uppercase tracking-[.08em] text-[var(--black)] opacity-[.18] hover:opacity-70 transition-opacity cursor-pointer">{b}</span>)}</div></div>
        <div className="overflow-hidden mt-2"><div className="mq-r">{[...BRANDS.slice(4),...BRANDS,...BRANDS.slice(4)].map((b,i)=><span key={i} className="text-[15px] font-black uppercase tracking-[.08em] text-[var(--black)] opacity-[.18] hover:opacity-70 transition-opacity cursor-pointer">{b}</span>)}</div></div>
      </div>

      {/* ── UGC REEL ────────────────────────── */}
      <div className="overflow-hidden py-1 bg-[var(--cream)]">
        {[REEL_DATA, [...REEL_DATA].reverse(), REEL_DATA.slice(2)].map((row, ri) => (
          <div key={ri} className="overflow-hidden py-0.5">
            <div className={ri === 1 ? 'reel-r' : 'reel-l'}>
              {[...row,...row].map((c, i) => (
                <div key={i} className="w-[155px] h-[210px] rounded-2xl flex-shrink-0 relative overflow-hidden cursor-pointer group hover:scale-[1.06] hover:-translate-y-1 transition-all duration-200" style={{ background: c.bg }}>
                  <div className="w-full h-full flex items-center justify-center text-[40px] group-hover:scale-110 transition-transform duration-300">{c.emoji}</div>
                  <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 bg-black/65 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur-sm whitespace-nowrap">{c.label}</div>
                  <div className="absolute top-2.5 right-2.5 bg-[var(--purple)] text-white rounded-md px-2 py-0.5 text-[11px] font-black opacity-0 group-hover:opacity-100 transition-opacity">{c.score}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ── BIG MARQUEE ─────────────────────── */}
      <div className="py-10 border-y border-[#1a1a1a] overflow-hidden bg-[var(--black)]">
        <div className="bm-t">
          {['Creator Platform','Belgaum','BelgaScore™','Real Collabs','No More DMs','Creator Platform','Belgaum','BelgaScore™','Real Collabs','No More DMs'].map((t, i) => (
            <span key={i} className="flex items-center gap-6 px-12" style={{ fontSize: 'clamp(40px,5vw,72px)', fontWeight: 900, letterSpacing: '-.03em', color: '#fff', opacity: .15 }}>
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--orange)] flex-shrink-0"/>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ── PROBLEM ─────────────────────────── */}
      <section className="py-28 px-4 md:px-16 bg-[var(--cream)]">
        <div className="max-w-[1280px] mx-auto">
          <div className="reveal">
            <span className="section-kicker">The Problem</span>
            <h2 className="section-h">Why creator collabs in<br/>Belgaum were broken.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16">
            {[
              { icon: '📩', title: 'DM Chaos', desc: 'Creators receive hundreds of random, unstructured DMs. No budget info, no brief — just noise that wastes everyone\'s time.', color: 'var(--orange)' },
              { icon: '🔍', title: "Can't Find the Right Creator", desc: 'Brands had no way to discover Belgaum creators by their actual performance data, local relevance, or engagement metrics.', color: 'var(--purple)' },
              { icon: '📊', title: 'Zero Transparency', desc: 'No benchmarks. Brands guessed budgets. Creators undersold themselves. Both sides lost money without a structured system.', color: 'var(--pink)' },
            ].map((c, i) => (
              <div key={i} className={`reveal stagger-${i} white-card p-11 relative overflow-hidden hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,.1)] transition-all duration-300`} style={{ borderTop: `5px solid ${c.color}` }}>
                <span className="text-5xl mb-6 block transition-transform duration-300 hover:scale-110">{c.icon}</span>
                <h3 className="text-xl font-black mb-3">{c.title}</h3>
                <p className="text-[var(--gray)] leading-[1.7] text-sm">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTION (PURPLE) ───────────────── */}
      <section className="purple-grid py-28 px-4 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 90% 70% at 50% -10%,rgba(155,77,255,.5) 0%,transparent 65%)' }}/>
        <div className="max-w-[1280px] mx-auto relative z-10">
          <div className="text-center mb-16 reveal">
            <span className="section-kicker" style={{ color: 'rgba(255,255,255,.5)' }}>The Solution</span>
            <h2 className="section-h text-white max-w-[600px] mx-auto">One platform. Clear workflow. Real results.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '🧑‍🎨', n: '01', title: 'Creators Build Profiles', desc: 'Professional profiles with verified engagement stats, categories, and BelgaScore™ — all in one shareable link.' },
              { icon: '🏢', n: '02', title: 'Brands Discover Creators', desc: 'Smart filters by BelgaScore, category, engagement, and content type. Find the right creator in minutes.' },
              { icon: '🤝', n: '03', title: 'Structured Collaboration', desc: 'Brands send formal requests with budget, objectives, and timelines. Creators accept or decline through their dashboard.' },
            ].map((s, i) => (
              <div key={i} className={`reveal stagger-${i} glass-card p-11 relative overflow-hidden hover:bg-white/[.14] hover:-translate-y-1.5 transition-all duration-300`}>
                <div className="absolute bottom-[-20px] right-[-10px] text-[120px] font-black text-white/[.04] leading-none pointer-events-none">{s.n}</div>
                <span className="text-[40px] mb-5 block">{s.icon}</span>
                <h3 className="text-xl font-black text-white mb-3">{s.title}</h3>
                <p className="text-sm leading-[1.7] text-white/70">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAN CARDS ───────────────────────── */}
      <section className="py-28 px-4 md:px-16 bg-[var(--cream)] text-center relative overflow-hidden contour">
        <div className="reveal">
          <h2 className="font-black leading-[.95] tracking-[-0.035em] max-w-[780px] mx-auto mb-4" style={{ fontSize: 'clamp(40px,5vw,76px)' }}>
            You don't need more creators.<br/>You need <span className="text-[var(--orange)]">the right ones.</span>
          </h2>
          <p className="text-lg text-[var(--gray)] max-w-[540px] mx-auto mb-16 leading-[1.65]">BelgaCreators handpicks and verifies local creators with real audiences, strong engagement, and deep Belgaum roots.</p>
        </div>
        <div className="reveal flex justify-center items-end h-[380px] mb-14">
          {CREATORS.map((c, i) => (
            <Link to={`/explore/${c.id}`} key={c.id}
              className={`w-[220px] h-[300px] rounded-2xl flex-shrink-0 relative overflow-hidden cursor-pointer hover:!transform hover:scale-[1.05] hover:!z-10 hover:shadow-[0_32px_60px_rgba(0,0,0,.25)] transition-all duration-300 fan-card-${i+1}`}
              style={{ background: c.grad }}>
              <div className="w-full h-[70%] flex items-center justify-center text-[60px]">{c.emoji}</div>
              <div className="absolute bottom-0 left-0 right-0 p-4" style={{ background: 'linear-gradient(to top,rgba(0,0,0,.85) 0%,transparent 100%)' }}>
                <div className="text-white font-black text-base mb-0.5">{c.name}</div>
                <div className="text-white/65 text-xs mb-2">{c.handle}</div>
                <div className="flex gap-1.5"><span className="text-[10px] font-bold text-white border border-white/40 rounded-full px-2 py-0.5 uppercase">{c.cat}</span></div>
              </div>
              <div className="absolute top-3 right-3 bg-[var(--purple)] text-white rounded-lg px-2 py-1 text-sm font-black">{c.score}</div>
            </Link>
          ))}
        </div>
        <Link to="/explore" className="btn-orange text-lg px-9 py-5">Explore All Creators →</Link>
      </section>

      {/* ── STATS ───────────────────────────── */}
      <section className="gradient-brand py-28 px-4 md:px-16 relative overflow-hidden">
        <h2 className="reveal font-black text-center tracking-[-0.035em] text-[var(--black)] mb-16" style={{ fontSize: 'clamp(44px,5vw,76px)' }}>The numbers speak for themselves.</h2>
        <div className="max-w-[880px] mx-auto grid grid-cols-2 gap-5">
          {[
            { icon: '👩‍🎨', num: '500+', label: 'Creators onboarded from Belgaum & Belagavi.' },
            { icon: '🏢', num: '120+', label: 'Local brands actively discovering creators.' },
            { icon: '🤝', num: '800+', label: 'Campaign collaborations completed successfully.' },
            { icon: '📈', num: '4.8×', label: 'Average ROI reported by brands on platform.' },
          ].map((s, i) => (
            <div key={i} className={`reveal stagger-${i} bg-white rounded-2xl p-9 stat-card-chunky`}>
              <div className="text-[32px] mb-4">{s.icon}</div>
              <div className="font-black leading-none mb-2.5 tracking-[-0.05em]" style={{ fontSize: 'clamp(44px,4.5vw,64px)' }}>{s.num}</div>
              <p className="text-sm text-[var(--gray)] leading-[1.55]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TICKER ──────────────────────────── */}
      <div className="py-5 bg-black border-y border-[#1a1a1a] overflow-hidden">
        <div className="ticker-t">
          {['🎬 Video Reels','📍 Hyper-Local','⭐ BelgaScore™','🤝 Direct Collaboration','💬 No More DMs','🏢 Brand Verified','📊 Real Analytics','🌟 Creator First',
            '🎬 Video Reels','📍 Hyper-Local','⭐ BelgaScore™','🤝 Direct Collaboration','💬 No More DMs','🏢 Brand Verified','📊 Real Analytics','🌟 Creator First',
            '🎬 Video Reels','📍 Hyper-Local','⭐ BelgaScore™'].map((t, i) => (
            <span key={i} className="inline-flex items-center gap-2.5 px-7 text-sm font-bold text-[var(--cream)] whitespace-nowrap opacity-70 hover:opacity-100 transition-opacity">
              {t}<span className="text-[var(--orange)] text-xl">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── CTA ─────────────────────────────── */}
      <section className="contour py-40 px-4 md:px-16 text-center relative overflow-hidden">
        {['🚀','⭐','✨','🏆','💎','👑','💫'].map((e, i) => (
          <div key={i} className="absolute pointer-events-none text-5xl opacity-[.08]"
            style={{ top: `${10+i*10}%`, left: `${4+i*12}%`, animation: `float ${3.8+i*.4}s ${i*.3}s ease-in-out infinite alternate` }}>{e}</div>
        ))}
        <div className="inline-flex items-center gap-2 bg-[rgba(123,47,224,.1)] border border-[rgba(123,47,224,.2)] rounded-full px-4 py-2 text-xs font-bold text-[var(--purple)] uppercase tracking-widest mb-8 relative z-10">
          <span className="w-2 h-2 rounded-full bg-[var(--purple)]" style={{ animation: 'pulseDot 2s ease-in-out infinite' }}/>
          Belgaum's Creator Platform
        </div>
        <h2 className="reveal font-black leading-[.95] tracking-[-0.04em] max-w-[800px] mx-auto mb-7 relative z-10" style={{ fontSize: 'clamp(48px,6.5vw,96px)' }}>
          Belgaum's best creators<br/>are ready to work<br/>with you.
        </h2>
        <p className="reveal text-lg text-[var(--gray)] max-w-[460px] mx-auto mb-12 leading-[1.7] relative z-10">Stop relying on DMs and luck. Start building real collaborations with the right local creators — today.</p>
        <div className="reveal flex gap-4 justify-center flex-wrap mb-16 relative z-10">
          <Link to="/explore" className="btn-orange text-lg px-10 py-5">Explore Creators →</Link>
          <Link to="/auth?tab=signup" className="btn-outline text-lg px-10 py-5">Join as Creator →</Link>
        </div>
        <div className="reveal flex items-center justify-center gap-8 flex-wrap relative z-10">
          {[['✅','Free to join as creator'],['📊','Verified BelgaScore™'],['🤝','500+ creators waiting'],['📍','100% Belgaum-focused']].map(([ico,txt], i) => (
            <span key={i} className="flex items-center gap-2 text-sm text-[var(--gray)] font-semibold">{ico} {txt}</span>
          ))}
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────── */}
      <footer className="bg-[var(--black)] text-white px-4 md:px-16 pt-20">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-14 pb-16 border-b border-white/[.08]">
            <div>
              <div className="text-2xl font-black tracking-tight mb-3">
                Belga<span className="bg-white text-[var(--black)] px-2 py-0.5 rounded-md text-sm font-black ml-1">Creators</span>
              </div>
              <p className="text-sm text-white/45 leading-[1.65] max-w-[260px] mb-6">Belgaum's creator–brand collaboration platform. Structured, transparent, and built for real local growth.</p>
              <div className="flex gap-2">
                {['𝕏','in','📷','▶'].map((s, i) => (
                  <div key={i} className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-sm cursor-pointer hover:bg-white hover:text-[var(--black)] transition-all">{s}</div>
                ))}
              </div>
            </div>
            {[
              { title: 'Platform', links: [['Explore Creators','/explore'],['For Creators','/for-creators'],['For Brands','/for-brands'],['How It Works','/how-it-works']] },
              { title: 'Creators', links: [['Join as Creator','/auth?tab=signup'],['Creator Dashboard','/creator/dashboard'],['BelgaScore™','/how-it-works'],['Guidelines','#']] },
              { title: 'Company', links: [['About Us','#'],['Blog','#'],['Contact','#'],['Privacy Policy','#']] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="text-[11px] font-black uppercase tracking-[.12em] text-white/30 mb-4">{col.title}</h4>
                {col.links.map(([label, path]) => (
                  <Link key={label} to={path} className="block text-sm text-white/50 mb-2.5 hover:text-white transition-colors">{label}</Link>
                ))}
              </div>
            ))}
          </div>
          <div className="py-7 flex justify-between items-center flex-wrap gap-3">
            <span className="text-sm text-white/30">© 2025 BelgaCreators. Built for Belgaum.</span>
            <div className="flex gap-5">
              {['Terms','Privacy','Cookie Settings'].map(t => <span key={t} className="text-sm text-white/30 cursor-pointer hover:text-white transition-colors">{t}</span>)}
            </div>
          </div>
        </div>
        <div className="text-center font-black text-white/[.04] overflow-hidden pointer-events-none" style={{ fontSize: 'clamp(60px,10vw,160px)', letterSpacing: '-.05em', lineHeight: 1, paddingBottom: 0 }}>
          BELGACREATORS
        </div>
      </footer>
    </div>
  )
}
