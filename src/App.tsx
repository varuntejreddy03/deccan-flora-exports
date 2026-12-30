import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Clock, Flower2, Instagram, Leaf, Mail, MapPin, Menu, MessageCircle, PackageCheck, Phone, Plane, Snowflake, Sprout, X } from 'lucide-react'

const PHONE = '8971418182'
const WA = (msg: string) => `https://wa.me/91${PHONE}?text=${encodeURIComponent(msg)}`
const ENQUIRY = WA('Hello Deccan Flora Exports, I want to enquire about fresh cut flowers for export. Flower: ___, Quantity: ___, Destination market: ___')
const pages = ['Home', 'Flowers', 'Process', 'Export', 'Contact'] as const
type Page = typeof pages[number]

const flowers = [
  { name: 'Dutch Roses', img: '/img/roses-close.webp', note: 'Export-grade roses from the Deccan region, sorted by stem length and bundled in sleeves.', tag: 'Cut flowers' },
  { name: 'Lotus', img: '', note: 'Fresh lotus, harvested and packed for air shipment. Ask us for current availability.', tag: 'Fresh blooms' },
  { name: 'Jasmine', img: '', note: 'Fragrant jasmine, handled cold from harvest so it reaches your market fresh.', tag: 'Fresh blooms' },
  { name: 'Seasonal Blooms', img: '/img/seasonal.webp', note: 'Seasonal flowers as they come into harvest in Karnataka. Tell us your market and dates.', tag: 'Seasonal' },
]
const steps = [
  { icon: Sprout, title: 'Harvest in greenhouse', text: 'Blooms are harvested fresh in the greenhouse at the right cut stage for travel.' },
  { icon: Snowflake, title: 'Pre-cooling in water', text: 'Stems go straight into pre-cooling water. The cold chain starts here and does not break.' },
  { icon: Flower2, title: 'Sorting by stem length', text: 'Every stem is sorted and graded by length, so bundles arrive uniform.' },
  { icon: Leaf, title: 'Deleafing', text: 'Leaves are removed cleanly before bundling, ready for the buyer’s floor.' },
  { icon: PackageCheck, title: 'Bundling & export packing', text: 'Bundled in sleeves, then packed in corrugated export boxes labelled with stem count and weight.' },
  { icon: Plane, title: 'Air shipment', text: 'Packed for air shipment to Gulf, Singapore, Malaysia and other international markets.' },
]
const markets = ['Gulf', 'Singapore', 'Malaysia', 'International markets']

function useReveal(dep: unknown) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.12 })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [dep])
}

