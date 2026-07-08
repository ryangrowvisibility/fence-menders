import Link from "next/link";

const PHONE = "(661) 472-4511";
const PHONE_TEL = "6614724511";

const services = [
  {
    code: "S-01",
    title: "Fence Repair",
    body: "One rotted post, one blown-over section, one gate hanging off the hinges — Rick fixes what's broken without selling you a full replacement. Same redwood, matching pickets, screwed back down properly.",
    tags: ["Post replacement", "Storm damage", "Gate rebuild"],
  },
  {
    code: "S-02",
    title: "New Fence Installation",
    body: "Redwood pickets, metal posts, concrete footings. Property-line surveyed, gates hung, hardware matched. Bakersfield backyards get a decade-plus out of a Fence Menders build.",
    tags: ["Redwood", "6' privacy", "Property-line"],
  },
  {
    code: "S-03",
    title: "Gates & Hardware",
    body: "Walk-throughs, drive-throughs, double-swing, latching hardware that doesn't rattle. Sag-proofed with a cross-brace and heavy-gauge hinges — no more dragging in year two.",
    tags: ["Walk gates", "Drive gates", "Latches"],
  },
  {
    code: "S-04",
    title: "Fence Replacement",
    body: "The old fence comes down and gets hauled to the dump. New metal posts go in fresh concrete, new redwood pickets, fresh gates. Two-day job on a standard 60-foot run.",
    tags: ["Full tear-out", "Metal posts", "Redwood pickets"],
  },
];

const testimonials = [
  {
    q: "Rick is reliable, punctual, and takes pride in the work. Beautiful fence replacement using high-quality metal posts and redwood pickets. He does what he says he'll do and he shows up when he says he'll show up.",
    who: "Homeowner",
    ctx: "Bakersfield · full redwood replacement",
  },
  {
    q: "Workers showed up on time, finished on time, and the cost came in thirty dollars less than the bid. Not thirty over. Thirty under. I've never seen that in twenty years of hiring contractors.",
    who: "Homeowner",
    ctx: "West Bakersfield · side-yard replacement",
  },
  {
    q: "One post rotted after a wet winter and I called Rick expecting to be sold a whole new fence. He drove out, dug the post, poured fresh concrete, matched the picket. Two hundred dollars. Done.",
    who: "Homeowner",
    ctx: "Southwest Bakersfield · post repair",
  },
  {
    q: "Gate on our shared driveway had been dragging for years. Rick rebuilt it with a proper cross-brace and heavier hinges. It swings like a car door now. Really.",
    who: "Homeowner",
    ctx: "Rosedale · drive-through gate rebuild",
  },
];

const process = [
  { n: "01", t: "Call Rick", body: "You dial the number. Rick answers, or calls back before the day is out. Tell him what's broken or what you want built." },
  { n: "02", t: "Walk-around", body: "Rick drives out. Walks the line. Looks at posts, soil, drainage, and where the neighbor's fence starts. About twenty minutes." },
  { n: "03", t: "Written bid", body: "One page. Materials, labor, timeline, total. Redwood grade specified. Post count specified. No fine print because there isn't any." },
  { n: "04", t: "Schedule", body: "Usually two to three weeks out for a full install. Repairs are faster — sometimes same-week if the calendar cooperates." },
  { n: "05", t: "Crew arrives on time", body: "Truck rolls up when Rick said it would. Old fence out. Concrete for the metal posts sets. Pickets go up screwed — not nailed." },
  { n: "06", t: "Walkthrough", body: "Rick walks the finished run with you. Gate swing checked, latch checked, cleanup checked. Site is clean when the truck leaves." },
];

