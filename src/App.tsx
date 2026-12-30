import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, BadgeCheck, Clock, Flower2, Instagram, Leaf, Mail, MapPin, Menu, MessageCircle, PackageCheck, Phone, Plane, Ruler, Snowflake, Sprout, X, ChevronUp } from 'lucide-react'

const PHONE = '8971418182'
const WA = (msg: string) => `https://wa.me/91${PHONE}?text=${encodeURIComponent(msg)}`
const ENQUIRY = WA('Hello Deccan Flora Exports, I want to enquire about fresh cut flowers for export. Flower: ___, Quantity: ___, Destination market: ___')
const pages = ['Home', 'Flowers', 'Process', 'Export', 'Contact'] as const
type Page = typeof pages[number]

const flowers = [
  { name: 'Dutch Roses', img: '/img/roses-close.webp', note: 'Export-grade roses from the Deccan region, sorted by stem length and bundled in sleeves.', tag: 'Cut flowers', points: ['Sorted by stem length', 'Bundled in sleeves', 'Export-box packed'] },
  { name: 'Lotus', img: '/img/lotus.webp', note: 'Fresh lotus, harvested and packed for air shipment. Ask us for current availability.', tag: 'Fresh blooms', points: ['Harvested fresh', 'Packed cold', 'Availability on enquiry'] },
  { name: 'Jasmine', img: '/img/jasmine.webp', note: 'Fragrant jasmine, handled cold from harvest so it reaches your market fresh.', tag: 'Fresh blooms', points: ['Handled cold', 'Fresh from harvest', 'Air-shipment ready'] },
  { name: 'Seasonal Blooms', img: '/img/seasonal.webp', note: 'Seasonal flowers as they come into harvest in Karnataka. Tell us your market and dates.', tag: 'Seasonal', points: ['As harvest comes', 'Karnataka grown', 'Dates on enquiry'] },
]
const steps = [
  { img: '/img/greenhouse.webp', icon: Sprout, title: 'Harvest in greenhouse', text: 'Blooms are harvested fresh in the greenhouse at the right cut stage for travel.' },
  { img: '/img/white-bloom.webp', icon: Snowflake, title: 'Pre-cooling in water', text: 'Stems go straight into pre-cooling water. The cold chain starts here and does not break.' },
  { img: '/img/single-rose.webp', icon: Ruler, title: 'Sorting by stem length', text: 'Every stem is sorted and graded by length, so bundles arrive uniform.' },
  { img: '/img/packing.webp', icon: Leaf, title: 'Deleafing', text: 'Leaves are removed cleanly before bundling, ready for the buyer’s floor.' },
  { img: '/img/rose-handling.webp', icon: PackageCheck, title: 'Bundling & export packing', text: 'Bundled in sleeves, then packed in corrugated export boxes labelled with stem count and weight.' },
  { img: '/img/air-shipment.webp', icon: Plane, title: 'Air shipment', text: 'Packed for air shipment to Gulf, Singapore, Malaysia and other international markets.' },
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

const gallery = [
  ['/img/hero-roses.webp','Dutch roses'],['/img/lotus.webp','Lotus'],['/img/pink-roses.webp','Pink roses'],
  ['/img/jasmine.webp','Jasmine'],['/img/greenhouse.webp','Greenhouse rows'],['/img/red-rose.webp','Red rose'],
  ['/img/packing.webp','Deleafing & packing'],['/img/seasonal-yellow.webp','Seasonal blooms'],['/img/lotus-bud.webp','Lotus bud'],
  ['/img/cream-roses.webp','Cream roses'],['/img/rose-handling.webp','Rose handling'],['/img/jasmine-close.webp','Jasmine close-up'],
  ['/img/peach-bouquet.webp','Rose bouquet'],['/img/garden-roses.webp','Rose garden'],['/img/air-shipment.webp','Air shipment'],
] as const

function useReveal(dep: unknown) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal,.reveal-l,.reveal-r,.reveal-scale,.img-reveal')
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.08, rootMargin: '0px 0px -40px 0px' })
    els.forEach(el => io.observe(el)); return () => io.disconnect()
  }, [dep])
}

function Kicker({ children, light = false }: { children: string; light?: boolean }) {
  return <p className={`eyebrow flex items-center gap-3 ${light ? '!text-goldbg' : ''}`}>
    <span className="h-px w-10 bg-gold" /> {children}</p>
}

