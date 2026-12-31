import { aiGuideFaqs } from "../../data/faqs";

const industryTable = [
  {
    industry: "Trades & Field Services (HVAC, Plumbing, Electrical, Roofing)",
    bottleneck: "Missed leads, messy estimate notes, repetitive scheduling & quote follow-ups",
    practicalAi: "Automatic intake triage from forms/voicemails + draft estimate summaries for office sign-off",
    avoid: "Unreviewed auto-quoting prices without a technician verifying scope",
  },
  {
    industry: "Small & Mid-Sized Manufacturers (Huntsville / North Alabama)",
    bottleneck: "Manual part inspection, vendor PDFs/specs, shop-floor SOP lookup",
    practicalAi: "Low-cost edge computer vision on Raspberry Pi + private local SOP search (Ollama)",
    avoid: "Uploading proprietary CAD drawings or defense-adjacent specs to consumer chatbots",
  },
  {
    industry: "Local Offices & Professional Services (Accounting, Insurance, Real Estate)",
    bottleneck: "Re-keying client PDFs, sorting inbox attachments, answering routine client questions",
    practicalAi: "Structured PDF-to-spreadsheet extraction with human approval + cited policy Q&A",
    avoid: "Letting an AI send binding legal, tax, or coverage advice unsupervised",
  },
  {
    industry: "Local Retail & E-Commerce",
    bottleneck: "Catalog descriptions, supplier invoice entry, repetitive order-status messages",
    practicalAi: "Batch catalog drafting from spec sheets + automated supplier invoice extraction",
    avoid: "Replacing a clean checkout or inventory database with an AI wrapper",
  },
];

const skipAiSigns = [
  {
    title: "1. A plain form or 30-line script fixes it",
    body: "If your inputs are already structured (spreadsheets, web forms, database columns) and the rules never change, regular software is faster, cheaper, and 100% predictable.",
  },
  {
    title: "2. The task only happens a few times a month",
    body: "If a task takes 20 minutes once a week, custom automation won't pay for itself anytime soon. Use a standard $20/month chat tool or leave it manual.",
  },
  {
    title: "3. Nobody on your team can verify the output",
    body: "AI is a force multiplier for people who know what 'good' looks like. If a mistake is expensive and nobody is checking outputs, add deterministic validation and a review step first.",
  },
  {
    title: "4. Your underlying process is broken or undocumented",
    body: "Automating a chaotic workflow just creates chaos faster. Spend an afternoon writing down the actual steps before connecting any software.",
  },
  {
    title: "5. A vendor is pitching an 'all-in-one AI transformation'",
    body: "Small businesses win with small, boring, measurable pilots—not $25,000 strategy decks or ripping out software your team already knows.",
  },
];