const faqs = [
  {
    q: "Why metal posts instead of wood?",
    a: "Wood posts rot at the concrete line. Bakersfield gets one wet winter every three years and that's all it takes to lose the ground-line four inches of a 4x4. Metal posts don't rot. The redwood pickets carry the look; the metal posts carry the fence.",
  },
  {
    q: "Why screwed instead of nailed?",
    a: "Nails pop. Every summer at 108°, wood expands and contracts, and nailed pickets start to walk out of the rail. A #10 exterior deck screw doesn't. Twice the labor, ten times the lifespan.",
  },
  {
    q: "How long does a full install take?",
    a: "Standard 60-foot backyard run — two working days. Tear-out and post-set on day one, concrete cures overnight, pickets and gates on day two. Longer runs and privacy fences with laser-level top lines take three to four days.",
  },
  {
    q: "Do you pull permits for the property line?",
    a: "Bakersfield residential fence permits under 6 feet aren't required, but we always confirm the property line with a stake or the survey before we set posts. If there's a dispute, we walk away and reschedule until the neighbors sign off.",
  },
  {
    q: "What areas do you serve?",
    a: "Bakersfield core, Rosedale, Oildale, Southwest, East Bakersfield, and out to the county line. Anywhere a Kern County fence permit is valid, Rick's truck goes.",
  },
  {
    q: "How much does a new fence cost?",
    a: "Redwood-and-metal-post backyard fences run roughly $40–$55 a linear foot depending on picket grade and gate count. Repairs bill per post or per section — usually $150–$400 for a single-post or single-section fix.",
  },
];

const stats = [
  { n: "1989", label: "Year Rick started" },
  { n: "37", label: "Bakersfield summers" },
  { n: "5.0", label: "Average rating" },
  { n: "34", label: "Reviews on Yelp" },
];

const tickerItems = [
  "Redwood pickets",
  "Metal posts",
  "Screwed — not nailed",
  "Concrete footings",
  "On-time crews",
  "Bakersfield since 1989",
  "Rick answers the phone",
  "Repairs · Replacements · Gates",
];

