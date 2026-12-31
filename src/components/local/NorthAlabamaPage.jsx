import { northAlabamaFaqs } from "../../data/faqs";

const regions = [
  {
    area: "Marshall County — Arab, Guntersville & Albertville",
    tag: "Home Base · In-Person Meetings",
    summary:
      "Based right in Arab, AL, I work face-to-face with local business owners across Lake Guntersville, Albertville, Boaz, and Arab. I also built and run What's Up Marshall County, a local business and event directory serving the county.",
    commonProjects: [
      "Monthly custom-coded websites for trades, shops, restaurants, and local services (from $125/mo)",
      "Replacing slow or outdated WordPress/Wix sites with fast Cloudflare-hosted sites",
      "Google Business Profile setup & local search tune-ups for Marshall County queries",
    ],
  },
  {
    area: "Huntsville & Madison County",
    tag: "30 Minutes North · Tech, Engineering & SMBs",
    summary:
      "Having pursued a PhD in Industrial & Systems Engineering at the University of Alabama in Huntsville (UAH) and published peer-reviewed ASME edge AI research, I understand Huntsville's mix of technical contractors, small manufacturers, and fast-growing local businesses.",
    commonProjects: [
      "Private local LLM deployments (Ollama) for teams with strict data-privacy requirements",
      "AI document/SOP assistants, intake automation, and PDF/invoice extraction",
      "Low-cost Raspberry Pi edge computer vision & IoT monitoring for small manufacturers",
    ],
  },
  {
    area: "Cullman & North Central Alabama",
    tag: "I-65 Corridor · Family Businesses & Trades",
    summary:
      "Small and family-owned businesses along the I-65 corridor need reliable technology without paying big-city agency retainers. I build fast, straightforward websites and office automations with one local point of contact.",
    commonProjects: [
      "Custom mobile-first service websites with spam-protected quote forms",
      "Automated lead routing and customer follow-up drafting",
      "Custom inventory, invoicing, and Stripe payment integrations",
    ],
  },
  {
    area: "Greater Birmingham Metro",
    tag: "Central Alabama · Growing SMBs & E-Commerce",
    summary:
      "For established service companies, distributors, and regional businesses around Birmingham, I build custom web applications, Stripe e-commerce solutions, and targeted AI workflow pilots that integrate with existing CRMs and databases.",
    commonProjects: [
      "Custom web applications (React, Next.js, Django, PostgreSQL) & internal portals",
      "AI workflow automation connecting websites, email, and back-office software",
      "Website redesigns engineered for speed, accessibility, and modern SEO/AI search",
    ],
  },
];

const serviceComparison = [
  {
    service: "Small Business Website Plans",
    bestFor: "Local businesses wanting a fast, professional site without a big upfront bill",
    pricing: "Setup from $199, then $125–$175/mo (12-mo min)",
    link: { label: "View Website Plans", href: "/websites/" },
  },
  {
    service: "Business AI Integration & Automation",
    bestFor: "Teams burning hours on repetitive intake, PDFs, email routing, or internal doc lookups",
    pricing: "Free 30-min audit · Fixed pilot or $65/hr",
    link: { label: "Explore AI Integration", href: "/ai-integration/" },
  },
  {
    service: "Custom Software & E-Commerce",
    bestFor: "Online stores (Stripe), directories, inventory tools, or custom business portals",
    pricing: "Quoted by scope or $65/hr",
    link: { label: "Request a Consultation", href: "/#contact-me" },
  },
];

