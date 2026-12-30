import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, BadgeCheck, Clock, Flower2, Instagram, Leaf, Mail, MapPin, Menu, MessageCircle, PackageCheck, Phone, Plane, Ruler, Snowflake, Sprout, X } from 'lucide-react'

const PHONE = '8971418182'
const WA = (msg: string) => `https://wa.me/91${PHONE}?text=${encodeURIComponent(msg)}`
const ENQUIRY = WA('Hello Deccan Flora Exports, I want to enquire about fresh cut flowers for export. Flower: ___, Quantity: ___, Destination market: ___')
const pages = ['Home', 'Flowers', 'Process', 'Export', 'Contact'] as const
type Page = typeof pages[number]

const flowers = [
  { name: 'Dutch Roses', img: '/img/roses-close.webp', note: 'Export-grade roses from the Deccan region, sorted by stem length and bundled in sleeves.', tag: 'Cut flowers', points: ['Sorted by stem length', 'Bundled in sleeves', 'Export-box packed'] },
  { name: 'Lotus', img: '', note: 'Fresh lotus, harvested and packed for air shipment. Ask us for current availability.', tag: 'Fresh blooms', points: ['Harvested fresh', 'Packed cold', 'Availability on enquiry'] },
  { name: 'Jasmine', img: '', note: 'Fragrant jasmine, handled cold from harvest so it reaches your market fresh.', tag: 'Fresh blooms', points: ['Handled cold', 'Fresh from harvest', 'Air-shipment ready'] },
  { name: 'Seasonal Blooms', img: '/img/seasonal.webp', note: 'Seasonal flowers as they come into harvest in Karnataka. Tell us your market and dates.', tag: 'Seasonal', points: ['As harvest comes', 'Karnataka grown', 'Dates on enquiry'] },
]
const steps = [
  { icon: Sprout, title: 'Harvest in greenhouse', text: 'Blooms are harvested fresh in the greenhouse at the right cut stage for travel.' },
  { icon: Snowflake, title: 'Pre-cooling in water', text: 'Stems go straight into pre-cooling water. The cold chain starts here and does not break.' },
  { icon: Ruler, title: 'Sorting by stem length', text: 'Every stem is sorted and graded by length, so bundles arrive uniform.' },
  { icon: Leaf, title: 'Deleafing', text: 'Leaves are removed cleanly before bundling, ready for the buyer’s floor.' },
  { icon: PackageCheck, title: 'Bundling & export packing', text: 'Bundled in sleeves, then packed in corrugated export boxes labelled with stem count and weight.' },
  { icon: Plane, title: 'Air shipment', text: 'Packed for air shipment to Gulf, Singapore, Malaysia and other international markets.' },
]
const markets = ['Gulf', 'Singapore', 'Malaysia', 'International markets']
const why = [
  { icon: Snowflake, title: 'Unbroken cold chain', text: 'Pre-cooling starts in water right after harvest and the cold handling continues until the box is sealed.' },
  { icon: Ruler, title: 'Uniform, graded bundles', text: 'Stems sorted by length and deleafed cleanly — bundles arrive uniform, ready for your floor.' },
  { icon: PackageCheck, title: 'Labelled export boxes', text: 'Sleeved bundles in corrugated export boxes, every box labelled with stem count and weight.' },
  { icon: Plane, title: 'Packed for air', text: 'Packing built for air shipment to the Gulf, Singapore, Malaysia and other international markets.' },
  { icon: Clock, title: 'Available weekends', text: 'Open 9 AM – 7 PM, and available on Saturday and Sunday for export enquiries.' },
  { icon: MessageCircle, title: 'Direct on WhatsApp', text: 'Send flower, quantity and destination on WhatsApp and talk directly with the exporter.' },
]
const faqs = [
  { q: 'Which flowers do you export?', a: 'Dutch roses, lotus, jasmine and seasonal blooms from the Deccan region of Karnataka.' },
  { q: 'Which markets do you ship to?', a: 'We pack for air shipment to the Gulf, Singapore, Malaysia and other international markets.' },
  { q: 'How are the flowers packed?', a: 'Harvest in the greenhouse, pre-cooling in water, sorting by stem length, deleafing, bundling in sleeves, then corrugated export boxes labelled with stem count and weight.' },
  { q: 'How do I get prices and availability?', a: 'Prices and current availability are shared on enquiry. WhatsApp us the flower, quantity and destination market.' },
  { q: 'When can I reach you?', a: '9 AM – 7 PM, and we are available on Saturday and Sunday as well.' },
]