export default function Home() {
  return (
    <div className="min-h-[100dvh] bg-paper text-ink">
      {/* Nav */}
      <header className="fixed top-0 inset-x-0 z-40 pt-5 px-4 pointer-events-none">
        <nav
          aria-label="Primary"
          className="pointer-events-auto mx-auto flex w-max items-center gap-1 rounded-full border border-ink/10 bg-paper/85 px-1.5 py-1.5 backdrop-blur-xl"
        >
          <Link href="#top" className="flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-medium tracking-tight text-ink">
            <span className="inline-block h-1.5 w-3 bg-signal" aria-hidden />
            Fence Menders
          </Link>
          <div className="hidden md:flex items-center gap-0.5">
            {[
              ["Work", "#work"],
              ["Method", "#method"],
              ["Reviews", "#reviews"],
              ["FAQ", "#faq"],
            ].map(([l, h]) => (
              <Link
                key={h}
                href={h}
                className="rounded-full px-3 py-1.5 text-[13px] mono tracking-wide text-ink/70 hover:text-ink hover:bg-ink/5 transition-colors duration-300"
              >
                {l}
              </Link>
            ))}
          </div>
          <a
            href={`tel:${PHONE_TEL}`}
            className="group ml-1 inline-flex items-center gap-1.5 rounded-full bg-ink pl-4 pr-1.5 py-1.5 text-[13px] font-medium text-paper hover:bg-signal transition-colors duration-300"
          >
            {PHONE}
            <span className="ml-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-paper/20 transition-transform duration-300 group-hover:translate-x-[2px]">
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden>
                <path d="M2 10L10 2 M3.5 2 H10 V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
          </a>
        </nav>
      </header>

      <main id="top">
        {/* HERO — Editorial Split, blueprint grid backdrop */}
        <section className="relative overflow-hidden pt-32 md:pt-44 pb-16 md:pb-24">
          <div className="absolute inset-0 blueprint-grid opacity-[0.35] pointer-events-none" aria-hidden />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-paper to-transparent pointer-events-none" aria-hidden />
          <div className="relative mx-auto max-w-[1320px] px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-8">
              <p className="reveal eyebrow flex items-center gap-3">
                <span className="inline-block h-1 w-8 bg-signal" aria-hidden />
                File No. FM-1989 · Kern County
              </p>
              <h1 className="reveal-2 slab mt-8 text-[13vw] md:text-[8.4vw] lg:text-[7.5rem] xl:text-[9.2rem] leading-[0.92] tracking-[-0.02em] font-bold text-ink">
                Bakersfield<br />
                fence work,<br />
                <span className="text-signal">done the</span><br />
                <span className="text-signal">hard way.</span>
              </h1>
              <p className="reveal-3 mt-10 max-w-[54ch] text-[17px] leading-[1.6] text-shadow-ink">
                Rick has been doing this since 1989 — redwood pickets, metal posts, screwed
                (never nailed), and honest bids that come in at what he said they'd come in at.
                One-man shop, 37 Bakersfield summers, five-star average.
              </p>
              <div className="reveal-3 mt-10 flex flex-wrap gap-3">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink pl-6 pr-2 py-3 text-[15px] font-semibold text-paper hover:bg-signal transition-colors duration-300 active:scale-[0.98]"
                >
                  Call Rick · {PHONE}
                  <span className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-paper/15 transition-transform duration-300 group-hover:translate-x-[3px]">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                      <path d="M2.5 11.5 L11.5 2.5 M4 2.5 H11.5 V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </span>
                </a>
                <Link
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-5 py-3 text-[15px] font-semibold text-ink hover:bg-ink hover:text-paper transition-colors duration-300"
                >
                  See the work
                </Link>
              </div>
            </div>

            {/* Right column — spec sheet */}
            <aside className="lg:col-span-4 lg:pt-8">
              <div className="rounded-3xl border-2 border-ink bg-paper p-6 shadow-[6px_6px_0_var(--ink)]">
                <div className="flex items-center justify-between border-b-2 border-ink pb-4">
                  <p className="mono text-[11px] tracking-[0.24em] uppercase">Spec sheet</p>
                  <p className="mono text-[11px] tracking-[0.16em] uppercase text-signal">FM-1989</p>
                </div>
                <dl className="mt-5 space-y-4 mono text-[13px] leading-tight">
                  <SpecRow k="Owner" v="Rick" />
                  <SpecRow k="Trade" v="Fence Contractor" />
                  <SpecRow k="Est." v="1989 · Bakersfield CA" />
                  <SpecRow k="Materials" v="Redwood + metal posts" />
                  <SpecRow k="Fastening" v="#10 exterior screws" />
                  <SpecRow k="Reviews" v="5.0 · 34 (Yelp)" />
                  <SpecRow k="Also" v="Angi · 5.0" />
                  <SpecRow k="Service area" v="Bakersfield + Kern" />
                </dl>
                <div className="mt-6 hazard-stripes h-3 rounded-sm" aria-hidden />
              </div>
            </aside>
          </div>
        </section>

        {/* TICKER — image marquee substitute, text-only */}
        <section aria-hidden className="bg-ink text-paper py-5 overflow-hidden border-y-2 border-ink">
          <div className="ticker-track flex whitespace-nowrap gap-10">
            {[...tickerItems, ...tickerItems, ...tickerItems].map((t, i) => (
              <span key={i} className="mono text-[12px] tracking-[0.22em] uppercase flex items-center gap-10">
                <span className="inline-block h-1 w-1 rounded-full bg-signal" />
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* STATS */}
        <section className="py-20 md:py-24 px-6 md:px-10 lg:px-14">
          <div className="mx-auto max-w-[1320px] grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {stats.map((s) => (
              <div key={s.label} className="relative pl-5">
                <span className="absolute left-0 top-1 bottom-1 w-1 bg-signal" aria-hidden />
                <p className="slab font-bold text-[4.5rem] leading-none text-ink">{s.n}</p>
                <p className="mono mt-3 text-[11px] tracking-[0.2em] uppercase text-shadow-ink">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* WORK — service detail cards */}
        <section id="work" className="py-24 md:py-32 px-6 md:px-10 lg:px-14 bg-plate">
          <div className="mx-auto max-w-[1320px]">
            <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
              <div>
                <p className="eyebrow flex items-center gap-3">
                  <span className="inline-block h-1 w-8 bg-signal" aria-hidden />
                  Scope
                </p>
                <h2 className="slab font-bold mt-5 text-[3rem] md:text-[4.2rem] leading-[0.95] tracking-tight text-ink max-w-[16ch]">
                  Four things Fence Menders builds.
                </h2>
              </div>
              <p className="mono text-[12px] tracking-[0.16em] uppercase text-shadow-ink max-w-[26ch]">
                No pool fencing. No chain-link. No wrought iron. Wood, redwood, metal-post, gates.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((s) => (
                <article key={s.code} className="rounded-2xl border-2 border-ink bg-paper p-8 shadow-[4px_4px_0_var(--ink)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0_var(--signal)]">
                  <div className="flex items-baseline justify-between">
                    <p className="mono text-[11px] tracking-[0.2em] uppercase text-signal">{s.code}</p>
                    <div className="h-0.5 w-16 bg-ink" aria-hidden />
                  </div>
                  <h3 className="slab font-bold mt-4 text-[1.9rem] leading-tight text-ink">{s.title}</h3>
                  <p className="mt-4 text-[15.5px] leading-[1.65] text-shadow-ink">{s.body}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li key={t} className="mono text-[10.5px] tracking-[0.16em] uppercase border border-ink/25 rounded-sm px-2.5 py-1 text-ink">
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HERO PULL-QUOTE band */}
        <section className="relative bg-ink text-paper py-32 md:py-44 px-6 md:px-10 lg:px-14 overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-2 hazard-stripes" aria-hidden />
          <div className="mx-auto max-w-[1150px]">
            <p className="eyebrow" style={{ color: "oklch(72% 0.16 44)" }}>Review · Yelp verified</p>
            <blockquote className="slab mt-10 text-[2.6rem] md:text-[4.4rem] leading-[1.02] tracking-tight font-medium">
              &ldquo;Workers showed up on time, finished on time,{" "}
              <span className="text-signal">and the cost came in thirty dollars less than the bid.</span>{" "}
              Not over. Under. In twenty years of hiring contractors I&apos;ve never seen that.&rdquo;
            </blockquote>
            <p className="mt-10 mono text-[12px] tracking-[0.22em] uppercase text-paper/50">
              West Bakersfield · side-yard replacement
            </p>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-2 hazard-stripes" aria-hidden />
        </section>

        {/* METHOD / PROCESS */}
        <section id="method" className="py-24 md:py-36 px-6 md:px-10 lg:px-14">
          <div className="mx-auto max-w-[1320px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="eyebrow flex items-center gap-3">
                  <span className="inline-block h-1 w-8 bg-signal" aria-hidden />
                  Method
                </p>
                <h2 className="slab font-bold mt-5 text-[3rem] md:text-[4rem] leading-[0.96] tracking-tight text-ink">
                  Six steps.<br />
                  <span className="text-signal">Same every job.</span>
                </h2>
                <p className="mt-8 max-w-[36ch] text-[15.5px] leading-[1.65] text-shadow-ink">
                  Rick&apos;s process is boring on purpose. Boring is what makes the fence last twelve
                  years and the reviews stay five stars.
                </p>
              </div>
              <div className="lg:col-span-8">
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {process.map((p) => (
                    <li key={p.n} className="border-l-4 border-signal pl-6 py-4 bg-plate/60 rounded-r-lg">
                      <div className="flex items-baseline gap-4">
                        <span className="mono text-[13px] font-bold text-signal">{p.n}</span>
                        <h3 className="slab font-bold text-[1.35rem] text-ink">{p.t}</h3>
                      </div>
                      <p className="mt-3 text-[14.5px] leading-[1.6] text-shadow-ink">{p.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="reviews" className="py-24 md:py-32 px-6 md:px-10 lg:px-14 bg-plate">
          <div className="mx-auto max-w-[1320px]">
            <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
              <div>
                <p className="eyebrow">Reviews · Yelp, Angi, direct</p>
                <h2 className="slab font-bold mt-5 text-[3rem] md:text-[3.8rem] leading-[0.95] tracking-tight text-ink max-w-[18ch]">
                  Five stars, said four ways.
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {[0,1,2,3,4].map(i => (
                    <svg key={i} width="20" height="20" viewBox="0 0 20 20" fill="var(--signal)" aria-hidden>
                      <path d="M10 1l2.7 5.5 6.1.9-4.4 4.3 1 6.1L10 15l-5.4 2.8 1-6.1L1.2 7.4l6.1-.9L10 1z"/>
                    </svg>
                  ))}
                </div>
                <p className="mono text-[12px] tracking-[0.14em] uppercase text-ink">
                  5.0 · 34 Yelp
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {testimonials.map((t, i) => (
                <article key={i} className="bg-paper border-2 border-ink p-8 md:p-10 shadow-[4px_4px_0_var(--ink)]">
                  <div className="flex items-center gap-2">
                    {[0,1,2,3,4].map(x => (
                      <svg key={x} width="14" height="14" viewBox="0 0 20 20" fill="var(--signal)" aria-hidden>
                        <path d="M10 1l2.7 5.5 6.1.9-4.4 4.3 1 6.1L10 15l-5.4 2.8 1-6.1L1.2 7.4l6.1-.9L10 1z"/>
                      </svg>
                    ))}
                    <span className="mono text-[10px] tracking-[0.2em] uppercase text-ink/50 ml-2">Verified</span>
                  </div>
                  <p className="slab mt-6 text-[1.35rem] leading-[1.4] text-ink">&ldquo;{t.q}&rdquo;</p>
                  <div className="mt-8 pt-6 border-t-2 border-ink/15">
                    <p className="mono text-[12px] tracking-[0.16em] uppercase text-ink">{t.who}</p>
                    <p className="text-[13px] text-shadow-ink mt-1">{t.ctx}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* STANDARDS */}
        <section className="py-24 md:py-40 px-6 md:px-10 lg:px-14 bg-ink text-paper">
          <div className="mx-auto max-w-[1050px]">
            <p className="eyebrow" style={{ color: "oklch(72% 0.16 44)" }}>Shop standards</p>
            <h2 className="slab font-bold mt-6 text-[2.6rem] md:text-[3.4rem] leading-[1] tracking-tight">
              What Rick won&apos;t skip.
            </h2>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-6 text-[15.5px] leading-[1.75]">
              <p>
                <span className="mono text-[11px] tracking-[0.18em] uppercase text-signal block mb-2">01 · Fastening</span>
                Every picket is fastened with a #10 exterior deck screw, top and bottom rail. Nails
                back out in Bakersfield heat. Screws don&apos;t. It&apos;s slower — and it&apos;s the reason your
                fence still looks tight in year seven.
              </p>
              <p>
                <span className="mono text-[11px] tracking-[0.18em] uppercase text-signal block mb-2">02 · Posts</span>
                Wood posts rot at the concrete line. Metal posts don&apos;t. So every new install and
                every replacement goes up on a metal post set in a fresh concrete footing — usually
                24 inches deep, more if the soil is loose.
              </p>
              <p>
                <span className="mono text-[11px] tracking-[0.18em] uppercase text-signal block mb-2">03 · Pickets</span>
                Redwood, kiln-dried, straight-grain. Not treated pine. Not cedar. Redwood weathers
                to a silver-grey, ages honestly, and doesn&apos;t split when you drive a screw through
                it. Grade specified in every bid.
              </p>
              <p>
                <span className="mono text-[11px] tracking-[0.18em] uppercase text-signal block mb-2">04 · Bids</span>
                One page. Materials, labor, timeline, total. No change orders unless something in
                the ground makes us change plan — and if that happens Rick calls you before he
                writes a new number.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ — Inline Q&A grid */}
        <section id="faq" className="py-24 md:py-36 px-6 md:px-10 lg:px-14">
          <div className="mx-auto max-w-[1200px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4">
                <p className="eyebrow">Before you call</p>
                <h2 className="slab font-bold mt-6 text-[2.6rem] md:text-[3.2rem] leading-[0.98] tracking-tight text-ink">
                  Six questions,<br />
                  <span className="text-signal">six honest answers.</span>
                </h2>
              </div>
              <dl className="lg:col-span-8 divide-y-2 divide-ink/12">
                {faqs.map((f, i) => (
                  <div key={f.q} className="py-7 first:pt-0">
                    <dt className="flex items-baseline gap-5">
                      <span className="mono text-[12px] font-bold text-signal">{String(i + 1).padStart(2, "0")}</span>
                      <span className="slab font-semibold text-[1.35rem] text-ink leading-tight">{f.q}</span>
                    </dt>
                    <dd className="mt-3 pl-10 text-[15px] leading-[1.7] text-shadow-ink max-w-[60ch]">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* CONTACT — Phone-card hero */}
        <section id="contact" className="py-24 md:py-32 px-6 md:px-10 lg:px-14 bg-plate">
          <div className="mx-auto max-w-[1320px]">
            <div className="bg-paper border-2 border-ink p-8 md:p-14 shadow-[8px_8px_0_var(--ink)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8">
                  <p className="eyebrow">Get on the schedule</p>
                  <p className="mt-5 slab font-bold text-[3.4rem] md:text-[6rem] lg:text-[7.4rem] leading-[0.9] tracking-tight text-ink">
                    Call Rick.
                  </p>
                  <a href={`tel:${PHONE_TEL}`} className="mt-6 inline-block mono text-[2rem] md:text-[2.6rem] font-bold text-signal hover:text-ink transition-colors duration-300 tracking-tight">
                    {PHONE}
                  </a>
                  <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.65] text-shadow-ink">
                    Rick answers the phone. If he&apos;s got a hammer in his hand he calls back the
                    same afternoon. Bakersfield core, Rosedale, Oildale, Southwest, East — anywhere
                    Kern County lets us set a post.
                  </p>
                </div>
                <div className="lg:col-span-4 space-y-2">
                  <ContactRow k="Trade" v="Fence Contractor" />
                  <ContactRow k="Est." v="1989" />
                  <ContactRow k="Base" v="2816 Elmer Ln, Bakersfield CA" />
                  <ContactRow k="Serves" v="Bakersfield · Kern County" />
                  <ContactRow k="Rating" v="5.0 · 34 Yelp · Angi 5.0" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-14 px-6 md:px-10 lg:px-14 border-t border-ink/10">
        <div className="mx-auto max-w-[1320px] flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="slab font-bold text-[1.6rem] text-ink">Fence Menders</p>
            <p className="mono text-[12px] tracking-[0.16em] uppercase mt-2 text-shadow-ink">
              Est. 1989 · Bakersfield · Rick&apos;s shop.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mono text-[12px] tracking-[0.12em] uppercase text-shadow-ink">
            <a href={`tel:${PHONE_TEL}`} className="hover:text-signal transition-colors">{PHONE}</a>
            <a href="https://www.facebook.com/Fencemenders.kern/" target="_blank" rel="noreferrer" className="hover:text-signal transition-colors">Facebook</a>
          </div>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Fence Menders",
            description:
              "Bakersfield fence contractor since 1989. Rick's shop — redwood pickets, metal posts, screwed not nailed. Fence repair, new installation, gates.",
            telephone: "+16614724511",
            address: {
              "@type": "PostalAddress",
              streetAddress: "2816 Elmer Ln",
              addressLocality: "Bakersfield",
              addressRegion: "CA",
              postalCode: "93309",
              addressCountry: "US",
            },
            founder: "Rick",
            foundingDate: "1989",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "5.0",
              reviewCount: "34",
            },
            areaServed: ["Bakersfield, CA", "Kern County, CA"],
            makesOffer: services.map((s) => ({ "@type": "Offer", name: s.title })),
          }),
        }}
      />
    </div>
  );
}

function SpecRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-ink/10 pb-2">
      <span className="text-ink/60">{k}</span>
      <span className="text-ink text-right">{v}</span>
    </div>
  );
}

function ContactRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-3">
      <span className="mono text-[10.5px] tracking-[0.2em] uppercase text-shadow-ink">{k}</span>
      <span className="text-[14px] text-ink text-right">{v}</span>
    </div>
  );
}