export default function App() {
  const [page, setPage] = useState<Page>(() => {
    const p = location.pathname.replace('/', '')
    return (pages.find(x => x.toLowerCase() === p) ?? 'Home') as Page
  })
  const [menu, setMenu] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  useReveal(page)
  useEffect(() => {
    const on = () => setScrollY(window.scrollY)
    addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on)
  }, [])
  const go = (p: Page) => { setPage(p); setMenu(false); history.pushState(null, '', p === 'Home' ? '/' : '/' + p.toLowerCase()); window.scrollTo({ top: 0 }) }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="bg-forest text-cream text-[13px]">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
            <span className="flex items-center gap-2"><MapPin size={14} className="text-amber" /> Kundalahalli Gate, Bengaluru</span>
            <span className="hidden items-center gap-2 sm:flex"><Clock size={14} className="text-amber" /> Open 9 AM – 7 PM, Sat &amp; Sun available</span>
            <a href={`tel:+91${PHONE}`} className="flex items-center gap-2 font-semibold"><Phone size={14} className="text-amber" /> +91 {PHONE}</a>
          </div>
        </div>
        <div className={`transition-colors ${scrollY > 40 || page !== 'Home' ? 'bg-cream/95 shadow-[0_1px_0_rgba(12,46,29,.08)] backdrop-blur' : 'bg-gradient-to-b from-black/45 to-transparent'}`}>
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <button onClick={() => go('Home')} aria-label="Deccan Flora Exports home" className="shrink-0 rounded-xl bg-white/95 px-3 py-1.5">
              <img src="/img/logo.png" alt="DFX — Deccan Flora Exports" className="h-9 w-auto sm:h-11" />
            </button>
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
              {pages.map(p => (
                <button key={p} onClick={() => go(p)} className={`min-h-11 rounded-full px-4 text-[15px] font-semibold transition ${page === p ? 'bg-forest text-cream' : scrollY > 40 || page !== 'Home' ? 'text-forest hover:bg-sand' : 'text-white hover:bg-white/15'}`}>{p}</button>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a href={ENQUIRY} target="_blank" rel="noreferrer" className="hidden min-h-11 items-center gap-2 rounded-full bg-amber px-5 font-bold text-forest transition hover:brightness-105 sm:flex"><MessageCircle size={18} /> Export enquiry</a>
              <button onClick={() => setMenu(!menu)} aria-label="Menu" className={`flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${scrollY > 40 || page !== 'Home' ? 'bg-forest text-cream' : 'bg-white/15 text-white'}`}>{menu ? <X /> : <Menu />}</button>
            </div>
          </div>
          {menu && (
            <nav className="mx-4 mb-3 rounded-2xl bg-forest p-2 lg:hidden" aria-label="Mobile">
              {pages.map(p => <button key={p} onClick={() => go(p)} className={`block min-h-12 w-full rounded-xl px-4 text-left font-semibold ${page === p ? 'bg-brand text-white' : 'text-cream'}`}>{p}</button>)}
              <a href={ENQUIRY} target="_blank" rel="noreferrer" className="mt-1 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-amber font-bold text-forest"><MessageCircle size={18} /> WhatsApp enquiry</a>
            </nav>
          )}
        </div>
      </header>

      {page === 'Home' && <Home go={go} scrollY={scrollY} />}
      {page === 'Flowers' && <Flowers />}
      {page === 'Process' && <Process />}
      {page === 'Export' && <ExportPage />}
      {page === 'Contact' && <Contact />}

      {/* Footer */}
      <footer className="bg-forest text-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="inline-block rounded-xl bg-white px-3 py-2"><img src="/img/logo.png" alt="DFX — Deccan Flora Exports" className="h-12 w-auto" /></div>
            <p className="mt-5 max-w-sm leading-relaxed text-cream/80">Bengaluru-based exporter of fresh cut flowers from the Deccan region of Karnataka — harvested fresh, graded, pre-cooled and packed for air shipment.</p>
            <a href="https://www.instagram.com/deccanfloraexports" target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-cream/30 px-4 font-semibold hover:bg-white/10"><Instagram size={17} /> @deccanfloraexports</a>
          </div>
          <div>
            <h3 className="font-display text-xl">Explore</h3>
            <div className="mt-4 space-y-1">{pages.map(p => <button key={p} onClick={() => go(p)} className="block min-h-10 py-1 text-cream/80 hover:text-amber">{p}</button>)}</div>
          </div>
          <div>
            <h3 className="font-display text-xl">Contact</h3>
            <div className="mt-4 space-y-3 text-cream/80">
              <p className="flex gap-2"><MapPin size={18} className="mt-0.5 shrink-0 text-amber" /> #43 Lakshmi Narayana Pura, Kundalahalli Gate, AECS Layout, Bengaluru 560037</p>
              <a href={`tel:+91${PHONE}`} className="flex min-h-10 items-center gap-2 hover:text-amber"><Phone size={17} className="text-amber" /> +91 {PHONE}</a>
              <a href="mailto:deccanfloraexports@gmail.com" className="flex min-h-10 items-center gap-2 break-all hover:text-amber"><Mail size={17} className="shrink-0 text-amber" /> deccanfloraexports@gmail.com</a>
              <p className="flex gap-2"><Clock size={17} className="mt-0.5 text-amber" /> 9 AM – 7 PM · Saturday &amp; Sunday available</p>
            </div>
          </div>
        </div>
        <div className="border-t border-cream/15">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-sm text-cream/70 sm:px-6">
            <span>© {new Date().getFullYear()} Deccan Flora Exports</span>
            <a href="https://www.webmark.co.in" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-cream">Designed &amp; Developed by <img src="https://webmark.co.in/WEBMARK-01.png" alt="WebMark" className="h-6 w-auto rounded bg-white px-1" /> WebMark</a>
          </div>
        </div>
      </footer>

      <a href={ENQUIRY} target="_blank" rel="noreferrer" aria-label="WhatsApp enquiry"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-xl transition hover:scale-105">
        <MessageCircle size={27} />
      </a>
    </div>
  )
}

function Home({ go }: { go: (p: Page) => void; scrollY: number }) {
  return (<main>
    <CinematicHero go={go} />

    {/* Marquee */}
    <div className="overflow-hidden bg-brand py-3 text-white" aria-hidden="true">
      <div className="marquee flex w-max gap-8 whitespace-nowrap font-display text-lg">
        {[0, 1].map(i => <span key={i} className="flex gap-8">{['Dutch Roses', 'Lotus', 'Jasmine', 'Seasonal Blooms', 'Cold-Chain Packed', 'Air Shipment'].map(t => <span key={t} className="flex items-center gap-8">{t} <Flower2 size={16} /></span>)}</span>)}
      </div>
    </div>

    {/* Intro */}
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
      <div className="reveal">
        <p className="font-bold uppercase tracking-[0.22em] text-brand">Who we are</p>
        <h2 className="font-display mt-4 text-4xl font-semibold leading-tight text-forest sm:text-5xl">A cold chain that starts<br />in the greenhouse.</h2>
        <p className="mt-6 text-lg leading-relaxed text-ink/75">
          Deccan Flora Exports is a Bengaluru-based exporter of fresh cut flowers from the Deccan region of Karnataka. We supply export-grade Dutch roses, lotus, jasmine and seasonal blooms to international markets.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-ink/75">
          Our process is cold-chain driven: harvest in the greenhouse, pre-cooling in water, sorting by stem length, deleafing, bundling in sleeves, then export packing in corrugated boxes with stem count and weight labelled.
        </p>
        <button onClick={() => go('Process')} className="mt-8 flex min-h-12 items-center gap-2 rounded-full bg-forest px-7 font-bold text-cream transition hover:bg-leaf">How we pack <ArrowRight size={18} /></button>
      </div>
      <div className="reveal grid grid-cols-2 gap-4">
        <img src="/img/pink-roses.webp" alt="Pink roses" className="h-72 w-full rounded-[28px] object-cover sm:h-96" loading="lazy" />
        <img src="/img/bouquet.webp" alt="Fresh rose bouquet" className="mt-10 h-72 w-full rounded-[28px] object-cover sm:h-96" loading="lazy" />
      </div>
    </section>

    {/* Flowers preview */}
    <section className="bg-sand/60 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div><p className="font-bold uppercase tracking-[0.22em] text-brand">Our flowers</p>
          <h2 className="font-display mt-3 text-4xl font-semibold text-forest sm:text-5xl">What we export</h2></div>
          <button onClick={() => go('Flowers')} className="flex min-h-11 items-center gap-1 font-bold text-forest hover:text-brand">All flowers <ArrowUpRight size={18} /></button>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {flowers.map((f, i) => <FlowerCard key={f.name} f={f} i={i} />)}
        </div>
      </div>
    </section>

    {/* Process strip */}
    <section className="bg-forest py-20 text-cream lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="reveal font-bold uppercase tracking-[0.22em] text-amber">Harvest to airport</p>
        <h2 className="reveal font-display mt-3 max-w-2xl text-4xl font-semibold sm:text-5xl">Six steps, one unbroken cold chain.</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="reveal rounded-[24px] border border-cream/12 bg-white/[0.04] p-6" style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="flex items-center justify-between"><s.icon className="text-amber" size={28} /><span className="font-display text-3xl text-cream/25">0{i + 1}</span></div>
              <h3 className="font-display mt-5 text-2xl">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-cream/75">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <CtaBand />
  </main>)
}


// MotionSites cinematic-scroll (MIT) — Emberbun burger-stack adapted to roses:
// bloom opens into labelled layers, then closes into the export bouquet.
function CinematicHero({ go }: { go: (p: Page) => void }) {
  const ref = useRef<HTMLElement>(null)
  const [p, setP] = useState(0)
  const [reduced] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (reduced) return
    let raf = 0, cur = 0
    const loop = () => {
      const el = ref.current
      if (el) {
        const r = el.getBoundingClientRect()
        const total = el.offsetHeight - innerHeight
        const target = Math.min(1, Math.max(0, -r.top / Math.max(total, 1)))
        cur += (target - cur) * 0.09
        if (Math.abs(target - cur) < 0.0005) cur = target
        setP(cur)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [reduced])
  const seg = (a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)))
  const ease = (t: number) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
  const open = ease(seg(0.18, 0.45))       // bloom opens / layers apart
  const close = ease(seg(0.68, 0.92))      // layers close into bouquet
  const labels = [
    { t: 'Harvested fresh', x: -1, y: -0.28 }, { t: 'Pre-cooled in water', x: 1, y: -0.38 },
    { t: 'Sorted by stem length', x: -1, y: 0.05 }, { t: 'Sleeved & export-boxed', x: 1, y: 0.32 },
  ]
  if (reduced) return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-forest text-white">
      <img src="/img/hero-roses.webp" alt="Fresh red Dutch roses" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071f13] via-[#071f13]/45 to-black/25" />
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-44 sm:px-6">
        <h1 className="font-display max-w-4xl text-[44px] font-semibold leading-[1.02] sm:text-6xl">Fresh cut flowers, <span className="italic text-amber">flown from the Deccan.</span></h1>
        <a href={ENQUIRY} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-amber px-7 font-bold text-forest">Send export enquiry <ArrowRight size={18} /></a>
      </div>
    </section>
  )
  return (
    <section ref={ref} className="relative bg-[#071f13] text-white" style={{ height: '440svh' }} aria-label="Deccan Flora Exports">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Scene 1: full-bleed roses, shrinks as bloom opens */}
        <img src="/img/hero-roses.webp" alt="Fresh red Dutch roses" className="absolute inset-0 h-full w-full object-cover"
          style={{ transform: `scale(${1.12 - open * 0.35 + close * 0.1})`, opacity: 1 - close, filter: `brightness(${0.75 - open * 0.25})` }} />
        {/* Scene 3: bouquet closes in */}
        <img src="/img/bouquet.webp" alt="Fresh rose bouquet packed for export" className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: close, transform: `scale(${1.25 - close * 0.25})`, filter: 'brightness(0.72)' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071f13] via-transparent to-black/35" />
        {/* Petal layers opening */}
        <div className="absolute left-1/2 top-[54%]" style={{ transform:'translate(-62%,-58%)', opacity: open * (1 - close), width: 'min(58vw,430px)', aspectRatio: '1' }} aria-hidden="true">
          {[0, 60, 120, 180, 240, 300].map((deg, i) => (
            <div key={deg} className="absolute left-1/2 top-1/2 origin-bottom rounded-[100%_0_100%_0]"
              style={{
                width: '46%', height: '46%',
                background: `linear-gradient(135deg, ${i % 2 ? '#e11d48' : '#be123c'}, #881337)`,
                transform: `translate(-50%,-100%) rotate(${deg + open * 28}deg) translateY(${-open * 46}px) scale(${0.55 + open * 0.55})`,
                opacity: 0.88, boxShadow: '0 24px 60px rgba(0,0,0,.45)',
              }} />
          ))}
          <img src="/img/roses-close.webp" alt="" className="absolute left-1/2 top-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover ring-4 ring-cream/70"
            style={{ transform: `translate(-50%,-50%) scale(${0.8 + open * 0.25})` }} />
        </div>
        {/* Layer labels with leader lines */}
        {labels.map((l, i) => {
          const li = ease(seg(0.34 + i * 0.03, 0.46 + i * 0.03)) * (1 - close)
          return (
            <div key={l.t} className="absolute top-1/2 hidden items-center gap-3 sm:flex"
              style={{
                [l.x < 0 ? 'right' : 'left']: '54%', opacity: li,
                transform: `translateY(calc(-50% + ${l.y * 46}svh)) translateX(${l.x * (1 - li) * 40}px)`,
                flexDirection: l.x < 0 ? 'row-reverse' : 'row',
              } as React.CSSProperties}>
              <span className="h-px bg-cream/80" style={{ width: `${li * 72}px` }} />
              <span className="whitespace-nowrap rounded-full bg-black/45 px-4 py-2 text-sm font-bold uppercase tracking-wider backdrop-blur">{l.t}</span>
            </div>
          )
        })}
        {/* Copy scene 1 */}
        <div className="absolute inset-x-0 bottom-0" style={{ opacity: 1 - ease(seg(0.1, 0.3)), transform: `translateY(${-seg(0, 0.3) * 60}px)`, pointerEvents: p < 0.25 ? 'auto' : 'none' }}>
          <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-44 sm:px-6 lg:pb-20">
            <p className="flex items-center gap-2 font-bold uppercase tracking-[0.22em] text-amber"><span className="h-px w-10 bg-amber" /> Bengaluru · Karnataka · India</p>
            <h1 className="font-display mt-5 max-w-4xl text-[44px] font-semibold leading-[1.02] sm:text-6xl lg:text-[84px]">Fresh cut flowers,<br /><span className="italic text-amber">flown from the Deccan.</span></h1>
            <p className="mt-5 max-w-xl text-lg text-white/85">Scroll — watch the bloom open.</p>
          </div>
        </div>
        {/* Copy scene 2 */}
        <div className="absolute inset-x-0 top-32 text-center sm:top-36" style={{ opacity: ease(seg(0.3, 0.45)) * (1 - close) }}>
          <p className="font-bold uppercase tracking-[0.22em] text-amber">The cold chain</p>
          <h2 className="font-display mt-3 px-4 text-4xl font-semibold sm:text-6xl">Freshness in <span className="italic text-amber">every layer.</span></h2>
          <div className="mt-6 flex flex-wrap justify-center gap-2 px-4 sm:hidden">
            {labels.map(l => <span key={l.t} className="rounded-full bg-black/45 px-3 py-1.5 text-xs font-bold uppercase tracking-wide backdrop-blur">{l.t}</span>)}
          </div>
        </div>
        {/* Copy scene 3 */}
        <div className="absolute inset-x-0 bottom-0" style={{ opacity: close, transform: `translateY(${(1 - close) * 50}px)`, pointerEvents: p > 0.8 ? 'auto' : 'none' }}>
          <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:pb-20">
            <h2 className="font-display max-w-3xl text-[40px] font-semibold leading-[1.03] sm:text-6xl">Dutch roses, lotus, jasmine <span className="italic text-amber">&amp; seasonal blooms.</span></h2>
            <p className="mt-5 max-w-2xl text-lg text-white/85">Harvested fresh, graded, pre-cooled and packed for air shipment.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={ENQUIRY} target="_blank" rel="noreferrer" className="flex min-h-12 items-center gap-2 rounded-full bg-amber px-7 font-bold text-forest hover:brightness-105">Send export enquiry <ArrowRight size={18} /></a>
              <button onClick={() => go('Flowers')} className="flex min-h-12 items-center gap-2 rounded-full border border-white/50 px-7 font-bold backdrop-blur hover:bg-white/10">See our flowers</button>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">{markets.map(m => <span key={m} className="rounded-full border border-white/25 bg-black/25 px-4 py-2 text-sm font-semibold backdrop-blur">{m}</span>)}</div>
          </div>
        </div>
        {/* Progress dashes */}
        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-3" aria-hidden="true">
          {[0, 1, 2].map(i => <span key={i} className="h-[3px] w-11 rounded-full transition-colors" style={{ background: (p < 0.33 ? 0 : p < 0.7 ? 1 : 2) === i ? '#f5a623' : 'rgba(250,246,238,.45)' }} />)}
        </div>
      </div>
    </section>
  )
}