function useReveal(dep: unknown) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal,.reveal-l,.reveal-r')
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.1 })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [dep])
}
function Petals({ n = 14 }: { n?: number }) {
  return <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {Array.from({ length: n }).map((_, i) => (
      <span key={i} className={`petal ${i % 3 === 0 ? 'petal-g' : ''}`} style={{
        left: `${(i * 71) % 100}%`, width: 10 + (i % 4) * 5, height: 14 + (i % 4) * 7,
        animationDuration: `${11 + (i % 5) * 3}s`, animationDelay: `${-i * 1.7}s`,
      }} />
    ))}
  </div>
}
function Kicker({ children, light = false }: { children: string; light?: boolean }) {
  return <p className={`flex items-center gap-3 text-[12px] font-extrabold uppercase tracking-[0.32em] ${light ? 'text-orange' : 'text-leaf'}`}>
    <span className="h-[3px] w-10 rounded bg-gradient-to-r from-brand to-orange" /> {children}</p>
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
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="bg-deep text-cream text-[13px] font-semibold">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
            <span className="flex items-center gap-2"><MapPin size={14} className="text-orange" /> Kundalahalli Gate, Bengaluru</span>
            <span className="hidden items-center gap-2 md:flex"><Clock size={14} className="text-orange" /> Open 9 AM – 7 PM · Sat &amp; Sun available</span>
            <a href={`tel:+91${PHONE}`} className="flex items-center gap-2 font-extrabold text-lime"><Phone size={14} className="text-orange" /> +91 {PHONE}</a>
          </div>
          <div className="h-[3px] bg-gradient-to-r from-brand via-orange to-brand" />
        </div>
        <div className="border-b border-deep/10 bg-cream/95 shadow-[0_10px_40px_-18px_rgba(5,46,22,.35)] backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <button onClick={() => go('Home')} aria-label="Deccan Flora Exports home" className="shrink-0 px-1 py-1">
              <img src="/img/logo.png" alt="DFX — Deccan Flora Exports" className="h-9 w-auto sm:h-11" />
            </button>
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
              {pages.map(p => (
                <button key={p} onClick={() => go(p)} className={`relative min-h-11 px-4 text-[13px] font-extrabold uppercase tracking-[0.16em] transition after:absolute after:inset-x-4 after:bottom-1 after:h-[3px] after:rounded after:bg-gradient-to-r after:from-brand after:to-orange after:transition-transform ${page === p ? 'text-forest after:scale-x-100' : 'text-ink/55 after:scale-x-0 hover:text-forest hover:after:scale-x-100'}`}>{p}</button>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a href={ENQUIRY} target="_blank" rel="noreferrer" className="hidden min-h-11 items-center gap-2 rounded-full bg-gradient-to-r from-brand to-leaf px-6 text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-lg shadow-brand/40 transition hover:brightness-110 sm:flex"><MessageCircle size={18} /> Export enquiry</a>
              <button onClick={() => setMenu(!menu)} aria-label="Menu" className="flex h-11 w-11 items-center justify-center rounded-full bg-deep text-cream lg:hidden">{menu ? <X /> : <Menu />}</button>
            </div>
          </div>
          {menu && (
            <nav className="mx-4 mb-3 rounded-3xl bg-deep p-2 shadow-2xl lg:hidden" aria-label="Mobile">
              {pages.map(p => <button key={p} onClick={() => go(p)} className={`block min-h-12 w-full rounded-2xl px-4 text-left font-bold ${page === p ? 'bg-gradient-to-r from-brand to-orange text-deep' : 'text-cream'}`}>{p}</button>)}
              <a href={ENQUIRY} target="_blank" rel="noreferrer" className="mt-1 flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-orange font-extrabold text-deep"><MessageCircle size={18} /> WhatsApp enquiry</a>
            </nav>
          )}
        </div>
      </header>

      {page === 'Home' && <Home go={go} scrollY={scrollY} />}
      {page === 'Flowers' && <Flowers />}
      {page === 'Process' && <Process />}
      {page === 'Export' && <ExportPage />}
      {page === 'Contact' && <Contact />}

      <footer className="grain relative overflow-hidden bg-deep text-cream">
        <div className="glow absolute -top-32 right-0 h-80 w-80 rounded-full bg-brand/30 blur-3xl" aria-hidden="true" />
        <div className="glow absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-orange/25 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="inline-block rounded-2xl bg-white px-3 py-2 shadow-xl"><img src="/img/logo.png" alt="DFX — Deccan Flora Exports" className="h-12 w-auto" /></div>
            <p className="mt-5 max-w-sm leading-relaxed text-cream/80">Bengaluru-based exporter of fresh cut flowers from the Deccan region of Karnataka — harvested fresh, graded, pre-cooled and packed for air shipment.</p>
            <a href="https://www.instagram.com/deccanfloraexports" target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-orange/60 px-4 font-bold text-orange transition hover:bg-orange hover:text-deep"><Instagram size={17} /> @deccanfloraexports</a>
          </div>
          <div>
            <h3 className="font-display text-2xl text-orange">Explore</h3>
            <div className="mt-4 space-y-1">{pages.map(p => <button key={p} onClick={() => go(p)} className="block min-h-10 py-1 font-semibold text-cream/80 transition hover:translate-x-1 hover:text-lime">{p}</button>)}</div>
          </div>
          <div>
            <h3 className="font-display text-2xl text-orange">Contact</h3>
            <div className="mt-4 space-y-3 text-cream/80">
              <p className="flex gap-2"><MapPin size={18} className="mt-0.5 shrink-0 text-brand" /> #43 Lakshmi Narayana Pura, Kundalahalli Gate, AECS Layout, Bengaluru 560037</p>
              <a href={`tel:+91${PHONE}`} className="flex min-h-10 items-center gap-2 font-bold hover:text-lime"><Phone size={17} className="text-brand" /> +91 {PHONE}</a>
              <a href="mailto:deccanfloraexports@gmail.com" className="flex min-h-10 items-center gap-2 break-all hover:text-lime"><Mail size={17} className="shrink-0 text-brand" /> deccanfloraexports@gmail.com</a>
              <p className="flex gap-2"><Clock size={17} className="mt-0.5 text-brand" /> 9 AM – 7 PM · Saturday &amp; Sunday available</p>
            </div>
          </div>
        </div>
        <div className="relative border-t border-cream/15">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-sm text-cream/70 sm:px-6">
            <span>© {new Date().getFullYear()} Deccan Flora Exports</span>
            <a href="https://www.webmark.co.in" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-cream">Designed &amp; Developed by <img src="https://webmark.co.in/WEBMARK-01.png" alt="WebMark" className="h-6 w-auto rounded bg-white px-1" /> WebMark</a>
          </div>
        </div>
      </footer>

      <a href={ENQUIRY} target="_blank" rel="noreferrer" aria-label="WhatsApp enquiry"
        className="floaty fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-2xl shadow-deep/40 transition hover:scale-110">
        <MessageCircle size={27} />
      </a>
    </div>
  )
}

function Home({ go, scrollY }: { go: (p: Page) => void; scrollY: number }) {
  return (<main>
    {/* HERO — cinematic, logo green/orange rich */}
    <section className="grain relative overflow-hidden bg-deep pt-[118px] text-cream sm:pt-[126px]">
      <div className="absolute inset-0" aria-hidden="true">
        <img src="/img/hero-roses.webp" alt="" className="zoomslow h-[115%] w-full object-cover opacity-55"
          style={{ transform: `translateY(${Math.min(scrollY * 0.22, 180)}px) scale(1.08)` }} />
        <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/85 to-forest/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-transparent to-deep/40" />
        <div className="glow absolute -left-24 top-24 h-96 w-96 rounded-full bg-brand/40 blur-3xl" />
        <div className="glow absolute bottom-0 right-0 h-96 w-96 rounded-full bg-orange/30 blur-3xl" />
      </div>
      <Petals />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28 lg:pt-16">
        <div>
          <p className="rise inline-flex items-center gap-2 rounded-full border border-lime/40 bg-white/10 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.26em] text-lime backdrop-blur">
            <Flower2 size={15} className="text-orange" /> Bengaluru · Karnataka · India
          </p>
          <h1 className="rise rise-1 font-display mt-7 text-[54px] font-semibold leading-[0.98] sm:text-7xl lg:text-[96px]">
            Fresh cut flowers,<br /><span className="text-grad italic">flown from<br />the Deccan.</span>
          </h1>
          <p className="rise rise-2 mt-7 max-w-xl text-lg leading-relaxed text-cream/85">
            Export-grade Dutch roses, lotus, jasmine and seasonal blooms — harvested fresh, graded, pre-cooled and packed for air shipment to the Gulf, Singapore, Malaysia and beyond.
          </p>
          <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
            <a href={ENQUIRY} target="_blank" rel="noreferrer" className="flex min-h-13 items-center gap-2 rounded-full bg-gradient-to-r from-orange to-ember px-8 py-3.5 font-extrabold uppercase tracking-[0.1em] text-deep shadow-2xl shadow-orange/40 transition hover:scale-[1.03] hover:brightness-110">Send export enquiry <ArrowRight size={18} /></a>
            <button onClick={() => go('Flowers')} className="flex min-h-13 items-center gap-2 rounded-full border-2 border-lime/60 px-8 py-3.5 font-extrabold uppercase tracking-[0.1em] text-lime backdrop-blur transition hover:bg-brand hover:text-deep">See our flowers</button>
          </div>
          <div className="rise rise-4 mt-11 flex flex-wrap gap-2.5">
            {markets.map(m => <span key={m} className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.18em] text-cream backdrop-blur"><Plane size={13} className="text-orange" /> {m}</span>)}
          </div>
        </div>
        <div className="rise rise-2 relative mx-auto hidden w-full max-w-[480px] sm:block">
          <div className="img-zoom overflow-hidden rounded-t-[999px] rounded-b-[28px] border-4 border-brand/60 shadow-2xl shadow-black/60">
            <img src="/img/pink-roses.webp" alt="Fresh pink Dutch roses" className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="floaty absolute -left-8 bottom-16 rounded-3xl bg-cream p-4 text-deep shadow-2xl lg:-left-16">
            <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-leaf"><Snowflake size={15} className="text-brand" /> Cold-chain packed</p>
            <p className="font-display mt-1 text-xl font-semibold">Harvest → pre-cool → air</p>
          </div>
          <div className="floaty-2 absolute -right-3 top-10 rounded-3xl bg-gradient-to-br from-orange to-ember p-4 text-deep shadow-2xl lg:-right-8">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em]">Now exporting</p>
            <p className="font-display mt-1 text-xl font-semibold">Dutch Roses · Lotus · Jasmine</p>
          </div>
        </div>
      </div>
      <div className="relative overflow-hidden bg-gradient-to-r from-brand via-leaf to-brand py-3.5 text-white" aria-hidden="true">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-2xl font-semibold italic">
          {[0, 1].map(i => <span key={i} className="flex gap-8">{['Dutch Roses', 'Lotus', 'Jasmine', 'Seasonal Blooms', 'Cold-Chain Packed', 'Air Shipment', 'Gulf · Singapore · Malaysia'].map(t => <span key={t} className="flex items-center gap-8">{t} <Flower2 size={16} className="text-orange" /></span>)}</span>)}
        </div>
      </div>
    </section>

    {/* INTRO — layered rich */}
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="glow absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />
      <div className="glow absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-orange/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <div className="reveal-l">
          <Kicker>Who we are</Kicker>
          <h2 className="font-display mt-4 text-4xl font-semibold leading-[1.05] text-deep sm:text-6xl">A cold chain that starts <span className="italic text-leaf">in the greenhouse.</span></h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">
            Deccan Flora Exports is a Bengaluru-based exporter of fresh cut flowers from the Deccan region of Karnataka. We supply export-grade Dutch roses, lotus, jasmine and seasonal blooms to international markets.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink/75">
            Our process is cold-chain driven: harvest in the greenhouse, pre-cooling in water, sorting by stem length, deleafing, bundling in sleeves, then export packing in corrugated boxes with stem count and weight labelled.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {['Greenhouse harvest', 'Pre-cooling in water', 'Graded by stem length', 'Labelled export boxes'].map(t => (
              <span key={t} className="flex items-center gap-2.5 rounded-2xl border border-brand/30 bg-white/70 px-4 py-3 font-bold text-forest shadow-sm"><BadgeCheck size={19} className="shrink-0 text-brand" /> {t}</span>
            ))}
          </div>
          <button onClick={() => go('Process')} className="mt-9 flex min-h-12 items-center gap-2 rounded-full bg-deep px-8 font-extrabold text-cream shadow-xl transition hover:bg-leaf">How we pack <ArrowRight size={18} className="text-orange" /></button>
        </div>
        <div className="reveal-r relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="img-zoom overflow-hidden rounded-t-[999px] rounded-b-[24px] shadow-2xl"><img src="/img/pink-roses.webp" alt="Pink roses" className="h-80 w-full object-cover sm:h-[26rem]" loading="lazy" /></div>
            <div className="img-zoom mt-12 overflow-hidden rounded-[24px] shadow-2xl"><img src="/img/bouquet.webp" alt="Fresh rose bouquet" className="h-80 w-full object-cover sm:h-[26rem]" loading="lazy" /></div>
          </div>
          <div className="floaty absolute -bottom-5 left-1/2 w-max -translate-x-1/2 rounded-full bg-gradient-to-r from-brand to-orange px-6 py-3 font-display text-lg font-semibold italic text-deep shadow-2xl">
            Dutch roses · Lotus · Jasmine · Seasonal
          </div>
        </div>
      </div>
    </section>

    {/* FLOWERS */}
    <section className="grain relative overflow-hidden bg-deep py-20 text-cream lg:py-28">
      <div className="glow absolute left-1/3 top-0 h-96 w-96 rounded-full bg-brand/30 blur-3xl" aria-hidden="true" />
      <div className="glow absolute bottom-0 right-0 h-96 w-96 rounded-full bg-orange/25 blur-3xl" aria-hidden="true" />
      <Petals n={8} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div><Kicker light>Our flowers</Kicker>
            <h2 className="font-display mt-3 text-4xl font-semibold sm:text-6xl">What we <span className="text-grad italic">export</span></h2></div>
          <button onClick={() => go('Flowers')} className="flex min-h-11 items-center gap-1 font-extrabold text-lime hover:text-orange">All flowers <ArrowUpRight size={18} /></button>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {flowers.map((f, i) => <FlowerCard key={f.name} f={f} i={i} dark />)}
        </div>
      </div>
    </section>

    {/* PROCESS */}
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="flex items-center justify-center gap-3 text-[12px] font-extrabold uppercase tracking-[0.32em] text-leaf"><span className="h-[3px] w-10 rounded bg-gradient-to-r from-brand to-orange" /> Harvest to airport <span className="h-[3px] w-10 rounded bg-gradient-to-r from-orange to-brand" /></p>
          <h2 className="font-display mt-4 text-4xl font-semibold text-deep sm:text-6xl">Six steps, one <span className="italic text-leaf">unbroken cold chain.</span></h2>
        </div>
        <div className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="reveal card-lift group relative overflow-hidden rounded-[28px] border border-brand/25 bg-white p-7 shadow-lg shadow-deep/5" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="absolute -right-6 -top-8 font-display text-[110px] font-bold leading-none text-brand/10 transition group-hover:text-orange/20">0{i + 1}</div>
              <span className="relative flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-brand to-leaf text-white shadow-lg shadow-brand/40"><s.icon size={30} /></span>
              <h3 className="font-display relative mt-6 text-[28px] font-semibold text-deep">{s.title}</h3>
              <p className="relative mt-2 leading-relaxed text-ink/70">{s.text}</p>
              <span className="relative mt-5 block h-1.5 w-14 rounded-full bg-gradient-to-r from-brand to-orange transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* WHY US + MARKETS */}
    <section className="grain relative overflow-hidden bg-gradient-to-br from-forest via-deep to-deep py-20 text-cream lg:py-28">
      <div className="glow absolute -left-24 top-10 h-96 w-96 rounded-full bg-orange/25 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal max-w-3xl">
          <Kicker light>Why Deccan Flora</Kicker>
          <h2 className="font-display mt-4 text-4xl font-semibold sm:text-6xl">Freshness, packed <span className="text-grad italic">like it matters.</span></h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {why.map((w, i) => (
            <div key={w.title} className="reveal card-lift rounded-[28px] border border-lime/20 bg-white/[0.06] p-7 backdrop-blur" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange to-ember text-deep shadow-lg shadow-orange/30"><w.icon size={27} /></span>
              <h3 className="font-display mt-5 text-2xl font-semibold">{w.title}</h3>
              <p className="mt-2 leading-relaxed text-cream/75">{w.text}</p>
            </div>
          ))}
        </div>
        <div className="reveal relative mt-14 overflow-hidden rounded-[32px] border border-lime/25 bg-white/[0.05] px-7 py-10 backdrop-blur sm:px-12">
          <svg className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-24 w-full -translate-y-1/2 lg:block" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,80 C300,0 600,100 900,20 L1200,60" fill="none" stroke="#d9a441" strokeWidth="2.5" className="route-line" opacity="0.7" />
          </svg>
          <p className="relative text-[12px] font-extrabold uppercase tracking-[0.32em] text-orange">Bengaluru → your market</p>
          <div className="relative mt-6 flex flex-wrap gap-3">
            {markets.map(m => <span key={m} className="flex items-center gap-2 rounded-full bg-cream px-5 py-2.5 font-display text-xl font-semibold text-deep shadow-lg"><Plane size={17} className="text-ember" /> {m}</span>)}
          </div>
          <p className="relative mt-6 max-w-2xl text-lg text-cream/80">Packed for air shipment from Bengaluru, Karnataka — send us your destination market and dates on WhatsApp.</p>
        </div>
      </div>
    </section>

    {/* GALLERY STRIP */}
    <section className="overflow-hidden py-16 lg:py-20">
      <div className="reveal mx-auto max-w-7xl px-4 sm:px-6">
        <Kicker>From the Deccan</Kicker>
        <h2 className="font-display mt-3 text-4xl font-semibold text-deep sm:text-5xl">Colour that <span className="italic text-leaf">travels well.</span></h2>
      </div>
      <div className="mt-10 flex gap-4 overflow-x-auto px-4 pb-4 sm:px-6 [scrollbar-width:none]">
        {['/img/hero-roses.webp', '/img/pink-roses.webp', '/img/roses-close.webp', '/img/bouquet.webp', '/img/seasonal.webp', '/img/seasonal-2.webp', '/img/white-bloom.webp'].map((src, i) => (
          <div key={src} className={`img-zoom reveal shrink-0 overflow-hidden shadow-xl ${i % 2 ? 'mt-8 rounded-[24px]' : 'rounded-t-[999px] rounded-b-[24px]'}`} style={{ transitionDelay: `${i * 60}ms` }}>
            <img src={src} alt="Fresh export flowers" loading="lazy" className="h-72 w-56 object-cover sm:h-80 sm:w-64" />
          </div>
        ))}
      </div>
    </section>

    {/* FAQ */}
    <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 lg:pb-28">
      <div className="reveal text-center">
        <p className="flex items-center justify-center gap-3 text-[12px] font-extrabold uppercase tracking-[0.32em] text-leaf"><span className="h-[3px] w-10 rounded bg-gradient-to-r from-brand to-orange" /> Buyer questions <span className="h-[3px] w-10 rounded bg-gradient-to-r from-orange to-brand" /></p>
        <h2 className="font-display mt-4 text-4xl font-semibold text-deep sm:text-5xl">Before you enquire</h2>
      </div>
      <div className="mt-10 space-y-3">
        {faqs.map((f, i) => (
          <details key={f.q} className="reveal group rounded-3xl border border-brand/25 bg-white px-6 py-5 shadow-sm open:border-orange/60 open:shadow-lg" style={{ transitionDelay: `${i * 50}ms` }}>
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-[22px] font-semibold text-deep [&::-webkit-details-marker]:hidden">
              {f.q}<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand to-orange text-white transition group-open:rotate-45"><ArrowUpRight size={18} /></span>
            </summary>
            <p className="mt-3 leading-relaxed text-ink/75">{f.a}</p>
          </details>
        ))}
      </div>
    </section>

    <CtaBand />
  </main>)
}

function FlowerCard({ f, i, dark = false }: { f: typeof flowers[number]; i: number; dark?: boolean }) {
  return (
    <article className={`reveal card-lift group overflow-hidden rounded-[28px] ${dark ? 'border border-lime/20 bg-white/[0.06] backdrop-blur' : 'border border-brand/25 bg-white shadow-lg shadow-deep/5'}`} style={{ transitionDelay: `${i * 70}ms` }}>
      {f.img
        ? <div className="img-zoom relative h-64 overflow-hidden"><img src={f.img} alt={f.name} loading="lazy" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/70 via-transparent to-transparent" />
            <span className="absolute left-4 top-4 rounded-full bg-orange px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-deep shadow-lg">{f.tag}</span></div>
        : <div className="relative flex h-64 flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-brand via-leaf to-deep text-cream">
            <Petals n={6} /><Flower2 size={58} className="relative text-orange" /><span className="font-display relative text-3xl font-semibold italic">{f.name}</span>
            <span className="absolute left-4 top-4 rounded-full bg-orange px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-deep shadow-lg">{f.tag}</span></div>}
      <div className="p-6">
        <h3 className={`font-display text-[30px] font-semibold ${dark ? 'text-cream' : 'text-deep'}`}>{f.name}</h3>
        <p className={`mt-2 leading-relaxed ${dark ? 'text-cream/75' : 'text-ink/70'}`}>{f.note}</p>
        <ul className="mt-4 space-y-1.5">
          {f.points.map(p => <li key={p} className={`flex items-center gap-2 text-sm font-bold ${dark ? 'text-lime' : 'text-leaf'}`}><BadgeCheck size={16} className="shrink-0 text-orange" /> {p}</li>)}
        </ul>
        <a href={WA(`Hello Deccan Flora Exports, I want to enquire about ${f.name} for export. Quantity: ___, Destination market: ___`)} target="_blank" rel="noreferrer"
          className="mt-6 flex min-h-11 items-center gap-2 font-extrabold text-ember transition hover:gap-3.5 hover:text-orange">Enquire on WhatsApp <ArrowRight size={17} /></a>
      </div>
    </article>
  )
}

function PageHero({ kicker, title, sub, img }: { kicker: string; title: string; sub: string; img: string }) {
  return (
    <section className="grain relative overflow-hidden bg-deep pt-[118px] text-cream sm:pt-[126px]">
      <div className="absolute inset-0" aria-hidden="true">
        <img src={img} alt="" className="zoomslow h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/85 to-forest/40" />
        <div className="glow absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-brand/40 blur-3xl" />
        <div className="glow absolute right-0 top-0 h-80 w-80 rounded-full bg-orange/30 blur-3xl" />
      </div>
      <Petals n={8} />
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:pb-24 lg:pt-16">
        <p className="rise inline-flex items-center gap-2 rounded-full border border-lime/40 bg-white/10 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.26em] text-lime backdrop-blur"><Flower2 size={15} className="text-orange" /> {kicker}</p>
        <h1 className="rise rise-1 font-display mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="rise rise-2 mt-5 max-w-2xl text-lg leading-relaxed text-cream/85">{sub}</p>
        <div className="rise rise-3 mt-8 h-1.5 w-40 rounded-full bg-gradient-to-r from-brand to-orange" />
      </div>
    </section>
  )
}

function Flowers() {
  return (<main>
    <PageHero kicker="Our flowers" title="Export-grade blooms from Karnataka" sub="Dutch roses, lotus, jasmine and seasonal flowers — harvested fresh and packed cold for air shipment. Prices and availability on enquiry." img="/img/seasonal-2.webp" />
    <section className="relative overflow-hidden py-16 lg:py-24">
      <div className="glow absolute right-0 top-0 h-96 w-96 rounded-full bg-orange/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{flowers.map((f, i) => <FlowerCard key={f.name} f={f} i={i} />)}</div>
        <div className="reveal relative mt-12 grid items-center gap-8 overflow-hidden rounded-[32px] bg-gradient-to-br from-forest to-deep p-8 text-cream shadow-2xl sm:p-12 lg:grid-cols-[1.3fr_1fr]">
          <Petals n={6} />
          <div className="relative">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Buying for a market or an event?</h2>
            <p className="mt-3 text-lg text-cream/80">Tell us the flower, quantity and destination. We will reply with current availability and export packing details.</p>
          </div>
          <a href={ENQUIRY} target="_blank" rel="noreferrer" className="relative flex min-h-13 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange to-ember px-7 py-3.5 font-extrabold text-deep shadow-xl transition hover:scale-[1.03]"><MessageCircle size={19} /> WhatsApp +91 {PHONE}</a>
        </div>
      </div>
    </section>
  </main>)
}

function Process() {
  return (<main>
    <PageHero kicker="Our process" title="Cold-chain driven, harvest to airport" sub="The process that works is very cold-chain driven — every step protects freshness until your market receives the box." img="/img/white-bloom.webp" />
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => (
          <div key={s.title} className="reveal card-lift group relative overflow-hidden rounded-[28px] border border-brand/25 bg-white p-7 shadow-lg shadow-deep/5" style={{ transitionDelay: `${i * 70}ms` }}>
            <div className="absolute -right-6 -top-8 font-display text-[110px] font-bold leading-none text-brand/10 transition group-hover:text-orange/20">0{i + 1}</div>
            <span className="relative flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-brand to-leaf text-white shadow-lg shadow-brand/40"><s.icon size={30} /></span>
            <h2 className="font-display relative mt-6 text-[28px] font-semibold text-deep">{s.title}</h2>
            <p className="relative mt-2 leading-relaxed text-ink/70">{s.text}</p>
            <span className="relative mt-5 block h-1.5 w-14 rounded-full bg-gradient-to-r from-brand to-orange transition-all duration-500 group-hover:w-full" />
          </div>
        ))}
      </div>
      <div className="reveal img-zoom relative mt-12 overflow-hidden rounded-[32px] shadow-2xl">
        <img src="/img/hero-roses.webp" alt="Fresh red roses" className="h-80 w-full object-cover sm:h-[26rem]" loading="lazy" />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-deep/95 via-deep/30 to-transparent p-7 sm:p-12">
          <div>
            <p className="text-[12px] font-extrabold uppercase tracking-[0.3em] text-orange">Every box</p>
            <p className="font-display mt-2 max-w-2xl text-3xl font-semibold text-white sm:text-5xl">Stem count and weight labelled on every export box.</p>
          </div>
        </div>
      </div>
    </section>
    <CtaBand />
  </main>)
}