export default function App() {
  const [page, setPage] = useState<Page>(() => {
    const p = location.pathname.replace('/', '')
    return (pages.find(x => x.toLowerCase() === p) ?? 'Home') as Page
  })
  const [menu, setMenu] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [progress, setProgress] = useState(0)
  useReveal(page)
  useEffect(() => {
    const on = () => { setScrollY(window.scrollY); const h = document.documentElement; setProgress(h.scrollHeight > h.clientHeight ? window.scrollY / (h.scrollHeight - h.clientHeight) : 0) }
    addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on)
  }, [])
  const go = (p: Page) => { setPage(p); setMenu(false); history.pushState(null, '', p === 'Home' ? '/' : '/' + p.toLowerCase()); window.scrollTo({ top: 0 }) }

  return (
    <div className="min-h-screen">
      {/* announcement strip — Morphera pattern */}
      <div className="fixed inset-x-0 top-0 z-50">
        <div className={`overflow-hidden bg-deep text-cream transition-all duration-500 ${scrollY > 80 ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100'}`}>
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-[11.5px] font-semibold sm:px-6 sm:text-[12.5px]">
            <span className="flex min-w-0 items-center gap-2"><MapPin size={13} className="shrink-0 text-goldbg" /> <span className="truncate">Kundalahalli Gate, Bengaluru</span></span>
            <span className="hidden items-center gap-2 md:flex"><Clock size={13} className="text-goldbg" /> Open 9 AM – 7 PM · Sat &amp; Sun available</span>
            <a href={`tel:+91${PHONE}`} className="flex shrink-0 items-center gap-2 whitespace-nowrap font-bold text-goldbg"><Phone size={13} /> +91 {PHONE}</a>
          </div>
        </div>
        <header className={`relative border-b hairline backdrop-blur-md transition-all duration-500 ${scrollY > 80 ? 'bg-cream/95 shadow-[0_16px_40px_-20px_rgba(13,47,26,0.45)]' : 'bg-cream/90'}`}>
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <button onClick={() => go('Home')} aria-label="Deccan Flora Exports home" className="flex min-h-11 shrink-0 items-center">
              <img src="/img/logo.png" alt="DFX — Deccan Flora Exports" className={`w-auto transition-all duration-500 ${scrollY > 80 ? 'h-8 sm:h-10' : 'h-9 sm:h-12'}`} />
            </button>
            <nav className="hidden items-center gap-1.5 rounded-full border hairline bg-milk/70 p-1.5 lg:flex" aria-label="Main">
              {pages.map(p => (
                <button key={p} onClick={() => go(p)} className={`nav-link min-h-11 rounded-full px-4 text-[13px] font-bold uppercase tracking-[0.16em] transition ${page === p ? 'active bg-deep text-goldbg shadow-lg' : 'text-ink/55 hover:bg-sand hover:text-deep'}`}>{p}</button>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a href={ENQUIRY} target="_blank" rel="noreferrer" className="btn btn-gold hidden min-h-11 px-6 md:inline-flex"><MessageCircle size={17} /> Export enquiry</a>
              <a href={`tel:+91${PHONE}`} aria-label="Call Deccan Flora Exports" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border hairline bg-milk text-deep md:hidden"><Phone size={19} /></a>
              <button onClick={() => setMenu(!menu)} aria-label="Menu" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-deep text-cream lg:hidden">{menu ? <X /> : <Menu />}</button>
            </div>
          </div>
          {menu && (
            <nav className="menu-in mx-4 mb-3 overflow-hidden rounded-3xl bg-deep p-2 shadow-2xl lg:hidden" aria-label="Mobile">
              {pages.map(p => <button key={p} onClick={() => go(p)} className={`block min-h-12 w-full rounded-2xl px-4 text-left font-display text-xl ${page === p ? 'bg-goldbg text-deep' : 'text-cream'}`}>{p}</button>)}
              <a href={ENQUIRY} target="_blank" rel="noreferrer" className="btn btn-wa mt-2 w-full"><MessageCircle size={18} /> WhatsApp enquiry</a>
            </nav>
          )}
          <span aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-leafbright to-goldbg transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
        </header>
      </div>

      {page === 'Home' && <Home go={go} scrollY={scrollY} />}
      {page === 'Flowers' && <Flowers />}
      {page === 'Process' && <Process />}
      {page === 'Export' && <ExportPage />}
      {page === 'Contact' && <Contact />}

      <footer className="bg-deep text-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="inline-block rounded-2xl bg-white px-3 py-2"><img src="/img/logo.png" alt="DFX — Deccan Flora Exports" className="h-12 w-auto" /></div>
            <p className="mt-5 max-w-sm leading-relaxed text-cream/75">Bengaluru-based exporter of fresh cut flowers from the Deccan region of Karnataka — harvested fresh, graded, pre-cooled and packed for air shipment.</p>
            <a href="https://www.instagram.com/deccanfloraexports" target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-gold/60 px-5 font-bold text-goldbg transition hover:bg-goldbg hover:text-deep"><Instagram size={17} /> @deccanfloraexports</a>
          </div>
          <div>
            <h3 className="font-display text-2xl text-goldbg">Explore</h3>
            <div className="mt-4 space-y-1">{pages.map(p => <button key={p} onClick={() => go(p)} className="flex min-h-11 items-center py-1 font-semibold text-cream/75 transition hover:translate-x-1 hover:text-cream">{p}</button>)}</div>
          </div>
          <div>
            <h3 className="font-display text-2xl text-goldbg">Contact</h3>
            <div className="mt-4 space-y-3 text-cream/75">
              <p className="flex gap-2"><MapPin size={18} className="mt-0.5 shrink-0 text-gold" /> #43 Lakshmi Narayana Pura, Kundalahalli Gate, AECS Layout, Bengaluru 560037</p>
              <a href={`tel:+91${PHONE}`} className="flex min-h-11 items-center gap-2 font-bold hover:text-cream"><Phone size={17} className="text-gold" /> +91 {PHONE}</a>
              <a href="mailto:deccanfloraexports@gmail.com" className="flex min-h-11 items-center gap-2 break-all hover:text-cream"><Mail size={17} className="shrink-0 text-gold" /> deccanfloraexports@gmail.com</a>
              <p className="flex gap-2"><Clock size={17} className="mt-0.5 text-gold" /> 9 AM – 7 PM · Saturday &amp; Sunday available</p>
            </div>
          </div>
        </div>
        <div className="border-t border-cream/15">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-sm text-cream/65 sm:px-6">
            <span>© {new Date().getFullYear()} Deccan Flora Exports</span>
            <a href="https://www.webmark.co.in" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-cream">Designed &amp; Developed by <img src="https://webmark.co.in/WEBMARK-01.png" alt="WebMark" className="h-6 w-auto rounded bg-white px-1" /> WebMark</a>
          </div>
        </div>
      </footer>

      {scrollY > 600 && <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="menu-in fixed bottom-4 left-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-deep text-goldbg shadow-2xl transition hover:-translate-y-1 sm:bottom-5 sm:left-5"><ChevronUp size={24} /></button>}
      <a href={ENQUIRY} target="_blank" rel="noreferrer" aria-label="WhatsApp enquiry"
        className="floaty fixed bottom-4 right-4 z-50 flex h-14 w-14 sm:bottom-5 sm:right-5 items-center justify-center rounded-full bg-[#25d366] text-white shadow-2xl transition hover:scale-110">
        <MessageCircle size={27} />
      </a>
    </div>
  )
}

function Home({ go, scrollY }: { go: (p: Page) => void; scrollY: number }) {
  return (<main>
    {/* HERO — Balaji formula: cream canvas, giant Marcellus overlapping arch photo, meta row */}
    <section className="relative overflow-hidden pt-[104px] sm:pt-[128px]">
      <span aria-hidden="true" className="font-display pointer-events-none absolute -right-6 top-28 hidden select-none text-[190px] leading-none text-gold/10 lg:block">DFX</span>
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pb-20 lg:pt-12">
        <div className="relative z-10">
          <p className="rise eyebrow flex items-center gap-3"><span className="h-px w-10 bg-gold" /> Deccan Flora Exports · Bengaluru</p>
          <h1 className="rise rise-1 font-display mt-6 text-[44px] leading-[1.04] min-[400px]:text-[52px] text-deep sm:text-7xl lg:text-[92px]">
            Fresh cut flowers,<br />flown from<br /><span className="text-goldbright">the Deccan.</span>
          </h1>
          <p className="rise rise-2 mt-7 max-w-xl text-lg leading-relaxed text-ink/75">
            Export-grade Dutch roses, lotus, jasmine and seasonal blooms — harvested fresh, graded, pre-cooled and packed for air shipment to the Gulf, Singapore, Malaysia and beyond.
          </p>
          <div className="rise rise-3 mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={ENQUIRY} target="_blank" rel="noreferrer" className="btn btn-gold w-full sm:w-auto">Send export enquiry <ArrowRight size={18} /></a>
            <button onClick={() => go('Flowers')} className="btn btn-line w-full sm:w-auto">See our flowers</button>
          </div>
          <div className="rise rise-4 mt-12 grid max-w-xl grid-cols-3 gap-3 border-t hairline pt-6 sm:gap-4">
            {[['Dutch Roses', 'Lotus · Jasmine'], ['Gulf · Singapore', 'Malaysia · Intl.'], ['9 AM – 7 PM', 'Sat & Sun open']].map(([a, b]) => (
              <div key={a}><p className="font-display text-[15px] leading-tight text-deep min-[400px]:text-lg sm:text-xl">{a}</p><p className="mt-1 text-[12px] font-bold uppercase tracking-[0.14em] text-ink/50">{b}</p></div>
            ))}
          </div>
        </div>
        <div className="rise rise-2 relative mx-auto w-full max-w-[500px]">
          <div className="img-zoom overflow-hidden rounded-t-[999px] rounded-b-[28px] shadow-2xl shadow-brown/30">
            <img src="/img/hero-roses.webp" alt="Fresh red Dutch roses" className="aspect-[4/5] w-full object-cover"
              style={{ transform: `translateY(${Math.min(scrollY * 0.06, 40)}px) scale(1.12)` }} />
          </div>
          <div className="img-zoom absolute left-0 bottom-14 hidden w-36 overflow-hidden rounded-3xl border-4 border-cream shadow-2xl sm:block lg:-left-14 lg:w-44">
            <img src="/img/pink-roses.webp" alt="Pink roses" className="aspect-square w-full object-cover" />
          </div>
          <div className="floaty absolute right-2 top-16 max-w-[calc(100vw-2.5rem)] rounded-3xl sm:right-4 bg-deep px-5 py-4 text-cream shadow-2xl xl:-right-8">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-goldbg"><Snowflake size={14} /> Cold-chain packed</p>
            <p className="font-display mt-1 text-lg">Harvest → pre-cool → air</p>
          </div>
        </div>
      </div>
      {/* marquee — Balaji/Sri rhythm */}
      <div className="relative overflow-hidden bg-deep py-3.5 text-cream" aria-hidden="true">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-2xl">
          {[0, 1].map(i => <span key={i} className="flex gap-8">{['Dutch Roses', 'Lotus', 'Jasmine', 'Seasonal Blooms', 'Cold-Chain Packed', 'Air Shipment', 'Gulf · Singapore · Malaysia'].map(t => <span key={t} className="flex items-center gap-8">{t} <Flower2 size={15} className="text-goldbg" /></span>)}</span>)}
        </div>
      </div>
    </section>

    {/* INTRO */}
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <div className="reveal-l">
          <Kicker>Who we are</Kicker>
          <h2 className="font-display mt-4 text-4xl leading-[1.08] text-deep sm:text-6xl">A cold chain that starts <span className="text-goldbright">in the greenhouse.</span></h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">Deccan Flora Exports is a Bengaluru-based exporter of fresh cut flowers from the Deccan region of Karnataka. We supply export-grade Dutch roses, lotus, jasmine and seasonal blooms to international markets.</p>
          <p className="mt-4 text-lg leading-relaxed text-ink/75">Our process is cold-chain driven: harvest in the greenhouse, pre-cooling in water, sorting by stem length, deleafing, bundling in sleeves, then export packing in corrugated boxes with stem count and weight labelled.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {['Greenhouse harvest', 'Pre-cooling in water', 'Graded by stem length', 'Labelled export boxes'].map(t => (
              <span key={t} className="flex items-center gap-2.5 rounded-2xl border hairline bg-milk px-4 py-3 font-bold text-deep"><BadgeCheck size={19} className="shrink-0 text-goldbright" /> {t}</span>
            ))}
          </div>
          <button onClick={() => go('Process')} className="btn btn-ink mt-9 w-full sm:w-auto">How we pack <ArrowRight size={18} className="text-goldbg" /></button>
        </div>
        <div className="reveal-r relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="img-zoom overflow-hidden rounded-t-[999px] rounded-b-[24px] shadow-xl"><img src="/img/greenhouse.webp" alt="Greenhouse rows of flowers" className="h-80 w-full object-cover sm:h-[26rem]" loading="lazy" /></div>
            <div className="img-zoom mt-12 overflow-hidden rounded-[24px] shadow-xl"><img src="/img/lotus.webp" alt="Pink lotus flower" className="h-80 w-full object-cover sm:h-[26rem]" loading="lazy" /></div>
          </div>
          <div className="floaty absolute -bottom-5 left-1/2 w-max max-w-[92vw] -translate-x-1/2 rounded-full bg-deep px-6 py-3 text-center font-display text-base text-cream shadow-2xl sm:text-lg">
            Dutch roses · Lotus · Jasmine · Seasonal
          </div>
        </div>
      </div>
    </section>

    {/* FLOWERS — deep colour-block (Balaji rhythm) */}
    <section className="relative overflow-hidden bg-deep py-20 text-cream lg:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div><Kicker light>Our flowers</Kicker>
            <h2 className="font-display mt-3 text-4xl sm:text-6xl">What we <span className="text-goldbg">export</span></h2></div>
          <button onClick={() => go('Flowers')} className="flex min-h-11 items-center gap-1 font-bold text-goldbg hover:text-cream">All flowers <ArrowUpRight size={18} /></button>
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
          <p className="eyebrow flex items-center justify-center gap-3"><span className="h-px w-10 bg-gold" /> Harvest to airport <span className="h-px w-10 bg-gold" /></p>
          <h2 className="font-display mt-4 text-4xl text-deep sm:text-6xl">Six steps, one <span className="text-goldbright">unbroken cold chain.</span></h2>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => <StepCard key={s.title} s={s} i={i} />)}
        </div>
      </div>
    </section>

    {/* JOURNEY IN PICTURES */}
    <section className="relative overflow-hidden pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div><Kicker>Harvest to airport</Kicker>
            <h2 className="font-display mt-3 text-4xl text-deep sm:text-5xl">The journey, <span className="text-goldbright">in pictures.</span></h2></div>
          <button onClick={() => go('Process')} className="flex min-h-11 items-center gap-1 font-bold text-leaf hover:text-deep">See the process <ArrowUpRight size={18} /></button>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[['/img/greenhouse-2.webp','01 · Greenhouse harvest'],['/img/packing.webp','02 · Deleafing & packing'],['/img/rose-handling.webp','03 · Bundling roses'],['/img/air-shipment.webp','04 · Air shipment']].map(([src,label],i) => (
            <figure key={label} className={`img-reveal img-zoom group relative overflow-hidden shadow-lg ${i % 2 ? 'mt-6 rounded-[24px] sm:mt-10' : 'rounded-t-[999px] rounded-b-[24px]'}`} style={{ transitionDelay: `${i * 90}ms` }}>
              <img src={src} alt={label} loading="lazy" className="h-64 w-full object-cover transition duration-700 group-hover:scale-110 sm:h-80" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 to-transparent px-4 pb-4 pt-12 font-display text-base text-cream sm:text-lg">{label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>

    {/* WHY + MARKETS */}
    <section className="relative overflow-hidden bg-deep py-20 text-cream lg:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal max-w-3xl">
          <Kicker light>Why Deccan Flora</Kicker>
          <h2 className="font-display mt-4 text-4xl sm:text-6xl">Freshness, packed <span className="text-goldbg">like it matters.</span></h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {why.map((w, i) => (
            <div key={w.title} className="reveal card-lift rounded-[28px] border border-cream/15 bg-cream/[0.04] p-7" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-goldbg text-deep"><w.icon size={27} /></span>
              <h3 className="font-display mt-5 text-2xl">{w.title}</h3>
              <p className="mt-2 leading-relaxed text-cream/70">{w.text}</p>
            </div>
          ))}
        </div>
        <div className="reveal mt-14 rounded-[32px] border border-cream/15 bg-cream/[0.04] px-7 py-10 sm:px-12">
          <p className="eyebrow !text-goldbg">Bengaluru → your market</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {markets.map(m => <span key={m} className="flex items-center gap-2 rounded-full bg-cream px-5 py-2.5 font-display text-xl text-deep"><Plane size={17} className="text-goldbright" /> {m}</span>)}
          </div>
          <p className="mt-6 max-w-2xl text-lg text-cream/75">Packed for air shipment from Bengaluru, Karnataka — send us your destination market and dates on WhatsApp.</p>
        </div>
      </div>
    </section>

    {/* GALLERY */}
    <section className="overflow-hidden py-16 lg:py-20">
      <div className="reveal mx-auto max-w-7xl px-4 sm:px-6">
        <Kicker>From the Deccan</Kicker>
        <h2 className="font-display mt-3 text-4xl text-deep sm:text-5xl">Colour that <span className="text-goldbright">travels well.</span></h2>
      </div>
      <div className="gallery-scroll mt-10 flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:px-6 [scrollbar-width:none]">
        {gallery.map(([src, label], i) => (
          <figure key={src} className={`img-zoom reveal group relative shrink-0 snap-start overflow-hidden shadow-lg ${i % 2 ? 'mt-8 rounded-[24px]' : 'rounded-t-[999px] rounded-b-[24px]'}`} style={{ transitionDelay: `${(i % 5) * 60}ms` }}>
            <img src={src} alt={label} loading="lazy" className="h-72 w-56 object-cover transition duration-700 group-hover:scale-110 sm:h-80 sm:w-64" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 to-transparent px-4 pb-4 pt-12 font-display text-lg text-cream">{label}</figcaption>
          </figure>
        ))}
      </div>
      <p className="mx-auto mt-2 max-w-7xl px-4 text-sm font-bold uppercase tracking-[0.18em] text-ink/45 sm:px-6">Scroll sideways →</p>
    </section>

    {/* FAQ */}
    <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 lg:pb-28">
      <div className="reveal text-center">
        <p className="eyebrow flex items-center justify-center gap-3"><span className="h-px w-10 bg-gold" /> Buyer questions <span className="h-px w-10 bg-gold" /></p>
        <h2 className="font-display mt-4 text-4xl text-deep sm:text-5xl">Before you enquire</h2>
      </div>
      <div className="mt-10 space-y-3">
        {faqs.map((f, i) => (
          <details key={f.q} className="reveal group rounded-3xl border hairline bg-milk px-6 py-5 open:shadow-lg" style={{ transitionDelay: `${i * 50}ms` }}>
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 font-display text-xl sm:text-[22px] text-deep">
              {f.q}<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-goldbg text-deep transition group-open:rotate-45"><ArrowUpRight size={18} /></span>
            </summary>
            <p className="mt-3 leading-relaxed text-ink/75">{f.a}</p>
          </details>
        ))}
      </div>
    </section>

    <CtaBand />
  </main>)
}

function StepCard({ s, i }: { s: typeof steps[number]; i: number }) {
  return (
    <div className="reveal card-lift group relative overflow-hidden rounded-[28px] border hairline bg-milk p-7 shadow-sm" style={{ transitionDelay: `${i * 70}ms` }}>
      <div className="img-zoom relative -mx-7 -mt-7 mb-6 h-44 overflow-hidden">
        <img src={s.img} alt={s.title} loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: i === 2 ? '50% 18%' : '50% 50%' }} />
        <span className="absolute inset-0 bg-gradient-to-t from-deep/55 to-transparent" />
        <span className="font-display absolute bottom-3 right-5 text-5xl text-cream/90">0{i + 1}</span>
      </div>
      <span className="relative -mt-14 flex h-16 w-16 items-center justify-center rounded-3xl bg-deep text-goldbg shadow-xl ring-4 ring-milk"><s.icon size={30} /></span>
      <h3 className="font-display relative mt-6 text-[28px] text-deep">{s.title}</h3>
      <p className="relative mt-2 leading-relaxed text-ink/70">{s.text}</p>
      <span className="relative mt-5 block h-[3px] w-14 rounded-full bg-gold transition-all duration-500 group-hover:w-full" />
    </div>
  )
}