function FlowerCard({ f, i }: { f: typeof flowers[number]; i: number }) {
  return (
    <article className="reveal group overflow-hidden rounded-[26px] bg-white shadow-sm" style={{ transitionDelay: `${i * 60}ms` }}>
      {f.img
        ? <div className="h-60 overflow-hidden"><img src={f.img} alt={f.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
        : <div className="flex h-60 flex-col items-center justify-center gap-3 bg-gradient-to-br from-leaf to-forest text-cream"><Flower2 size={54} className="text-amber" /><span className="font-display text-2xl italic">{f.name}</span></div>}
      <div className="p-6">
        <span className="rounded-full bg-sand px-3 py-1 text-xs font-bold uppercase tracking-wider text-leaf">{f.tag}</span>
        <h3 className="font-display mt-3 text-[28px] font-semibold text-forest">{f.name}</h3>
        <p className="mt-2 leading-relaxed text-ink/70">{f.note}</p>
        <a href={WA(`Hello Deccan Flora Exports, I want to enquire about ${f.name} for export. Quantity: ___, Destination market: ___`)} target="_blank" rel="noreferrer"
          className="mt-5 flex min-h-11 items-center gap-2 font-bold text-leaf hover:text-brand">Enquire on WhatsApp <ArrowRight size={17} /></a>
      </div>
    </article>
  )
}

function PageHero({ kicker, title, sub, img }: { kicker: string; title: string; sub: string; img: string }) {
  return (
    <section className="relative overflow-hidden bg-forest text-white">
      <img src={img} alt="" className="absolute inset-0 h-full w-full object-cover opacity-55" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/40 to-black/30" />
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-48 sm:px-6 lg:pb-20">
        <p className="rise font-bold uppercase tracking-[0.22em] text-amber">{kicker}</p>
        <h1 className="rise rise-1 font-display mt-4 max-w-3xl text-5xl font-semibold leading-[1.03] sm:text-6xl">{title}</h1>
        <p className="rise rise-2 mt-5 max-w-2xl text-lg text-white/85">{sub}</p>
      </div>
    </section>
  )
}

function Flowers() {
  return (<main>
    <PageHero kicker="Our flowers" title="Export-grade blooms from Karnataka" sub="Dutch roses, lotus, jasmine and seasonal flowers — harvested fresh and packed cold for air shipment. Prices and availability on enquiry." img="/img/seasonal-2.webp" />
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{flowers.map((f, i) => <FlowerCard key={f.name} f={f} i={i} />)}</div>
      <div className="reveal mt-12 grid items-center gap-8 rounded-[28px] bg-sand/70 p-7 sm:p-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="font-display text-3xl font-semibold text-forest sm:text-4xl">Buying for a market or an event?</h2>
          <p className="mt-3 text-lg text-ink/75">Tell us the flower, quantity and destination. We will reply with current availability and export packing details.</p>
        </div>
        <a href={ENQUIRY} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest px-7 font-bold text-cream hover:bg-leaf"><MessageCircle size={19} /> WhatsApp +91 {PHONE}</a>
      </div>
    </section>
  </main>)
}

function Process() {
  return (<main>
    <PageHero kicker="Our process" title="Cold-chain driven, harvest to airport" sub="The process that works is very cold-chain driven — every step protects freshness until your market receives the box." img="/img/white-bloom.webp" />
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => (
          <div key={s.title} className="reveal rounded-[26px] bg-white p-7 shadow-sm" style={{ transitionDelay: `${i * 60}ms` }}>
            <div className="flex items-center justify-between"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sand"><s.icon className="text-leaf" size={27} /></span><span className="font-display text-4xl text-forest/15">0{i + 1}</span></div>
            <h2 className="font-display mt-5 text-[28px] font-semibold text-forest">{s.title}</h2>
            <p className="mt-2 leading-relaxed text-ink/70">{s.text}</p>
          </div>
        ))}
      </div>
      <div className="reveal relative mt-12 overflow-hidden rounded-[28px]">
        <img src="/img/hero-roses.webp" alt="Fresh red roses" className="h-80 w-full object-cover sm:h-96" loading="lazy" />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#071f13]/90 to-transparent p-7 sm:p-10">
          <p className="font-display max-w-2xl text-3xl font-semibold text-white sm:text-4xl">Stem count and weight labelled on every export box.</p>
        </div>
      </div>
    </section>
    <CtaBand />
  </main>)
}