function ExportPage() {
  return (<main>
    <PageHero kicker="Export" title="From Bengaluru to your market" sub="We pack for air shipment to the Gulf, Singapore, Malaysia and other international markets." img="/img/pink-roses.webp" />
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {markets.map((m, i) => (
          <div key={m} className="reveal card-lift group relative overflow-hidden rounded-[28px] bg-gradient-to-br from-forest to-deep p-7 text-cream shadow-xl" style={{ transitionDelay: `${i * 70}ms` }}>
            <div className="glow absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange/30 blur-2xl" aria-hidden="true" />
            <Plane className="relative text-orange transition duration-500 group-hover:translate-x-2 group-hover:-translate-y-1" size={32} />
            <h2 className="font-display relative mt-5 text-[30px] font-semibold">{m}</h2>
            <p className="relative mt-2 text-cream/75">Air-shipment packing from Bengaluru, Karnataka.</p>
            <span className="relative mt-5 block h-1.5 w-12 rounded-full bg-gradient-to-r from-brand to-orange transition-all duration-500 group-hover:w-full" />
          </div>
        ))}
      </div>
      <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
        <div className="reveal-l">
          <Kicker>Start an enquiry</Kicker>
          <h2 className="font-display mt-4 text-4xl font-semibold text-deep sm:text-5xl">What to send in your enquiry</h2>
          <ul className="mt-7 space-y-3.5">
            {['Flower name — Dutch roses, lotus, jasmine or seasonal', 'Quantity you need', 'Destination market / city', 'Date you need the shipment'].map(t => (
              <li key={t} className="flex items-center gap-3 rounded-2xl border border-brand/25 bg-white px-5 py-4 text-lg font-semibold text-forest shadow-sm"><Flower2 className="shrink-0 text-ember" size={21} />{t}</li>
            ))}
          </ul>
          <a href={ENQUIRY} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-13 items-center gap-2 rounded-full bg-gradient-to-r from-orange to-ember px-8 py-3.5 font-extrabold text-deep shadow-xl shadow-orange/30 transition hover:scale-[1.03]"><MessageCircle size={19} /> Start on WhatsApp</a>
        </div>
        <div className="reveal-r img-zoom relative overflow-hidden rounded-t-[999px] rounded-b-[32px] border-4 border-brand/50 shadow-2xl">
          <img src="/img/bouquet.webp" alt="Fresh roses packed for export" className="h-full min-h-[26rem] w-full object-cover" loading="lazy" />
        </div>
      </div>
    </section>
  </main>)
}