function FlowerCard({ f, i, dark = false }: { f: typeof flowers[number]; i: number; dark?: boolean }) {
  return (
    <article className={`reveal card-lift group overflow-hidden rounded-[28px] ${dark ? 'border border-cream/15 bg-cream/[0.04]' : 'border hairline bg-milk shadow-sm'}`} style={{ transitionDelay: `${i * 70}ms` }}>
      {f.img
        ? <div className="img-zoom relative h-64 overflow-hidden"><img src={f.img} alt={f.name} loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute left-4 top-4 rounded-full bg-cream px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-deep">{f.tag}</span></div>
        : <div className="relative flex h-64 flex-col items-center justify-center gap-3 bg-sand text-deep">
            <Flower2 size={54} className="text-goldbright" /><span className="font-display text-3xl">{f.name}</span>
            <span className="absolute left-4 top-4 rounded-full bg-cream px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-deep">{f.tag}</span></div>}
      <div className="p-6">
        <h3 className={`font-display text-[30px] ${dark ? 'text-cream' : 'text-deep'}`}>{f.name}</h3>
        <p className={`mt-2 leading-relaxed ${dark ? 'text-cream/70' : 'text-ink/70'}`}>{f.note}</p>
        <ul className="mt-4 space-y-1.5">
          {f.points.map(p => <li key={p} className={`flex items-center gap-2 text-sm font-bold ${dark ? 'text-cream/85' : 'text-deep'}`}><BadgeCheck size={16} className="shrink-0 text-goldbright" /> {p}</li>)}
        </ul>
        <a href={WA(`Hello Deccan Flora Exports, I want to enquire about ${f.name} for export. Quantity: ___, Destination market: ___`)} target="_blank" rel="noreferrer"
          className="mt-6 flex min-h-11 items-center gap-2 font-bold text-goldbright transition hover:gap-3.5">Enquire on WhatsApp <ArrowRight size={17} /></a>
      </div>
    </article>
  )
}