const AiGuidePage = () => (
  <article className="py-4">
    {/* Breadcrumb */}
    <nav aria-label="Breadcrumb" className="text-sm text-professional-silver pt-2 pb-4">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <a href="/" className="hover:text-professional-yellow transition-colors">
            Home
          </a>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <a href="/ai-integration/" className="hover:text-professional-yellow transition-colors">
            AI Integration
          </a>
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-professional-offwhite font-medium" aria-current="page">
          Practical AI Guide
        </li>
      </ol>
    </nav>

    {/* Article Header */}
    <header className="py-6 border-b border-professional-midgrey/70">
      <p className="text-sm font-semibold uppercase tracking-wider text-professional-yellow mb-3">
        Practical Field Guide · North Alabama Small &amp; Mid-Sized Businesses
      </p>
      <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
        How Small &amp; Mid-Sized Alabama Businesses Actually Use AI{" "}
        <span className="text-professional-yellow">(Without the Hype)</span>
      </h1>
      <p className="mt-4 text-lg sm:text-xl text-professional-offwhite/90 leading-relaxed">
        An engineer&apos;s no-nonsense playbook: the 3-question ROI test, real workflows that pay back fast,
        cloud vs. private local AI privacy rules, and 5 clear signs you should skip AI altogether.
      </p>
      <p className="mt-4 text-sm text-professional-silver">
        By <strong className="text-white">Paul Johns</strong> (Arab, AL · Software Engineer &amp; ASME-Published
        Edge AI Researcher) · Updated <time dateTime="2026-12-30">December 30, 2026</time>
      </p>
    </header>

    {/* TL;DR Extractable Summary */}
    <section
      aria-labelledby="tldr-heading"
      className="my-8 rounded-2xl bg-gradient-to-br from-professional-grey via-professional-darkgrey to-black border border-professional-yellow/40 p-6 sm:p-8"
    >
      <h2 id="tldr-heading" className="text-xl font-bold text-professional-yellow mb-3">
        Quick Summary (TL;DR)
      </h2>
      <ul className="space-y-2.5 text-base text-professional-offwhite/95">
        <li className="flex items-start gap-3">
          <span className="text-professional-yellow font-bold" aria-hidden="true">▸</span>
          <span>
            <strong>Where AI actually pays off:</strong> Repetitive tasks involving unstructured text or images
            (emails, PDFs, invoices, SOP manuals, inspection cameras) where a human can review results in seconds.
          </span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-professional-yellow font-bold" aria-hidden="true">▸</span>
          <span>
            <strong>Where AI is overkill:</strong> Predictable rules on clean spreadsheet/database data—use a plain
            script or better form instead.
          </span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-professional-yellow font-bold" aria-hidden="true">▸</span>
          <span>
            <strong>Privacy is solvable:</strong> Commercial zero-data-retention APIs don&apos;t train on your
            data, and local open-weight models via <strong>Ollama</strong> keep sensitive files 100% inside your
            building.
          </span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-professional-yellow font-bold" aria-hidden="true">▸</span>
          <span>
            <strong>Start with one pilot:</strong> Aim for a 2–4 week single-workflow pilot that pays back its build
            cost in saved labor within 3–6 months.
          </span>
        </li>
      </ul>
    </section>

    {/* Section 1: The 3-Question ROI Test */}
    <section aria-labelledby="roi-test-heading" className="py-6 space-y-4">
      <h2 id="roi-test-heading" className="text-2xl sm:text-3xl font-bold text-white">
        1. The 3-Question ROI Test Before Spending a Dollar
      </h2>
      <p className="text-base sm:text-lg text-professional-offwhite/90 leading-relaxed">
        Most small business owners I talk to around Huntsville, Arab, Guntersville, and Birmingham aren&apos;t
        looking for futuristic demos—they want to know whether AI will actually save hours or win more jobs. Run
        any candidate workflow through these three questions first:
      </p>
      <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        <li className="rounded-xl bg-professional-darkgrey/90 border border-professional-midgrey/80 p-5">
          <p className="text-professional-yellow font-bold text-sm uppercase tracking-wider mb-1">Question 1</p>
          <h3 className="text-lg font-bold text-white mb-2">How many hours a month does this burn?</h3>
          <p className="text-sm sm:text-base text-professional-silver leading-relaxed">
            Multiply weekly hours by your real labor cost (or missed-lead revenue). A workflow saving 5 hours a week
            at $35/hr frees up over $9,000/year—easy payback on a focused pilot.
          </p>
        </li>
        <li className="rounded-xl bg-professional-darkgrey/90 border border-professional-midgrey/80 p-5">
          <p className="text-professional-yellow font-bold text-sm uppercase tracking-wider mb-1">Question 2</p>
          <h3 className="text-lg font-bold text-white mb-2">Is the input messy, unstructured data?</h3>
          <p className="text-sm sm:text-base text-professional-silver leading-relaxed">
            LLMs shine at reading messy customer emails, PDF invoices, handwritten notes, or long SOP manuals and
            turning them into clean fields. If it&apos;s already clean rows, write normal code instead.
          </p>
        </li>
        <li className="rounded-xl bg-professional-darkgrey/90 border border-professional-midgrey/80 p-5">
          <p className="text-professional-yellow font-bold text-sm uppercase tracking-wider mb-1">Question 3</p>
          <h3 className="text-lg font-bold text-white mb-2">Can a person verify the output in seconds?</h3>
          <p className="text-sm sm:text-base text-professional-silver leading-relaxed">
            The highest-ROI business AI systems draft, extract, or route work into a fast human approval queue—giving
            you 80% of the time savings with near-zero risk.
          </p>
        </li>
      </ol>
    </section>

    {/* Section 2: Real Use Cases by North Alabama Industry */}
    <section aria-labelledby="industries-heading" className="py-8 space-y-4">
      <h2 id="industries-heading" className="text-2xl sm:text-3xl font-bold text-white">
        2. Practical AI Use Cases by Industry
      </h2>
      <p className="text-base sm:text-lg text-professional-offwhite/90 leading-relaxed">
        Here is what works—and what to avoid—across the industries common in Marshall County, Huntsville, Cullman,
        and Greater Birmingham:
      </p>

      <div className="overflow-x-auto rounded-2xl border border-professional-midgrey/80 bg-professional-darkgrey/90 shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-black/70 border-b border-professional-midgrey">
              <th scope="col" className="p-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-professional-silver">
                Industry
              </th>
              <th scope="col" className="p-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-professional-silver">
                Common Bottleneck
              </th>
              <th scope="col" className="p-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-professional-yellow">
                High-ROI Practical AI
              </th>
              <th scope="col" className="p-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-red-300">
                What to Avoid
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-professional-midgrey/50 text-sm sm:text-base">
            {industryTable.map((row) => (
              <tr key={row.industry} className="hover:bg-black/30 transition-colors">
                <th scope="row" className="p-4 font-semibold text-white align-top">
                  {row.industry}
                </th>
                <td className="p-4 text-professional-silver align-top">{row.bottleneck}</td>
                <td className="p-4 text-professional-offwhite/95 align-top">{row.practicalAi}</td>
                <td className="p-4 text-professional-silver align-top">{row.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    {/* Section 3: Data Privacy Playbook */}
    <section aria-labelledby="privacy-playbook-heading" className="py-8 space-y-4">
      <h2 id="privacy-playbook-heading" className="text-2xl sm:text-3xl font-bold text-white">
        3. The 3-Tier Data Privacy Playbook
      </h2>
      <p className="text-base sm:text-lg text-professional-offwhite/90 leading-relaxed">
        One of the biggest myths holding small businesses back is the idea that &quot;using AI means handing our
        company secrets to Big Tech.&quot; In practice, there are three distinct tiers:
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        <div className="rounded-xl bg-professional-darkgrey/90 border border-professional-midgrey/80 p-5">
          <h3 className="text-lg font-bold text-white mb-2">Tier 1: Consumer Chat</h3>
          <p className="text-sm text-professional-silver leading-relaxed">
            Free or consumer chat apps. Fine for general brainstorming or public marketing drafts,{" "}
            <strong className="text-white">never</strong> for sensitive customer records, contracts, or proprietary
            specs unless enterprise privacy settings are verified.
          </p>
        </div>
        <div className="rounded-xl bg-professional-darkgrey/90 border border-professional-yellow/40 p-5">
          <h3 className="text-lg font-bold text-professional-yellow mb-2">Tier 2: Commercial Zero-Retention APIs</h3>
          <p className="text-sm text-professional-offwhite/90 leading-relaxed">
            Direct OpenAI, Anthropic, or Gemini business API endpoints do not train on your inputs by default. Ideal
            for automated intake, invoice parsing, and customer draft workflows when cloud processing is acceptable.
          </p>
        </div>
        <div className="rounded-xl bg-professional-darkgrey/90 border border-professional-yellow/70 p-5">
          <h3 className="text-lg font-bold text-professional-yellow mb-2">Tier 3: Private Local LLMs (Ollama)</h3>
          <p className="text-sm text-professional-offwhite/90 leading-relaxed">
            Open-weight models running on your own workstation or private server. Nothing leaves your building, API
            bills stay $0, and it works offline—ideal for sensitive legal, medical, manufacturing, or defense-adjacent
            files.
          </p>
        </div>
      </div>
    </section>

    {/* Section 4: 5 Signs NOT to Use AI */}
    <section aria-labelledby="skip-ai-heading" className="py-8 space-y-4">
      <h2 id="skip-ai-heading" className="text-2xl sm:text-3xl font-bold text-white">
        4. Five Clear Signs You Should NOT Use AI
      </h2>
      <p className="text-base sm:text-lg text-professional-offwhite/90 leading-relaxed">
        Good engineering means picking the simplest tool that solves the problem reliably. Skip AI—and save your
        budget—if any of these apply:
      </p>
      <div className="space-y-3 pt-2">
        {skipAiSigns.map((sign) => (
          <div
            key={sign.title}
            className="rounded-xl bg-professional-darkgrey/90 border border-professional-midgrey/80 p-5"
          >
            <h3 className="text-lg font-bold text-professional-yellow mb-1">{sign.title}</h3>
            <p className="text-base text-professional-offwhite/90 leading-relaxed">{sign.body}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Section 5: Real-World Engineering Proof */}
    <section aria-labelledby="proof-heading" className="py-8 space-y-4">
      <h2 id="proof-heading" className="text-2xl sm:text-3xl font-bold text-white">
        5. What Reliable AI Looks Like in Production
      </h2>
      <p className="text-base sm:text-lg text-professional-offwhite/90 leading-relaxed">
        The common thread across reliable production AI systems is combining models with deterministic software and
        human review:
      </p>
      <ul className="space-y-3 text-base text-professional-offwhite/90 list-disc list-inside">
        <li>
          <strong>Code-verified local LLM pipelines:</strong> On{" "}
          <a
            href="https://www.boltsnapbolt.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-professional-yellow hover:underline"
          >
            BoltSnapBolt
          </a>
          , a local Ollama model suggests card interactions, deterministic Python code checks every claim against
          exact database stats, and humans confirm or reject the results.
        </li>
        <li>
          <strong>Moderated AI drafts:</strong> On Fluency Through Fables, a local LLM drafts helpful replies to
          unanswered student posts, and every draft goes through an admin approval queue before publishing.
        </li>
        <li>
          <strong>Affordable shop-floor edge vision:</strong> In our peer-reviewed{" "}
          <a
            href="https://asmedigitalcollection.asme.org/IDETC-CIE/proceedings-abstract/IDETC-CIE2025/89206/1225761"
            target="_blank"
            rel="noopener noreferrer"
            className="text-professional-yellow hover:underline"
          >
            ASME IDETC/CIE 2025 paper (DETC2025-166356)
          </a>
          , MobileNetV3 Small ran metal-casting defect detection in real time on low-cost Raspberry Pi hardware—no
          cloud uploads and no six-figure proprietary vision rig.
        </li>
      </ul>
    </section>

    {/* FAQs */}
    <section id="faq" aria-labelledby="guide-faq-heading" className="py-8 scroll-mt-24">
      <h2 id="guide-faq-heading" className="text-2xl sm:text-3xl font-bold text-white mb-6">
        Common Questions About Small Business AI
      </h2>
      <div className="space-y-3">
        {aiGuideFaqs.map((faq) => (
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

    {/* Bottom CTA */}
    <section className="my-8 rounded-2xl bg-gradient-to-br from-professional-grey via-professional-darkgrey to-black border border-professional-yellow/40 p-6 sm:p-8 text-center">
      <h2 className="text-2xl sm:text-3xl font-bold text-white">
        Want an Honest Second Opinion on an AI Idea?
      </h2>
      <p className="mt-3 text-lg text-professional-silver max-w-2xl mx-auto">
        Tell me about a repetitive workflow in your business. If AI makes financial sense, we can scope a small
        pilot—and if a simpler tool is better, I&apos;ll point you straight to it.
      </p>
      <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="/ai-integration/#ai-intake"
          className="px-7 py-3 rounded-lg bg-professional-yellow text-black font-bold text-base hover:bg-professional-darkyellow transition-colors"
        >
          Request a Free Workflow Audit
        </a>
        <a
          href="/websites/"
          className="px-7 py-3 rounded-lg border border-professional-yellow/70 text-professional-yellow font-bold text-base hover:bg-professional-yellow hover:text-black transition-colors"
        >
          Need a Small Business Website Instead?
        </a>
      </div>
    </section>
  </article>
);

export default AiGuidePage;