function Contact() {
  const [form, setForm] = useState({ name: '', flower: 'Dutch Roses', qty: '', market: '' })
  const send = () => window.open(WA(`Hello Deccan Flora Exports, I am ${form.name || '___'}. Enquiry: ${form.flower}, Quantity: ${form.qty || '___'}, Destination market: ${form.market || '___'}`), '_blank')
  const input = 'min-h-12 w-full rounded-2xl border-2 border-brand/25 bg-cream px-4 font-semibold text-deep outline-none transition focus:border-orange'
  return (<main>
    <PageHero kicker="Contact" title="Talk to Deccan Flora Exports" sub="Call or WhatsApp us for export enquiries. Open 9 AM – 7 PM, Saturday and Sunday available." img="/img/seasonal.webp" />
    <section className="relative overflow-hidden py-16 lg:py-24">
      <div className="glow absolute left-0 top-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div className="reveal-l space-y-4">
          {[
            { icon: Phone, label: 'Phone / WhatsApp', value: `+91 ${PHONE}`, href: `tel:+91${PHONE}` },
            { icon: Mail, label: 'Email', value: 'deccanfloraexports@gmail.com', href: 'mailto:deccanfloraexports@gmail.com' },
            { icon: MapPin, label: 'Address', value: '#43 Lakshmi Narayana Pura, Kundalahalli Gate, AECS Layout, Bengaluru 560037', href: 'https://maps.google.com/?q=Kundalahalli+Gate+AECS+Layout+Bengaluru+560037' },
            { icon: Instagram, label: 'Instagram', value: '@deccanfloraexports', href: 'https://www.instagram.com/deccanfloraexports' },
            { icon: Clock, label: 'Business hours', value: '9 AM – 7 PM · Saturday & Sunday available', href: '' },
          ].map(c => (
            <a key={c.label} href={c.href || undefined} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
              className="card-lift flex items-center gap-4 rounded-[24px] border border-brand/25 bg-white p-5 shadow-md shadow-deep/5">
              <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-leaf p-3 text-white shadow-lg shadow-brand/30"><c.icon size={23} /></span>
              <span className="min-w-0"><span className="block text-[12px] font-extrabold uppercase tracking-[0.18em] text-ember">{c.label}</span><span className="break-words font-bold text-deep">{c.value}</span></span>
            </a>
          ))}
        </div>
        <div className="reveal-r grain relative overflow-hidden rounded-[32px] bg-gradient-to-br from-forest to-deep p-8 text-cream shadow-2xl sm:p-10">
          <Petals n={6} />
          <div className="relative">
            <h2 className="font-display text-4xl font-semibold">Export enquiry</h2>
            <p className="mt-2 text-cream/80">Fill this in — it opens WhatsApp with your enquiry ready to send.</p>
            <div className="mt-7 space-y-4">
              <input aria-label="Your name" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={input} />
              <select aria-label="Flower" value={form.flower} onChange={e => setForm({ ...form, flower: e.target.value })} className={input}>
                {flowers.map(f => <option key={f.name}>{f.name}</option>)}
              </select>
              <input aria-label="Quantity" placeholder="Quantity (e.g. 500 stems)" value={form.qty} onChange={e => setForm({ ...form, qty: e.target.value })} className={input} />
              <input aria-label="Destination market" placeholder="Destination market (e.g. Dubai, Singapore)" value={form.market} onChange={e => setForm({ ...form, market: e.target.value })} className={input} />
            </div>
            <button onClick={send} className="mt-7 flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange to-ember py-3.5 font-extrabold text-deep shadow-xl transition hover:scale-[1.02]"><MessageCircle size={19} /> Send on WhatsApp</button>
          </div>
        </div>
      </div>
    </section>
  </main>)
}

function CtaBand() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:pb-28">
      <div className="reveal grain relative overflow-hidden rounded-[36px] bg-deep px-7 py-16 text-center text-cream shadow-2xl sm:px-12 lg:py-20">
        <img src="/img/hero-roses.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/90 via-forest/70 to-deep/90" aria-hidden="true" />
        <Petals n={10} />
        <div className="relative">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.32em] text-orange">Gulf · Singapore · Malaysia · International</p>
          <h2 className="font-display mx-auto mt-4 max-w-2xl text-4xl font-semibold sm:text-6xl">Need fresh flowers for <span className="text-grad italic">your market?</span></h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-cream/85">Send the flower, quantity and destination on WhatsApp. We reply during business hours, 9 AM – 7 PM.</p>
          <a href={ENQUIRY} target="_blank" rel="noreferrer" className="mt-9 inline-flex min-h-13 items-center gap-2 rounded-full bg-gradient-to-r from-orange to-ember px-9 py-3.5 font-extrabold text-deep shadow-2xl shadow-orange/40 transition hover:scale-[1.04]"><MessageCircle size={19} /> WhatsApp +91 {PHONE}</a>
        </div>
      </div>
    </section>
  )
}
