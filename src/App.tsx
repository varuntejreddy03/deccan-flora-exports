import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, BadgeCheck, Clock, Flower2, Instagram, Leaf, Mail, MapPin, Menu, MessageCircle, PackageCheck, Phone, Plane, Ruler, Snowflake, Sprout, X, ChevronUp, CalendarClock, ShieldCheck, Truck } from 'lucide-react'

const PHONE = '8971418182'
const WA = (msg: string) => `https://wa.me/91${PHONE}?text=${encodeURIComponent(msg)}`
const ENQUIRY = WA('Hello Deccan Flora Exports, I want to enquire about fresh cut flowers for export. Flower: ___, Quantity: ___, Destination market: ___')
const pages = ['Home', 'About', 'Flowers', 'Process', 'Export', 'Contact'] as const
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

const categories=[
 {name:'Dutch Roses',img:'/img/roses-close.webp',label:'Enquire now'},
 {name:'Lotus',img:'/img/lotus.webp',label:'Enquire now'},
 {name:'Jasmine',img:'/img/jasmine.webp',label:'Enquire now'},
 {name:'Seasonal Blooms',img:'/img/seasonal.webp',label:'Enquire now'},
 {name:'Export Packing',img:'/img/packing.webp',label:'See process'},
]
const supplyPlans=[
 {name:'Weekly supply enquiry',note:'For buyers who need fresh flowers every week. Share flower, quantity and destination.'},
 {name:'Monthly supply enquiry',note:'Plan regular monthly shipments from Bengaluru with cold-chain packing.'},
 {name:'Seasonal / event enquiry',note:'Seasonal blooms and event quantities, as harvest and availability allow.'},
]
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
    const onResize = () => { if (window.innerWidth >= 1024) setMenu(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false) }
    on(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', onResize); addEventListener('keydown', onKey)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', onResize); removeEventListener('keydown', onKey) }
  }, [])
  const go = (p: Page) => { setPage(p); setMenu(false); history.pushState(null, '', p === 'Home' ? '/' : '/' + p.toLowerCase()); window.scrollTo({ top: 0 }) }

  return (
    <div className="min-h-screen">
      {/* announcement strip */}
      <div className="bg-leaf text-white">
        <div className="mx-auto flex min-h-8 max-w-7xl items-center justify-between gap-3 px-4 py-1 text-[11px] font-semibold tracking-wide sm:px-6 sm:text-[12px]">
          <span className="flex min-w-0 items-center gap-2"><MapPin size={13} className="shrink-0 text-goldbg" /> <span className="truncate">Kundalahalli Gate, Bengaluru</span></span>
          <span className="hidden items-center gap-2 whitespace-nowrap lg:flex"><Clock size={13} className="text-goldbg" /> Open 9 AM – 7 PM · Sat &amp; Sun available</span>
          <a href={`tel:+91${PHONE}`} className="flex shrink-0 items-center gap-1.5 whitespace-nowrap font-bold text-goldbg"><Phone size={13} /> +91 {PHONE}</a>
        </div>
      </div>
      <header className={`sticky top-0 z-50 border-b hairline bg-white/95 backdrop-blur-md transition-shadow duration-300 ${scrollY > 8 ? 'shadow-[0_8px_30px_-18px_rgba(23,53,31,.45)]' : ''}`}>
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-8">
          <button onClick={() => go('Home')} aria-label="Deccan Flora Exports home" className="flex min-h-11 min-w-0 shrink items-center justify-self-start">
            <img src="/img/logo.png" alt="DFX — Deccan Flora Exports" className="h-7 w-auto max-w-[118px] object-contain min-[400px]:h-8 min-[400px]:max-w-[132px] lg:h-9 lg:max-w-[148px]" />
          </button>
          <nav className="hidden items-center justify-center gap-0.5 lg:flex xl:gap-1.5" aria-label="Main">
            {pages.map(p => (
              <button key={p} onClick={() => go(p)} aria-current={page === p ? 'page' : undefined} className={`nav-link flex min-h-11 items-center whitespace-nowrap px-2.5 text-[14px] font-semibold tracking-[.01em] transition-colors xl:px-3.5 xl:text-[14.5px] ${page === p ? 'active text-leaf' : 'text-[#3c463e] hover:text-leaf'}`}>{p}</button>
            ))}
          </nav>
          <div className="flex shrink-0 items-center justify-end gap-2 justify-self-end">
            <a href={ENQUIRY} target="_blank" rel="noreferrer" className="btn btn-accent nav-cta hidden whitespace-nowrap md:inline-flex"><MessageCircle size={16} /> Export Enquiry</a>
            <a href={`tel:+91${PHONE}`} aria-label="Call Deccan Flora Exports" className="icon-btn md:hidden"><Phone size={19} /></a>
            <button onClick={() => setMenu(!menu)} aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-menu" className="icon-btn icon-btn-solid lg:hidden">{menu ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        {menu && (
          <nav id="mobile-menu" className="menu-in absolute inset-x-0 top-full max-h-[calc(100dvh-56px)] sm:max-h-[calc(100dvh-64px)] overflow-y-auto border-b hairline bg-white px-4 pb-4 pt-2 shadow-xl sm:px-6 lg:hidden" aria-label="Mobile">
            <div className="mx-auto max-w-7xl">
              {pages.map(p => <button key={p} onClick={() => go(p)} aria-current={page === p ? 'page' : undefined} className={`flex min-h-12 w-full items-center justify-between rounded-xl px-4 text-left text-base font-bold transition ${page === p ? 'bg-[#eef6ee] text-leaf' : 'text-[#222] hover:bg-[#f7faf5]'}`}>{p}{page === p && <span className="h-2 w-2 rounded-full bg-leafbright" />}</button>)}
              <a href={ENQUIRY} target="_blank" rel="noreferrer" className="btn btn-accent mt-3 w-full !px-3 sm:!px-6"><MessageCircle size={18} /> WhatsApp Enquiry</a>
              <a href={`tel:+91${PHONE}`} className="btn btn-line mt-2 w-full md:hidden"><Phone size={18} /> Call +91 {PHONE}</a>
            </div>
          </nav>
        )}
        <span aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] bg-leafbright transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
      </header>

      {page === 'Home' && <Home go={go} scrollY={scrollY} />}
      {page === 'About' && <About go={go} />}
      {page === 'Flowers' && <Flowers />}
      {page === 'Process' && <Process />}
      {page === 'Export' && <ExportPage />}
      {page === 'Contact' && <Contact />}

      <footer className="bg-deep text-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="inline-block rounded-2xl bg-white px-3 py-2"><img src="/img/logo.png" alt="DFX — Deccan Flora Exports" className="h-12 w-auto" /></div>
            <p className="mt-5 max-w-sm leading-relaxed text-cream/75">Bengaluru-based exporter of fresh cut flowers from the Deccan region of Karnataka — harvested fresh, graded, pre-cooled and packed for air shipment.</p>
            <a href="https://www.instagram.com/deccanfloraexports" target="_blank" rel="noreferrer" className="btn btn-ghost-dark btn-sm mt-5"><Instagram size={17} /> @deccanfloraexports</a>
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

      {scrollY > 600 && <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="menu-in fixed bottom-4 left-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-deep text-goldbg shadow-[0_16px_32px_-12px_rgba(23,53,31,.8)] ring-2 ring-white transition hover:-translate-y-1 sm:bottom-5 sm:left-5"><ChevronUp size={24} /></button>}
      <a href={ENQUIRY} target="_blank" rel="noreferrer" aria-label="WhatsApp enquiry"
        className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#27a844] to-[#1e7a34] text-white shadow-[0_18px_36px_-12px_rgba(30,122,52,.85)] ring-2 ring-white transition hover:-translate-y-1 hover:scale-105 active:scale-95 sm:bottom-5 sm:right-5">
        <MessageCircle size={27} />
      </a>
    </div>
  )
}