function PageHero({ kicker, title, sub, img }: { kicker: string; title: string; sub: string; img: string }) {
  return (
    <section className="relative overflow-hidden pt-[104px] sm:pt-[128px]">
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pb-20 lg:pt-12">
        <div>
          <p className="rise eyebrow flex items-center gap-3"><span className="h-px w-10 bg-gold" /> {kicker}</p>
          <h1 className="rise rise-1 font-display mt-5 text-[40px] leading-[1.06] text-deep sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="rise rise-2 mt-5 max-w-2xl text-lg leading-relaxed text-ink/75">{sub}</p>
          <div className="rise rise-3 mt-8 h-[3px] w-32 rounded-full bg-gold" />
        </div>
        <div className="rise rise-2 img-zoom mx-auto w-full max-w-[440px] overflow-hidden rounded-t-[999px] rounded-b-[28px] shadow-2xl shadow-brown/25">
          <img src={img} alt="" className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]" />
        </div>
      </div>
      <div className="relative overflow-hidden bg-deep py-3 text-cream" aria-hidden="true">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-xl">
          {[0, 1].map(i => <span key={i} className="flex gap-8">{['Dutch Roses', 'Lotus', 'Jasmine', 'Seasonal Blooms', 'Cold-Chain Packed', 'Air Shipment'].map(t => <span key={t} className="flex items-center gap-8">{t} <Flower2 size={14} className="text-goldbg" /></span>)}</span>)}
        </div>
      </div>
    </section>
  )
}