function ExportPage() {
  return (<main>
    <PageHero kicker="Export" title="From Bengaluru to your market" sub="We pack for air shipment to the Gulf, Singapore, Malaysia and other international markets." img="/img/pink-roses.webp" />
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {markets.map((m, i) => (
          <div key={m} className="reveal rounded-[26px] bg-forest p-7 text-cream" style={{ transitionDelay: `${i * 60}ms` }}>
            <Plane className="text-amber" size={30} />
            <h2 className="font-display mt-5 text-[28px] font-semibold">{m}</h2>
            <p className="mt-2 text-cream/75">Air-shipment packing from Bengaluru, Karnataka.</p>
          </div>
        ))}
      </div>
      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <div className="reveal">
          <h2 className="font-display text-4xl font-semibold text-forest">What to send in your enquiry</h2>
          <ul className="mt-6 space-y-4 text-lg text-ink/75">
            {['Flower name — Dutch roses, lotus, jasmine or seasonal', 'Quantity you need', 'Destination market / city', 'Date you need the shipment'].map(t => (
              <li key={t} className="flex gap-3"><Flower2 className="mt-1 shrink-0 text-brand" size={20} />{t}</li>
            ))}
          </ul>
          <a href={ENQUIRY} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-amber px-7 font-bold text-forest hover:brightness-105"><MessageCircle size={19} /> Start on WhatsApp</a>
        </div>
        <img src="/img/bouquet.webp" alt="Fresh roses packed for export" className="reveal h-full min-h-80 w-full rounded-[28px] object-cover" loading="lazy" />
      </div>
    </section>
  </main>)
}

