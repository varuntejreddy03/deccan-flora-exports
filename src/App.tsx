import { useEffect, useState } from 'react'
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
            <a href={`tel:+91${PHONE}`} className="flex items-center gap-2 font-medium"><Phone size={14} className="text-amber" /> +91 {PHONE}</a>
          </div>
        </div>
        <div className="border-b border-forest/10 bg-cream/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <button onClick={() => go('Home')} aria-label="Deccan Flora Exports home" className="shrink-0 px-1 py-1">
              <img src="/img/logo.png" alt="DFX — Deccan Flora Exports" className="h-9 w-auto sm:h-11" />
            </button>
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
              {pages.map(p => (
                <button key={p} onClick={() => go(p)} className={`min-h-11 px-4 text-[13px] font-medium uppercase tracking-[0.18em] transition ${page === p ? 'text-forest underline decoration-amber decoration-2 underline-offset-8' : 'text-ink/60 hover:text-forest'}`}>{p}</button>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a href={ENQUIRY} target="_blank" rel="noreferrer" className="hidden min-h-11 items-center gap-2 rounded-full bg-forest px-6 text-sm font-medium uppercase tracking-[0.14em] text-cream transition hover:bg-leaf sm:flex"><MessageCircle size={18} /> Export enquiry</a>
              <button onClick={() => setMenu(!menu)} aria-label="Menu" className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-cream lg:hidden">{menu ? <X /> : <Menu />}</button>
            </div>
          </div>
          {menu && (
            <nav className="mx-4 mb-3 rounded-2xl bg-forest p-2 lg:hidden" aria-label="Mobile">
              {pages.map(p => <button key={p} onClick={() => go(p)} className={`block min-h-12 w-full rounded-xl px-4 text-left font-medium ${page === p ? 'bg-cream text-forest' : 'text-cream'}`}>{p}</button>)}
              <a href={ENQUIRY} target="_blank" rel="noreferrer" className="mt-1 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-cream font-medium text-forest"><MessageCircle size={18} /> WhatsApp enquiry</a>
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
            <a href="https://www.instagram.com/deccanfloraexports" target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-cream/30 px-4 font-medium hover:bg-white/10"><Instagram size={17} /> @deccanfloraexports</a>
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

function Home({ go, scrollY }: { go: (p: Page) => void; scrollY: number }) {
  return (<main>
    {/* Hero — editorial split, photograph owns the colour */}
    <section className="bg-cream pt-[118px] sm:pt-[126px]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-20 lg:pt-6">
        <div>
          <p className="rise flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.32em] text-brand"><span className="h-px w-10 bg-amber" /> Bengaluru · Karnataka · India</p>
          <h1 className="rise rise-1 font-display mt-6 text-[52px] font-medium leading-[1.02] text-forest sm:text-7xl lg:text-[88px]">
            Fresh cut flowers,<br /><span className="italic text-rose">flown from the Deccan.</span>
          </h1>
          <p className="rise rise-2 mt-7 max-w-xl text-lg leading-relaxed text-ink/70">
            Export-grade Dutch roses, lotus, jasmine and seasonal blooms — harvested fresh, graded, pre-cooled and packed for air shipment to the Gulf, Singapore, Malaysia and beyond.
          </p>
          <div className="rise rise-3 mt-9 flex flex-wrap gap-3">
            <a href={ENQUIRY} target="_blank" rel="noreferrer" className="flex min-h-12 items-center gap-2 rounded-full bg-forest px-8 text-sm font-medium uppercase tracking-[0.14em] text-cream transition hover:bg-leaf">Send export enquiry <ArrowRight size={17} /></a>
            <button onClick={() => go('Flowers')} className="flex min-h-12 items-center gap-2 rounded-full border border-forest/30 px-8 text-sm font-medium uppercase tracking-[0.14em] text-forest transition hover:border-forest">See our flowers</button>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-forest/15 pt-5">
            {markets.map(m => <span key={m} className="text-[12px] font-medium uppercase tracking-[0.22em] text-ink/55">{m}</span>)}
          </div>
        </div>
        <div className="rise rise-2 relative mx-auto w-full max-w-[520px]">
          <div className="overflow-hidden rounded-t-[999px] rounded-b-[6px]">
            <img src="/img/pink-roses.webp" alt="Fresh pink Dutch roses" className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -left-4 hidden w-44 overflow-hidden rounded-[6px] border-[6px] border-cream shadow-xl sm:block lg:-left-12">
            <img src="/img/roses-close.webp" alt="Red rose with water droplets" className="aspect-[4/5] w-full object-cover" />
          </div>
          <p className="font-display mt-6 text-center text-xl italic text-ink/55 sm:pl-40">Dutch roses · Lotus · Jasmine · Seasonal blooms</p>
        </div>
      </div>
    </section>

    {/* Marquee */}
    <div className="overflow-hidden border-y border-forest/12 bg-cream py-4 text-forest" aria-hidden="true">
      <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-2xl italic">
        {[0, 1].map(i => <span key={i} className="flex gap-8">{['Dutch Roses', 'Lotus', 'Jasmine', 'Seasonal Blooms', 'Cold-Chain Packed', 'Air Shipment'].map(t => <span key={t} className="flex items-center gap-8">{t} <Flower2 size={15} className="text-amber" /></span>)}</span>)}
      </div>
    </div>

    {/* Intro */}
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
      <div className="reveal">
        <p className="text-[12px] font-medium uppercase tracking-[0.32em] text-brand">Who we are</p>
        <h2 className="font-display mt-4 text-4xl font-medium leading-tight text-forest sm:text-5xl">A cold chain that starts<br />in the greenhouse.</h2>
        <p className="mt-6 text-lg leading-relaxed text-ink/75">
          Deccan Flora Exports is a Bengaluru-based exporter of fresh cut flowers from the Deccan region of Karnataka. We supply export-grade Dutch roses, lotus, jasmine and seasonal blooms to international markets.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-ink/75">
          Our process is cold-chain driven: harvest in the greenhouse, pre-cooling in water, sorting by stem length, deleafing, bundling in sleeves, then export packing in corrugated boxes with stem count and weight labelled.
        </p>
        <button onClick={() => go('Process')} className="mt-8 flex min-h-12 items-center gap-2 rounded-full bg-forest px-7 font-bold text-cream transition hover:bg-leaf">How we pack <ArrowRight size={18} /></button>
      </div>
      <div className="reveal grid grid-cols-2 gap-4">
        <img src="/img/pink-roses.webp" alt="Pink roses" className="h-72 w-full rounded-t-[999px] rounded-b-[6px] object-cover sm:h-96" loading="lazy" />
        <img src="/img/bouquet.webp" alt="Fresh rose bouquet" className="mt-10 h-72 w-full rounded-[6px] object-cover sm:h-96" loading="lazy" />
      </div>
    </section>

    {/* Flowers preview */}
    <section className="bg-sand/60 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-[12px] font-medium uppercase tracking-[0.32em] text-brand">Our flowers</p>
          <h2 className="font-display mt-3 text-4xl font-medium text-forest sm:text-5xl">What we export</h2></div>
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
        <p className="reveal text-[12px] font-medium uppercase tracking-[0.32em] text-amber">Harvest to airport</p>
        <h2 className="reveal font-display mt-3 max-w-2xl text-4xl font-medium sm:text-5xl">Six steps, one unbroken cold chain.</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="reveal rounded-[6px] border border-cream/15 bg-white/[0.04] p-6" style={{ transitionDelay: `${i * 60}ms` }}>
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

function FlowerCard({ f, i }: { f: typeof flowers[number]; i: number }) {
  return (
    <article className="reveal group overflow-hidden rounded-[6px] border border-forest/10 bg-white" style={{ transitionDelay: `${i * 60}ms` }}>
      {f.img
        ? <div className="h-64 overflow-hidden"><img src={f.img} alt={f.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
        : <div className="flex h-60 flex-col items-center justify-center gap-3 bg-forest text-cream"><Flower2 size={54} className="text-amber" /><span className="font-display text-2xl italic">{f.name}</span></div>}
      <div className="p-6">
        <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-amber">{f.tag}</span>
        <h3 className="font-display mt-3 text-[28px] font-medium text-forest">{f.name}</h3>
        <p className="mt-2 leading-relaxed text-ink/70">{f.note}</p>
        <a href={WA(`Hello Deccan Flora Exports, I want to enquire about ${f.name} for export. Quantity: ___, Destination market: ___`)} target="_blank" rel="noreferrer"
          className="mt-5 flex min-h-11 items-center gap-2 font-bold text-leaf hover:text-brand">Enquire on WhatsApp <ArrowRight size={17} /></a>
      </div>
    </article>
  )
}

function PageHero({ kicker, title, sub, img }: { kicker: string; title: string; sub: string; img: string }) {
  return (
    <section className="bg-cream pt-[118px] sm:pt-[126px]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:pb-16">
        <div>
          <p className="rise flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.32em] text-brand"><span className="h-px w-10 bg-amber" /> {kicker}</p>
          <h1 className="rise rise-1 font-display mt-5 max-w-3xl text-5xl font-medium leading-[1.03] text-forest sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="rise rise-2 mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">{sub}</p>
        </div>
        <div className="rise rise-2 hidden overflow-hidden rounded-t-[999px] rounded-b-[6px] lg:block">
          <img src={img} alt="" className="aspect-[4/3] w-full object-cover" />
        </div>
      </div>
    </section>
  )
}

function Flowers() {
  return (<main>
    <PageHero kicker="Our flowers" title="Export-grade blooms from Karnataka" sub="Dutch roses, lotus, jasmine and seasonal flowers — harvested fresh and packed cold for air shipment. Prices and availability on enquiry." img="/img/seasonal-2.webp" />
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{flowers.map((f, i) => <FlowerCard key={f.name} f={f} i={i} />)}</div>
      <div className="reveal mt-12 grid items-center gap-8 rounded-[6px] bg-sand/70 p-7 sm:p-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="font-display text-3xl font-medium text-forest sm:text-4xl">Buying for a market or an event?</h2>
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
          <div key={s.title} className="reveal rounded-[6px] border border-forest/10 bg-white p-7" style={{ transitionDelay: `${i * 60}ms` }}>
            <div className="flex items-center justify-between"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sand"><s.icon className="text-leaf" size={27} /></span><span className="font-display text-4xl text-forest/15">0{i + 1}</span></div>
            <h2 className="font-display mt-5 text-[28px] font-medium text-forest">{s.title}</h2>
            <p className="mt-2 leading-relaxed text-ink/70">{s.text}</p>
          </div>
        ))}
      </div>
      <div className="reveal relative mt-12 overflow-hidden rounded-[6px]">
        <img src="/img/hero-roses.webp" alt="Fresh red roses" className="h-80 w-full object-cover sm:h-96" loading="lazy" />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#071f13]/90 to-transparent p-7 sm:p-10">
          <p className="font-display max-w-2xl text-3xl font-medium text-white sm:text-4xl">Stem count and weight labelled on every export box.</p>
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
          <div key={m} className="reveal rounded-[6px] bg-forest p-7 text-cream" style={{ transitionDelay: `${i * 60}ms` }}>
            <Plane className="text-amber" size={30} />
            <h2 className="font-display mt-5 text-[28px] font-medium">{m}</h2>
            <p className="mt-2 text-cream/75">Air-shipment packing from Bengaluru, Karnataka.</p>
          </div>
        ))}
      </div>
      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <div className="reveal">
          <h2 className="font-display text-4xl font-medium text-forest">What to send in your enquiry</h2>
          <ul className="mt-6 space-y-4 text-lg text-ink/75">
            {['Flower name — Dutch roses, lotus, jasmine or seasonal', 'Quantity you need', 'Destination market / city', 'Date you need the shipment'].map(t => (
              <li key={t} className="flex gap-3"><Flower2 className="mt-1 shrink-0 text-brand" size={20} />{t}</li>
            ))}
          </ul>
          <a href={ENQUIRY} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-amber px-7 font-bold text-forest hover:brightness-105"><MessageCircle size={19} /> Start on WhatsApp</a>
        </div>
        <img src="/img/bouquet.webp" alt="Fresh roses packed for export" className="reveal h-full min-h-80 w-full rounded-[6px] object-cover" loading="lazy" />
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
            className="flex items-center gap-4 rounded-[6px] border border-forest/10 bg-white p-5 transition hover:border-forest/30">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sand"><c.icon className="text-leaf" size={22} /></span>
            <span className="min-w-0"><span className="block text-sm font-bold uppercase tracking-wider text-ink/50">{c.label}</span><span className="break-words font-medium text-forest">{c.value}</span></span>
          </a>
        ))}
      </div>
      <div className="reveal rounded-[6px] bg-forest p-7 text-cream sm:p-9">
        <h2 className="font-display text-3xl font-medium">Export enquiry</h2>
        <p className="mt-2 text-cream/75">Fill this in — it opens WhatsApp with your enquiry ready to send.</p>
        <div className="mt-6 space-y-4 text-ink">
          <input aria-label="Your name" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={input} />
          <select aria-label="Flower" value={form.flower} onChange={e => setForm({ ...form, flower: e.target.value })} className={input}>
            {flowers.map(f => <option key={f.name}>{f.name}</option>)}
          </select>
          <input aria-label="Quantity" placeholder="Quantity (e.g. 500 stems)" value={form.qty} onChange={e => setForm({ ...form, qty: e.target.value })} className={input} />
          <input aria-label="Destination market" placeholder="Destination market (e.g. Dubai, Singapore)" value={form.market} onChange={e => setForm({ ...form, market: e.target.value })} className={input} />
        </div>
        <button onClick={send} className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-cream font-medium text-forest hover:bg-sand"><MessageCircle size={19} /> Send on WhatsApp</button>
      </div>
    </section>
  </main>)
}

function CtaBand() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="reveal relative overflow-hidden rounded-[6px] bg-forest px-7 py-14 text-center text-cream sm:px-12">
        <img src="/img/hero-roses.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" loading="lazy" />
        <div className="relative">
          <h2 className="font-display mx-auto max-w-2xl text-4xl font-medium sm:text-5xl">Need fresh flowers for your market?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-cream/85">Send the flower, quantity and destination on WhatsApp. We reply during business hours, 9 AM – 7 PM.</p>
          <a href={ENQUIRY} target="_blank" rel="noreferrer" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-cream px-8 font-medium text-forest hover:bg-sand"><MessageCircle size={19} /> WhatsApp +91 {PHONE}</a>
        </div>
      </div>
    </section>
  )
}