function Flowers() {
  return (<main>
    <PageHero kicker="Our flowers" title="Export-grade blooms from Karnataka" sub="Dutch roses, lotus, jasmine and seasonal flowers — harvested fresh and packed cold for air shipment. Prices and availability on enquiry." img="/img/lotus-bud.webp" />
    <section className="relative overflow-hidden py-16 lg:py-24">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{flowers.map((f, i) => <FlowerCard key={f.name} f={f} i={i} />)}</div>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[['/img/lotus.webp','Lotus'],['/img/jasmine-close.webp','Jasmine'],['/img/red-rose.webp','Dutch roses']].map(([src,label],i) => (
            <figure key={label} className="img-reveal img-zoom group relative overflow-hidden rounded-[28px] shadow-lg" style={{ transitionDelay: `${i * 90}ms` }}>
              <img src={src} alt={label} loading="lazy" className="h-72 w-full object-cover transition duration-700 group-hover:scale-110" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/90 to-transparent px-5 pb-5 pt-14 font-display text-2xl text-cream">{label}</figcaption>
            </figure>
          ))}
        </div>
        <div className="reveal mt-12 grid items-center gap-8 rounded-[32px] bg-deep p-8 text-cream sm:p-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">Buying for a market or an event?</h2>
            <p className="mt-3 text-lg text-cream/75">Tell us the flower, quantity and destination. We will reply with current availability and export packing details.</p>
          </div>
          <a href={ENQUIRY} target="_blank" rel="noreferrer" className="btn btn-gold w-full"><MessageCircle size={19} /> WhatsApp +91 {PHONE}</a>
        </div>
      </div>
    </section>
  </main>)
}