const NorthAlabamaPage = () => (
  <>
    {/* Breadcrumb */}
    <nav aria-label="Breadcrumb" className="text-sm text-professional-silver pt-2 pb-4">
      <ol className="flex items-center gap-2">
        <li>
          <a href="/" className="hover:text-professional-yellow transition-colors">
            Home
          </a>
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-professional-offwhite font-medium" aria-current="page">
          North Alabama Service Area
        </li>
      </ol>
    </nav>

    {/* Hero */}
    <section className="text-center py-6 sm:py-8">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-professional-darkgrey/90 border border-professional-yellow/40 text-professional-paleyelow text-sm font-medium mb-6">
        <span className="w-2 h-2 rounded-full bg-professional-yellow" aria-hidden="true" />
        Based in Arab, AL 35016 · Face-to-Face &amp; Remote
      </div>

      <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto">
        Local Web Development &amp; AI Consulting Across{" "}
        <span className="text-professional-yellow">North Alabama</span>
      </h1>

      <p className="mt-5 text-lg sm:text-xl text-professional-offwhite/90 max-w-2xl mx-auto leading-relaxed">
        One accountable local engineer serving Arab, Guntersville, Albertville, Huntsville, Cullman, and
        Birmingham—building custom-coded websites and practical AI workflow automations.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="/websites/"
          className="px-7 py-3.5 rounded-lg bg-professional-yellow text-black font-bold text-lg hover:bg-professional-darkyellow transition-colors"
        >
          Small Business Website Plans
        </a>
        <a
          href="/ai-integration/"
          className="px-7 py-3.5 rounded-lg border border-professional-yellow/70 text-professional-yellow font-bold text-lg hover:bg-professional-yellow hover:text-black transition-colors"
        >
          Business AI Integration
        </a>
      </div>
    </section>

    {/* Regional Coverage Cards */}
    <section aria-labelledby="regions-heading" className="py-10">
      <div className="text-center mb-8">
        <h2
          id="regions-heading"
          className="text-3xl sm:text-4xl font-bold text-white border-b-4 border-professional-yellow inline-block pb-2"
        >
          Communities I Serve
        </h2>
        <p className="text-professional-silver mt-3 text-lg max-w-2xl mx-auto">
          Happy to meet over coffee or at your shop/office anywhere in North Alabama—or collaborate remotely
          nationwide.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {regions.map((region) => (
          <article
            key={region.area}
            className="rounded-2xl bg-professional-darkgrey/90 border border-professional-midgrey/80 border-t-4 border-t-professional-yellow p-6 shadow-xl flex flex-col"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-professional-yellow mb-2">
              {region.tag}
            </span>
            <h3 className="text-2xl font-bold text-white mb-3">{region.area}</h3>
            <p className="text-base text-professional-offwhite/90 leading-relaxed mb-4">{region.summary}</p>
            <ul className="space-y-2 text-sm sm:text-base text-professional-silver mt-auto">
              {region.commonProjects.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-professional-yellow mt-0.5" aria-hidden="true">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>

    {/* Services Quick-Compare Table */}
    <section aria-labelledby="compare-heading" className="py-10">
      <div className="text-center mb-8">
        <h2
          id="compare-heading"
          className="text-3xl sm:text-4xl font-bold text-white border-b-4 border-professional-yellow inline-block pb-2"
        >
          Services at a Glance
        </h2>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-professional-midgrey/80 bg-professional-darkgrey/90 shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-black/70 border-b border-professional-midgrey">
              <th scope="col" className="p-4 text-sm font-bold uppercase tracking-wider text-professional-yellow">
                Service
              </th>
              <th scope="col" className="p-4 text-sm font-bold uppercase tracking-wider text-professional-silver">
                Best For
              </th>
              <th scope="col" className="p-4 text-sm font-bold uppercase tracking-wider text-professional-silver">
                Pricing
              </th>
              <th scope="col" className="p-4 text-sm font-bold uppercase tracking-wider text-professional-silver">
                Next Step
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-professional-midgrey/50 text-sm sm:text-base">
            {serviceComparison.map((row) => (
              <tr key={row.service} className="hover:bg-black/30 transition-colors">
                <th scope="row" className="p-4 font-bold text-white align-top">
                  {row.service}
                </th>
                <td className="p-4 text-professional-offwhite/90 align-top">{row.bestFor}</td>
                <td className="p-4 text-professional-silver align-top">{row.pricing}</td>
                <td className="p-4 align-top whitespace-nowrap">
                  <a href={row.link.href} className="text-professional-yellow font-semibold hover:underline">
                    {row.link.label} →
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    {/* Local FAQs */}
    <section id="faq" aria-labelledby="local-faq-heading" className="py-10 scroll-mt-24">
      <div className="text-center mb-8">
        <h2
          id="local-faq-heading"
          className="text-3xl sm:text-4xl font-bold text-white border-b-4 border-professional-yellow inline-block pb-2"
        >
          Local Service Area FAQs
        </h2>
      </div>
      <div className="space-y-3">
        {northAlabamaFaqs.map((faq) => (
          <details
            key={faq.q}
            className="group rounded-xl bg-professional-darkgrey/90 border border-professional-midgrey/80 p-5 hover:border-professional-yellow/50 transition-colors"
          >
            <summary className="cursor-pointer list-none flex justify-between items-center gap-4 text-lg font-semibold text-white">
              {faq.q}
              <span
                className="text-professional-yellow text-2xl leading-none transition-transform group-open:rotate-45 shrink-0"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-professional-silver leading-relaxed">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>

    {/* Local Contact CTA */}
    <section className="my-8 rounded-2xl bg-gradient-to-br from-professional-grey via-professional-darkgrey to-black border border-professional-yellow/40 p-6 sm:p-8 text-center">
      <h2 className="text-2xl sm:text-3xl font-bold text-white">Let&apos;s Talk About Your Business</h2>
      <p className="mt-3 text-lg text-professional-silver max-w-2xl mx-auto">
        Call or text{" "}
        <a href="tel:+12562997002" className="text-professional-yellow font-semibold hover:underline">
          (256) 299-7002
        </a>
        , email{" "}
        <a href="mailto:johnspaulm@gmail.com" className="text-professional-yellow font-semibold hover:underline">
          johnspaulm@gmail.com
        </a>
        , or send your project details online for a free consultation.
      </p>
      <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="/websites/#intake"
          className="px-7 py-3 rounded-lg bg-professional-yellow text-black font-bold text-base hover:bg-professional-darkyellow transition-colors"
        >
          Start a Website Project
        </a>
        <a
          href="/ai-integration/#ai-intake"
          className="px-7 py-3 rounded-lg border border-professional-yellow/70 text-professional-yellow font-bold text-base hover:bg-professional-yellow hover:text-black transition-colors"
        >
          Request an AI Workflow Audit
        </a>
      </div>
    </section>
  </>
);

export default NorthAlabamaPage;