function Contact() {
  const [form, setForm] = useState({ name: '', flower: 'Dutch Roses', qty: '', market: '' })
  const send = () => window.open(WA(`Hello Deccan Flora Exports, I am ${form.name || '___'}. Enquiry: ${form.flower}, Quantity: ${form.qty || '___'}, Destination market: ${form.market || '___'}`), '_blank')
  const input = 'min-h-12 w-full rounded-2xl border border-forest/15 bg-white px-4 outline-none focus:border-brand'
  return (<main>
    <PageHero kicker="Contact" title="Talk to Deccan Flora Exports" sub="Call or WhatsApp us for export enquiries. Open 9 AM – 7 PM, Saturday and Sunday available." img="/img/seasonal.webp" />
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-20">
      <div className="reveal space-y-4">
        {[
          { icon: Phone, label: 'Phone / WhatsApp', value: `+91 ${PHONE}`, href: `tel:+91${PHONE}` },
          { icon: Mail, label: 'Email', value: 'deccanfloraexports@gmail.com', href: 'mailto:deccanfloraexports@gmail.com' },
          { icon: MapPin, label: 'Address', value: '#43 Lakshmi Narayana Pura, Kundalahalli Gate, AECS Layout, Bengaluru 560037', href: 'https://maps.google.com/?q=Kundalahalli+Gate+AECS+Layout+Bengaluru+560037' },
          { icon: Instagram, label: 'Instagram', value: '@deccanfloraexports', href: 'https://www.instagram.com/deccanfloraexports' },
          { icon: Clock, label: 'Business hours', value: '9 AM – 7 PM · Saturday & Sunday available', href: '' },
        ].map(c => (
          <a key={c.label} href={c.href || undefined} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
            className="flex items-center gap-4 rounded-[22px] bg-white p-5 shadow-sm transition hover:shadow">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sand"><c.icon className="text-leaf" size={22} /></span>
            <span className="min-w-0"><span className="block text-sm font-bold uppercase tracking-wider text-ink/50">{c.label}</span><span className="break-words font-semibold text-forest">{c.value}</span></span>
          </a>
        ))}
      </div>
      <div className="reveal rounded-[28px] bg-forest p-7 text-cream sm:p-9">
        <h2 className="font-display text-3xl font-semibold">Export enquiry</h2>
        <p className="mt-2 text-cream/75">Fill this in — it opens WhatsApp with your enquiry ready to send.</p>
        <div className="mt-6 space-y-4 text-ink">
          <input aria-label="Your name" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={input} />
          <select aria-label="Flower" value={form.flower} onChange={e => setForm({ ...form, flower: e.target.value })} className={input}>
            {flowers.map(f => <option key={f.name}>{f.name}</option>)}
          </select>
          <input aria-label="Quantity" placeholder="Quantity (e.g. 500 stems)" value={form.qty} onChange={e => setForm({ ...form, qty: e.target.value })} className={input} />
          <input aria-label="Destination market" placeholder="Destination market (e.g. Dubai, Singapore)" value={form.market} onChange={e => setForm({ ...form, market: e.target.value })} className={input} />
        </div>
        <button onClick={send} className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-amber font-bold text-forest hover:brightness-105"><MessageCircle size={19} /> Send on WhatsApp</button>
      </div>
    </section>
  </main>)
}

function CtaBand() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="reveal relative overflow-hidden rounded-[32px] bg-forest px-7 py-14 text-center text-cream sm:px-12">
        <img src="/img/hero-roses.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" loading="lazy" />
        <div className="relative">
          <h2 className="font-display mx-auto max-w-2xl text-4xl font-semibold sm:text-5xl">Need fresh flowers for your market?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-cream/85">Send the flower, quantity and destination on WhatsApp. We reply during business hours, 9 AM – 7 PM.</p>
          <a href={ENQUIRY} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-amber px-8 font-bold text-forest hover:brightness-105"><MessageCircle size={19} /> WhatsApp +91 {PHONE}</a>
        </div>
      </div>
    </section>
  )
}