function Process() {
  return (<main>
    <PageHero kicker="Our process" title="Cold-chain driven, harvest to airport" sub="The process that works is very cold-chain driven — every step protects freshness until your market receives the box." img="/img/greenhouse.webp" />
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {steps.map((s, i) => <StepCard key={s.title} s={s} i={i} />)}
      </div>
      <div className="reveal img-zoom relative mt-12 overflow-hidden rounded-[32px] shadow-xl">
        <img src="/img/packing.webp" alt="Deleafing and packing fresh flowers" className="h-80 w-full object-cover sm:h-[26rem]" loading="lazy" />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-deep/95 via-deep/30 to-transparent p-7 sm:p-12">
          <div>
            <p className="eyebrow !text-goldbg">Every box</p>
            <p className="font-display mt-2 max-w-2xl text-3xl text-white sm:text-5xl">Stem count and weight labelled on every export box.</p>
          </div>
        </div>
      </div>
    </section>
    <CtaBand />
  </main>)
}

function ExportPage() {
  return (<main>
    <PageHero kicker="Export" title="From Bengaluru to your market" sub="We pack for air shipment to the Gulf, Singapore, Malaysia and other international markets." img="/img/air-shipment.webp" />
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {markets.map((m, i) => (
          <div key={m} className="reveal card-lift group rounded-[28px] bg-deep p-7 text-cream" style={{ transitionDelay: `${i * 70}ms` }}>
            <Plane className="text-goldbg transition duration-500 group-hover:translate-x-2 group-hover:-translate-y-1" size={32} />
            <h2 className="font-display mt-5 text-[30px]">{m}</h2>
            <p className="mt-2 text-cream/70">Air-shipment packing from Bengaluru, Karnataka.</p>
            <span className="mt-5 block h-[3px] w-12 rounded-full bg-gold transition-all duration-500 group-hover:w-full" />
          </div>
        ))}
      </div>
      <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
        <div className="reveal-l">
          <Kicker>Start an enquiry</Kicker>
          <h2 className="font-display mt-4 text-4xl text-deep sm:text-5xl">What to send in your enquiry</h2>
          <ul className="mt-7 space-y-3.5">
            {['Flower name — Dutch roses, lotus, jasmine or seasonal', 'Quantity you need', 'Destination market / city', 'Date you need the shipment'].map(t => (
              <li key={t} className="flex items-center gap-3 rounded-2xl border hairline bg-milk px-5 py-4 text-lg font-semibold text-deep"><Flower2 className="shrink-0 text-goldbright" size={21} />{t}</li>
            ))}
          </ul>
          <a href={ENQUIRY} target="_blank" rel="noreferrer" className="btn btn-gold mt-8 w-full sm:w-auto"><MessageCircle size={19} /> Start on WhatsApp</a>
        </div>
        <div className="reveal-r img-zoom overflow-hidden rounded-t-[999px] rounded-b-[32px] shadow-2xl">
          <img src="/img/rose-handling.webp" alt="Fresh roses being bundled for export" className="h-full min-h-[26rem] w-full object-cover" loading="lazy" />
        </div>
      </div>
    </section>
  </main>)
}

