import { homeFaqs } from "../../data/faqs";

const credentials = [
  {
    stat: "13+ Years",
    label: "U.S. Army Special Operations leadership & mission-critical execution",
  },
  {
    stat: "ASME 2025",
    label: "Peer-reviewed edge AI & computer vision research (UAH)",
  },
  {
    stat: "Local Partner",
    label: "Based in Arab, AL — serving Marshall County, Huntsville & Birmingham",
  },
];

const expertiseGroups = [
  {
    title: "AI & Automation",
    items: "OpenAI & Anthropic APIs, Google Gemini, Ollama (local/private LLMs), LangChain, workflow automation, edge computer vision",
  },
  {
    title: "Web & App Development",
    items: "React, Next.js, TypeScript, Python, Django, Wagtail, Node.js, HTML5, CSS3, Tailwind CSS, HTMX",
  },
  {
    title: "E-Commerce & Data",
    items: "Stripe Payments, custom checkout & invoicing, inventory management, PostgreSQL, SQLite, Redis, Celery",
  },
  {
    title: "Deployment & Hosting",
    items: "Cloudflare Pages & Turnstile, Docker, Nginx, DigitalOcean, Netlify, CI/CD pipelines",
  },
];

const AboutMe = () => {
  return (
    <>
      {/* Hero */}
      <section className="text-center pt-8 pb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-professional-darkgrey/90 border border-professional-yellow/40 text-professional-paleyelow text-sm font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-professional-yellow" aria-hidden="true" />
          Arab, AL · Serving Marshall County, Huntsville &amp; Birmingham
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto">
          Business AI Integration,{" "}
          <span className="text-professional-yellow">Automation &amp; Web Development</span>
        </h1>

        <p className="mt-5 text-lg sm:text-xl text-professional-offwhite/90 max-w-2xl mx-auto leading-relaxed">
          Practical AI workflows, private assistants, and custom-coded websites built around the tools your
          North Alabama business already uses — without enterprise bloat or WordPress headaches.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact-me"
            className="px-7 py-3.5 rounded-lg bg-professional-yellow text-black font-bold text-lg hover:bg-professional-darkyellow transition-colors shadow-lg shadow-professional-yellow/15"
          >
            Book a Free Consultation
          </a>
          <a
            href="/websites/"
            className="px-7 py-3.5 rounded-lg border border-professional-yellow/70 text-professional-yellow font-bold text-lg hover:bg-professional-yellow hover:text-black transition-colors"
          >
            Website Plans (from $125/mo)
          </a>
        </div>

        {/* Credibility Strip */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          {credentials.map((item) => (
            <div
              key={item.stat}
              className="rounded-xl bg-professional-darkgrey/80 border border-professional-midgrey/70 p-4 sm:p-5"
            >
              <p className="font-display text-lg font-bold text-professional-yellow">{item.stat}</p>
              <p className="mt-1 text-sm text-professional-silver leading-relaxed">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Showcase */}
      <section id="about-me" aria-labelledby="services-heading" className="scroll-mt-24 py-6">
        <div className="py-8 px-6 sm:px-8 bg-gradient-to-br from-professional-grey via-professional-darkgrey to-black rounded-2xl shadow-2xl border border-professional-yellow/25 relative overflow-hidden">
          {/* Decorative corner elements */}
          <div
            className="absolute top-0 right-0 w-20 h-20 border-t-4 border-r-4 border-professional-yellow opacity-30 rounded-tr-2xl"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 left-0 w-20 h-20 border-b-4 border-l-4 border-professional-yellow opacity-30 rounded-bl-2xl"
            aria-hidden="true"
          />

          <h2
            id="services-heading"
            className="text-3xl font-bold text-professional-yellow mb-2 text-center tracking-wide"
          >
            AI Integration &amp; Digital Services
          </h2>
          <p className="text-center text-professional-silver mb-8 max-w-2xl mx-auto">
            Useful engineering, not AI hype. Start with a focused problem, clear data boundaries, and measurable results.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Column 1: Business AI Integration */}
            <div className="flex flex-col bg-black/50 rounded-xl p-6 border-l-4 border-professional-yellow hover:border-professional-darkyellow transition-all hover:shadow-lg hover:shadow-professional-yellow/10">
              <h3 className="text-2xl font-bold text-professional-yellow mb-4">
                AI Integration for Business Workflows
              </h3>
              <ul className="space-y-3 text-base flex-1">
                <li className="flex items-start gap-3 group">
                  <span className="text-professional-yellow mt-0.5 group-hover:scale-125 transition-transform" aria-hidden="true">▸</span>
                  <span className="group-hover:text-white transition-colors">
                    Automate repetitive work such as intake, routing, and data entry
                  </span>
                </li>
                <li className="flex items-start gap-3 group">
                  <span className="text-professional-yellow mt-0.5 group-hover:scale-125 transition-transform" aria-hidden="true">▸</span>
                  <span className="group-hover:text-white transition-colors">
                    AI assistants that answer from your approved business documents
                  </span>
                </li>
                <li className="flex items-start gap-3 group">
                  <span className="text-professional-yellow mt-0.5 group-hover:scale-125 transition-transform" aria-hidden="true">▸</span>
                  <span className="group-hover:text-white transition-colors">
                    Customer inquiry tools for faster, consistent responses
                  </span>
                </li>
                <li className="flex items-start gap-3 group">
                  <span className="text-professional-yellow mt-0.5 group-hover:scale-125 transition-transform" aria-hidden="true">▸</span>
                  <span className="group-hover:text-white transition-colors">
                    Document and form processing with human review where needed
                  </span>
                </li>
                <li className="flex items-start gap-3 group">
                  <span className="text-professional-yellow mt-0.5 group-hover:scale-125 transition-transform" aria-hidden="true">▸</span>
                  <span className="group-hover:text-white transition-colors">
                    Private local LLMs (Ollama) or cloud APIs connected to existing systems
                  </span>
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                <a
                  href="/ai-integration/"
                  className="inline-block font-semibold text-professional-yellow hover:text-professional-darkyellow hover:underline"
                >
                  AI workflows &amp; pricing →
                </a>
                <a
                  href="/guides/ai-for-alabama-businesses/"
                  className="inline-block font-medium text-professional-silver hover:text-professional-yellow hover:underline"
                >
                  Read the practical AI guide
                </a>
              </div>
            </div>

            {/* Column 2: Website Design & Development */}
            <div className="flex flex-col bg-black/50 rounded-xl p-6 border-l-4 border-professional-yellow hover:border-professional-darkyellow transition-all hover:shadow-lg hover:shadow-professional-yellow/10">
              <h3 className="text-2xl font-bold text-professional-yellow mb-4">
                Website Design &amp; Development
              </h3>
              <ul className="space-y-3 text-base flex-1">
                <li className="flex items-start gap-3 group">
                  <span className="text-professional-yellow mt-0.5 group-hover:scale-125 transition-transform" aria-hidden="true">▸</span>
                  <span className="group-hover:text-white transition-colors">
                    Custom-coded responsive websites (no WordPress)
                  </span>
                </li>
                <li className="flex items-start gap-3 group">
                  <span className="text-professional-yellow mt-0.5 group-hover:scale-125 transition-transform" aria-hidden="true">▸</span>
                  <span className="group-hover:text-white transition-colors">
                    E-commerce solutions with Stripe integration
                  </span>
                </li>
                <li className="flex items-start gap-3 group">
                  <span className="text-professional-yellow mt-0.5 group-hover:scale-125 transition-transform" aria-hidden="true">▸</span>
                  <span className="group-hover:text-white transition-colors">
                    Business directories and custom web applications
                  </span>
                </li>
                <li className="flex items-start gap-3 group">
                  <span className="text-professional-yellow mt-0.5 group-hover:scale-125 transition-transform" aria-hidden="true">▸</span>
                  <span className="group-hover:text-white transition-colors">
                    Website redesigns, Cloudflare hosting &amp; ongoing maintenance
                  </span>
                </li>
                <li className="flex items-start gap-3 group">
                  <span className="text-professional-yellow mt-0.5 group-hover:scale-125 transition-transform" aria-hidden="true">▸</span>
                  <span className="group-hover:text-white transition-colors">
                    Technical &amp; local SEO optimization for North Alabama search
                  </span>
                </li>
              </ul>
              <a
                href="/websites/"
                className="mt-6 inline-block font-semibold text-professional-yellow hover:text-professional-darkyellow hover:underline"
              >
                Small business website plans &amp; pricing →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About & Local Advantage */}
      <section aria-labelledby="about-paul-heading" className="py-8 space-y-6">
        <div className="space-y-4 text-lg leading-relaxed text-professional-offwhite/90">
          <h2 id="about-paul-heading" className="text-2xl sm:text-3xl font-bold text-white">
            About Paul Johns
          </h2>
          <p>
            I&apos;m Paul Johns, a web developer and AI integration specialist based in Arab, Alabama. I help
            businesses across Marshall County, Huntsville, Birmingham, and North Alabama put AI to work on
            practical problems: reducing repetitive tasks, finding answers in business information, handling
            routine customer questions, and moving data between the tools they already use.
          </p>
          <p>
            I bring enterprise-level engineering to small and medium-sized businesses. With experience building
            multi-tenant SaaS platforms, deploying local and cloud AI systems, founding two businesses of my own,
            and a 13+ year leadership background in U.S. Army Special Operations, I focus on reliable systems that
            deliver real business outcomes — and if a simpler non-AI tool is the better choice, I&apos;ll tell you.
          </p>
        </div>

        {/* Technical Expertise Grid */}
        <div className="pt-2">
          <h3 className="text-xl font-bold text-professional-yellow mb-4">Technical Expertise</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {expertiseGroups.map((group) => (
              <div
                key={group.title}
                className="p-5 bg-professional-darkgrey/90 rounded-xl border border-professional-midgrey/70"
              >
                <h4 className="font-semibold text-white text-base mb-1.5">{group.title}</h4>
                <p className="text-sm sm:text-base text-professional-silver leading-relaxed">{group.items}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Local */}
        <div className="py-6 px-6 sm:px-8 bg-gradient-to-r from-professional-grey/90 to-professional-darkgrey rounded-xl text-center border border-professional-midgrey/80">
          <h3 className="text-2xl font-bold text-professional-yellow mb-2">Why Work With a Local Developer?</h3>
          <p className="text-lg text-professional-offwhite/90 max-w-2xl mx-auto leading-relaxed">
            Based in Arab, Alabama, I provide direct accountability with face-to-face meetings available throughout
            Marshall County, Guntersville, Huntsville, Cullman, and Birmingham — one local engineer from kickoff to
            ongoing support.
          </p>
          <a
            href="/north-alabama/"
            className="mt-4 inline-block font-semibold text-professional-yellow hover:text-professional-darkyellow hover:underline"
          >
            Explore our North Alabama service area →
          </a>
        </div>
      </section>

      {/* Answer-First FAQ (synced with FAQPage JSON-LD) */}
      <section id="faq" aria-labelledby="home-faq-heading" className="py-10 scroll-mt-24">
        <div className="text-center mb-8">
          <h2
            id="home-faq-heading"
            className="text-3xl sm:text-4xl font-bold text-white border-b-4 border-professional-yellow inline-block pb-2"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-professional-silver mt-3 text-lg">
            Straight answers on business AI integration, data privacy, and working together locally
          </p>
        </div>
        <div className="space-y-3">
          {homeFaqs.map((faq) => (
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
    </>
  );
};

export default AboutMe;