function Home({ go }: { go: (p: Page) => void; scrollY: number }) {
  return (<main className="bg-white">
    {/* Banner like reference shop: full-width image banner, simple text */}
    <section>
      <div className="relative">
        <img src="/img/hero-roses.webp" alt="Fresh Dutch roses" className="h-[480px] w-full object-cover min-[480px]:h-[400px] sm:h-[420px] lg:h-[480px]" />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 mx-auto flex max-w-7xl items-center px-4 sm:px-6">
          <div className="max-w-xl text-white">
            <p className="text-sm font-bold uppercase tracking-wide text-[#ffd98a]">Deccan Flora Exports · Bengaluru</p>
            <h1 className="mt-2 text-4xl font-extrabold leading-tight sm:text-5xl">Fresh Cut Flowers for Export</h1>
            <p className="mt-3 text-base sm:text-lg">Dutch roses, lotus, jasmine and seasonal blooms — packed cold for air shipment to Gulf, Singapore and Malaysia.</p>
            <div className="mt-7 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
              <a href={ENQUIRY} target="_blank" rel="noreferrer" className="btn btn-accent btn-lg w-full min-[480px]:w-auto"><MessageCircle size={19} /> Export Enquiry <ArrowRight size={18} className="btn-arrow" /></a>
              <button onClick={()=>go('Flowers')} className="btn btn-white btn-lg w-full min-[480px]:w-auto">Shop Flowers <ArrowRight size={18} className="btn-arrow" /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Category tiles */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {categories.map(c=>(
            <button key={c.name} onClick={()=>go(c.name==='Export Packing'?'Process':'Flowers')} className="group text-center">
              <span className="block overflow-hidden rounded-lg"><img src={c.img} alt={c.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition group-hover:scale-105"/></span>
              <span className="mt-3 block text-base font-bold text-[#222]">{c.name}</span>
              <span className="shop-pill">Shop Now <ArrowRight size={15} /></span>
            </button>
          ))}
        </div>
      </div>

    </section>

    {/* Fresh flowers product grid */}
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-extrabold text-[#222] sm:text-3xl">Fresh Flowers</h2>
        <button onClick={()=>go('Flowers')} className="btn btn-line btn-sm shrink-0">View All <ArrowRight size={16} className="btn-arrow" /></button>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {flowers.map((f,i)=><FlowerCard key={f.name} f={f} i={i} />)}
      </div>
    </section>

    {/* Short about teaser — details on About page */}
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="grid items-center gap-6 rounded-lg bg-[#f7faf5] p-6 sm:p-8 lg:grid-cols-[220px_1fr_auto]">
        <img src="/img/founder-sirisha.webp" alt="Sirisha Sirisubramanyam" loading="lazy" className="mx-auto aspect-[4/5] w-44 rounded-lg object-cover object-top lg:mx-0"/>
        <div className="text-center lg:text-left">
          <p className="text-sm font-extrabold uppercase tracking-wide text-leaf">About Us</p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#222]">Led by Sirisha Sirisubramanyam</h2>
          <p className="mt-2 text-[#555]">Bengaluru exporter of Dutch roses, lotus, jasmine and seasonal blooms, packed cold for Gulf, Singapore, Malaysia and international markets.</p>
        </div>
        <button onClick={()=>go('About')} className="btn btn-primary w-full lg:w-auto">Know More <ArrowRight size={18} className="btn-arrow" /></button>
      </div>
    </section>

    {/* Trust row */}
    <section className="border-y hairline">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 text-center sm:px-6 lg:grid-cols-4">
        {[{icon:Snowflake,t:'Cold Chain',d:'Pre-cooling from harvest'},{icon:PackageCheck,t:'Export Packing',d:'Labelled boxes, stem count & weight'},{icon:Truck,t:'Air Shipment',d:'Gulf · Singapore · Malaysia'},{icon:ShieldCheck,t:'Direct Exporter',d:'WhatsApp 9 AM – 7 PM'}].map(x=>(
          <div key={x.t}><x.icon size={34} className="mx-auto text-leaf"/><p className="mt-2 font-extrabold text-[#222]">{x.t}</p><p className="mt-1 text-sm text-[#666]">{x.d}</p></div>
        ))}
      </div>
    </section>

    <CtaBand />
  </main>)
}

function About({ go }: { go: (p: Page) => void }) {
  return (<main className="bg-white">
    <PageHero kicker="About us" title="Deccan Flora Exports" sub="Bengaluru-based exporter of fresh cut flowers from the Deccan region of Karnataka — harvested fresh, graded, pre-cooled and packed for air shipment." img="/img/greenhouse.webp" />
    <Founder />
    <section className="bg-[#f7f7f7] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-2xl font-extrabold text-[#222] sm:text-3xl">Why Deccan Flora Exports</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {why.map(w=>(<div key={w.title} className="rounded-lg bg-white p-5"><w.icon size={28} className="text-leaf"/><h3 className="mt-3 font-extrabold text-[#222]">{w.title}</h3><p className="mt-1 text-[15px] text-[#555]">{w.text}</p></div>))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">{markets.map(m=><span key={m} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#333]">✈ {m}</span>)}</div>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h2 className="text-2xl font-extrabold text-[#222] sm:text-3xl">Regular Supply Enquiry</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {supplyPlans.map(p=>(<article key={p.name} className="rounded-lg border hairline bg-white p-5"><p className="text-xs font-bold uppercase tracking-wide text-[#777]">Export Supply</p><h3 className="mt-1 text-lg font-extrabold text-[#222]">{p.name}</h3><p className="mt-2 text-[15px] text-[#555]">{p.note}</p><p className="mt-3 font-extrabold text-leaf">Price on enquiry</p><a href={WA(`Hello Deccan Flora Exports, I want a ${p.name.toLowerCase()}. Flower: ___, Quantity: ___, Destination market: ___`)} target="_blank" rel="noreferrer" className="btn btn-accent mt-4 w-full !px-4 sm:!px-6"><MessageCircle size={18} /> Enquire Now <ArrowRight size={17} className="btn-arrow" /></a></article>))}
      </div>
      <h2 className="mt-12 text-2xl font-extrabold text-[#222] sm:text-3xl">Flower Gallery</h2>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {gallery.map(([src,label])=>(<figure key={src} className="overflow-hidden rounded-lg"><img src={src} alt={label} loading="lazy" className="aspect-square w-full object-cover"/><figcaption className="py-2 text-center text-sm font-bold text-[#333]">{label}</figcaption></figure>))}
      </div>
    </section>
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h2 className="text-2xl font-extrabold text-[#222] sm:text-3xl">Buyer Questions</h2>
      <div className="mt-5 divide-y divide-[#e5e5e5] border-y hairline">
        {faqs.map(f=>(<details key={f.q} className="py-4"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#222]">{f.q}<span className="text-leaf">+</span></summary><p className="mt-2 text-[#555]">{f.a}</p></details>))}
      </div>
      <button onClick={()=>go('Contact')} className="btn btn-primary btn-lg mt-8 w-full sm:w-auto">Contact Us <ArrowRight size={18} className="btn-arrow" /></button>
    </section>
    <CtaBand />
  </main>)
}

function Founder() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6" aria-labelledby="founder-heading">
      <div className="grid items-center gap-8 overflow-hidden rounded-lg border hairline bg-[#f7faf5] p-5 sm:p-8 lg:grid-cols-[380px_1fr] lg:gap-12 lg:p-10">
        <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-lg lg:mx-0">
          <img src="/img/founder-sirisha.webp" alt="Sirisha Sirisubramanyam, Founder of Deccan Flora Exports" loading="lazy" className="aspect-[4/5] w-full object-cover object-top" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-extrabold uppercase tracking-wide text-leaf">Meet the Founder</p>
          <h2 id="founder-heading" className="mt-2 text-3xl font-extrabold text-[#222] sm:text-4xl">Sirisha Sirisubramanyam</h2>
          <p className="mt-1 font-bold text-[#555]">Founder, Deccan Flora Exports</p>
          <p className="mt-5 max-w-3xl text-[16px] leading-relaxed text-[#444] sm:text-lg">
            A visionary leader driven by a deep passion for the floral industry, Sirisha combines extensive experience in international exports and strategic marketing with an unwavering dedication to quality. Her specialized expertise in end-to-end cold chain logistics ensures peak product freshness from farm to destination. By fostering transparent, long-term partnerships with global buyers, she consistently drives sustainable scaling and market expansion.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {['International exports', 'Cold-chain logistics', 'Global buyer partnerships'].map(t => (
              <span key={t} className="rounded-full border border-[#b9d2ba] bg-white px-4 py-2 text-sm font-bold text-[#145c26]">{t}</span>
            ))}
          </div>
          <a href={ENQUIRY} target="_blank" rel="noreferrer" className="btn btn-accent mt-7 w-full sm:w-auto"><MessageCircle size={18} /> Talk to Us on WhatsApp <ArrowRight size={17} className="btn-arrow" /></a>
        </div>
      </div>
    </section>
  )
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
      <p className="relative mt-2 leading-relaxed text-ink">{s.text}</p>
      <span className="relative mt-5 block h-[3px] w-14 rounded-full bg-gold transition-all duration-500 group-hover:w-full" />
    </div>
  )
}

function FlowerCard({ f }: { f: typeof flowers[number]; i: number; dark?: boolean }) {
  return (
    <article className="overflow-hidden rounded-lg border hairline bg-white">
      <div className="relative"><img src={f.img} alt={f.name} loading="lazy" className="aspect-square w-full object-cover" /></div>
      <div className="p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-[#888]">{f.tag}</p>
        <h3 className="mt-1 text-base font-extrabold leading-snug text-[#222] sm:text-lg">{f.name}</h3>
        <p className="mt-1 hidden text-sm text-[#666] sm:block">{f.note}</p>
        <p className="mt-2 font-extrabold text-leaf">Price on enquiry</p>
        <a href={WA(`Hello Deccan Flora Exports, I want to enquire about ${f.name} for export. Quantity: ___, Destination market: ___`)} target="_blank" rel="noreferrer" className="btn btn-accent mt-3 w-full !px-2 !text-[14px] sm:!px-6 sm:!text-[15.5px]"><MessageCircle size={18} className="hidden sm:block" /> Enquire Now <ArrowRight size={17} className="btn-arrow hidden sm:block" /></a>
      </div>
    </article>
  )
}

function PageHero({ kicker, title, sub, img }: { kicker: string; title: string; sub: string; img: string }) {
  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pb-20 lg:pt-12">
        <div>
          <p className="rise eyebrow flex items-center gap-3"><span className="h-px w-10 bg-gold" /> {kicker}</p>
          <h1 className="rise rise-1 font-display mt-5 text-[40px] leading-[1.06] text-deep sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="rise rise-2 mt-5 max-w-2xl text-lg leading-relaxed text-ink">{sub}</p>
          <div className="rise rise-3 mt-8 h-[3px] w-32 rounded-full bg-gold" />
        </div>
        <div className="rise rise-2 img-zoom mx-auto w-full max-w-[440px] overflow-hidden rounded-lg">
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
    <section className="relative overflow-hidden py-20 lg:py-32">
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
          <a href={ENQUIRY} target="_blank" rel="noreferrer" className="btn btn-accent w-full"><MessageCircle size={19} /> WhatsApp +91 {PHONE}</a>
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
          <a href={ENQUIRY} target="_blank" rel="noreferrer" className="btn btn-accent mt-8 w-full sm:w-auto"><MessageCircle size={19} /> Start on WhatsApp</a>
        </div>
        <div className="reveal-r img-zoom overflow-hidden rounded-lg">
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
    <Founder />
    <section className="relative overflow-hidden py-20 lg:py-32">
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
          <button onClick={send} className="btn btn-accent mt-7 w-full"><MessageCircle size={19} /> Send on WhatsApp</button>
        </div>
      </div>
    </section>
  </main>)
}

function CtaBand() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:pb-28">
      <div className="reveal relative overflow-hidden rounded-lg bg-deep px-7 py-12 text-center text-cream sm:px-12 lg:py-20">
        <img src="/img/hero-roses.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" loading="lazy" />
        <div className="absolute inset-0 bg-deep/60" aria-hidden="true" />
        <div className="relative">
          <p className="eyebrow !text-goldbg">Gulf · Singapore · Malaysia · International</p>
          <h2 className="font-display mx-auto mt-4 max-w-2xl text-4xl sm:text-6xl">Need fresh flowers for <span className="text-goldbg">your market?</span></h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-cream/80">Send the flower, quantity and destination on WhatsApp. We reply during business hours, 9 AM – 7 PM.</p>
          <a href={ENQUIRY} target="_blank" rel="noreferrer" className="btn btn-accent mt-9 w-full sm:w-auto"><MessageCircle size={19} /> WhatsApp +91 {PHONE}</a>
        </div>
      </div>
    </section>
  )
}