function Contact() {
  const [form, setForm] = useState({ name: '', flower: 'Dutch Roses', qty: '', market: '' })
  const send = () => window.open(WA(`Hello Deccan Flora Exports, I am ${form.name || '___'}. Enquiry: ${form.flower}, Quantity: ${form.qty || '___'}, Destination market: ${form.market || '___'}`), '_blank')
  const input = 'min-h-12 w-full rounded-2xl border hairline bg-cream px-4 font-semibold text-deep outline-none transition focus:border-gold'
  return (<main>
    <PageHero kicker="Contact" title="Talk to Deccan Flora Exports" sub="Call or WhatsApp us for export enquiries. Open 9 AM – 7 PM, Saturday and Sunday available." img="/img/jasmine.webp" />
    <section className="relative overflow-hidden py-16 lg:py-24">
      <div className="relative mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div className="reveal-l min-w-0 space-y-4">
          {[
            { icon: Phone, label: 'Phone / WhatsApp', value: `+91 ${PHONE}`, href: `tel:+91${PHONE}` },
            { icon: Mail, label: 'Email', value: 'deccanfloraexports@gmail.com', href: 'mailto:deccanfloraexports@gmail.com' },
            { icon: MapPin, label: 'Address', value: '#43 Lakshmi Narayana Pura, Kundalahalli Gate, AECS Layout, Bengaluru 560037', href: 'https://maps.google.com/?q=Kundalahalli+Gate+AECS+Layout+Bengaluru+560037' },
            { icon: Instagram, label: 'Instagram', value: '@deccanfloraexports', href: 'https://www.instagram.com/deccanfloraexports' },
            { icon: Clock, label: 'Business hours', value: '9 AM – 7 PM · Saturday & Sunday available', href: '' },
          ].map(c => (
            <a key={c.label} href={c.href || undefined} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
              className="card-lift flex items-center gap-4 rounded-[24px] border hairline bg-milk p-5">
              <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl bg-deep text-goldbg"><c.icon size={23} /></span>
              <span className="min-w-0"><span className="eyebrow block !text-[11px]">{c.label}</span><span className="break-all font-bold text-deep">{c.value}</span></span>
            </a>
          ))}
        </div>
        <div className="reveal-r min-w-0 rounded-[32px] bg-deep p-6 min-[400px]:p-8 text-cream sm:p-10">
          <h2 className="font-display text-4xl">Export enquiry</h2>
          <p className="mt-2 text-cream/75">Fill this in — it opens WhatsApp with your enquiry ready to send.</p>
          <div className="mt-7 space-y-4">
            <input aria-label="Your name" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={input} />
            <select aria-label="Flower" value={form.flower} onChange={e => setForm({ ...form, flower: e.target.value })} className={input}>
              {flowers.map(f => <option key={f.name}>{f.name}</option>)}
            </select>
            <input aria-label="Quantity" placeholder="Quantity (e.g. 500 stems)" value={form.qty} onChange={e => setForm({ ...form, qty: e.target.value })} className={input} />
            <input aria-label="Destination market" placeholder="Destination market (e.g. Dubai, Singapore)" value={form.market} onChange={e => setForm({ ...form, market: e.target.value })} className={input} />
          </div>
          <button onClick={send} className="btn btn-wa mt-7 w-full"><MessageCircle size={19} /> Send on WhatsApp</button>
        </div>
      </div>
    </section>
  </main>)
}

function CtaBand() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:pb-28">
      <div className="reveal relative overflow-hidden rounded-[36px] bg-deep px-7 py-16 text-center text-cream sm:px-12 lg:py-20">
        <img src="/img/hero-roses.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" loading="lazy" />
        <div className="absolute inset-0 bg-deep/60" aria-hidden="true" />
        <div className="relative">
          <p className="eyebrow !text-goldbg">Gulf · Singapore · Malaysia · International</p>
          <h2 className="font-display mx-auto mt-4 max-w-2xl text-4xl sm:text-6xl">Need fresh flowers for <span className="text-goldbg">your market?</span></h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-cream/80">Send the flower, quantity and destination on WhatsApp. We reply during business hours, 9 AM – 7 PM.</p>
          <a href={ENQUIRY} target="_blank" rel="noreferrer" className="btn btn-gold mt-9 w-full sm:w-auto"><MessageCircle size={19} /> WhatsApp +91 {PHONE}</a>
        </div>
      </div>
    </section>
  )
}
