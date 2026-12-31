import SchemaForm from "../forms/SchemaForm";
import { aiIntakeForm } from "../../forms/schemas";
import { aiIntegrationFaqs } from "../../data/faqs";
import { HOURLY_RATE, formatUSD } from "../../websites/plans";

const workflows = [
  {
    title: "Lead Intake, Triage & Routing",
    input: "Website forms, shared inboxes, voicemail transcripts, or quote requests",
    automation:
      "Extracts job type, location, urgency, and contact details; categorizes the request and routes it to the right person with a structured summary.",
    safeguard: "Low-confidence or unusual inquiries are flagged for manual review instead of auto-replied.",
    fit: "Trades, contractors, clinics, and service offices handling steady inbound inquiries.",
  },
  {
    title: "Private Company Document & SOP Assistant",
    input: "Approved PDFs, manuals, pricing sheets, HR/safety policies, and product specs",
    automation:
      "Lets staff ask plain-English questions and returns answers grounded strictly in your approved documents, complete with source citations.",
    safeguard: "Scoped strictly to approved folders—never pulls from unverified public web sources or guesses outside the docs.",
    fit: "Growing teams tired of answering the same policy, spec, or onboarding questions all day.",
  },
  {
    title: "PDF, Invoice & Form Data Extraction",
    input: "Vendor invoices, purchase orders, work orders, inspection sheets, and scanned PDFs",
    automation:
      "Reads messy documents into clean, validated structured data (JSON/CSV) ready for your spreadsheet, ERP, or internal database.",
    safeguard: "Deterministic code checks math, part numbers, and totals; exceptions go into a quick human approval queue.",
    fit: "Distributors, manufacturers, bookkeepers, and operations teams re-typing paperwork.",
  },
  {
    title: "Customer Inquiry Drafting & After-Hours Triage",
    input: "Repetitive customer emails, quote follow-ups, and common service questions",
    automation:
      "Drafts accurate, on-brand replies pulled from your real service details and schedules so staff review and send in seconds instead of writing from scratch.",
    safeguard: "Human-in-the-loop by default—drafts wait for a one-click approval unless you explicitly enable auto-reply for simple FAQs.",
    fit: "Small teams who want faster response times without sounding like a generic chatbot.",
  },
  {
    title: "Shop-Floor Edge AI & Computer Vision",
    input: "Low-cost cameras and sensors on Raspberry Pi or ESP32 hardware",
    automation:
      "Runs lightweight vision models (such as MobileNet or YOLO) directly on local hardware for part inspection, defect detection, or equipment monitoring.",
    safeguard: "No shop-floor images sent to the cloud—backed by peer-reviewed ASME IDETC/CIE 2025 research on edge manufacturing inspection.",
    fit: "Small and medium North Alabama manufacturers who need affordable quality control.",
  },
];

const deploymentRows = [
  {
    criterion: "Where data lives",
    cloud: "Commercial API (OpenAI / Anthropic / Gemini) with zero-data-retention terms",
    local: "100% on your own workstation, server, or private VPC via Ollama",
  },
  {
    criterion: "Best suited for",
    cloud: "Complex reasoning, fast pilot launches, low-to-medium volume workflows",
    local: "Sensitive customer/financial/defense-adjacent data, high-volume batch jobs",
  },
  {
    criterion: "Upfront hardware cost",
    cloud: "$0 hardware — pay only for API usage (often $5–$50/month for SMBs)",
    local: "Runs on an existing GPU workstation or modest dedicated local server",
  },
  {
    criterion: "Internet dependency",
    cloud: "Requires internet connection to API provider",
    local: "Works completely offline inside your private network",
  },
  {
    criterion: "Model upgrades",
    cloud: "Instant access to frontier models as they improve",
    local: "Pinned open-weight models you control and update on your own schedule",
  },
];

const processSteps = [
  {
    title: "Free 30-Minute Audit",
    body: "Walk me through the bottleneck. We verify whether AI is genuinely the best fit—or if a simpler script or form solves it cheaper.",
  },
  {
    title: "Focused Pilot Scope",
    body: "Pick one high-value workflow, define clear data boundaries, and set a simple metric (hours saved, response speed, error reduction).",
  },
  {
    title: "Build With Guardrails",
    body: "Connect to your existing tools with deterministic validation, source citations, and human-in-the-loop review queues—typically 2–4 weeks.",
  },
  {
    title: "Measure & Hand Off",
    body: "Test with your team on real work, refine edge cases, and either hand off cleanly with documentation or continue iterating on the next workflow.",
  },
];

const AiIntegrationPage = () => (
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
          AI Integration &amp; Workflow Automation
        </li>
      </ol>
    </nav>

    {/* Hero */}
    <section className="text-center py-6 sm:py-8">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-professional-darkgrey/90 border border-professional-yellow/40 text-professional-paleyelow text-sm font-medium mb-6">
        <span className="w-2 h-2 rounded-full bg-professional-yellow" aria-hidden="true" />
        Huntsville, Arab, Birmingham &amp; North Alabama
      </div>

      <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto">
        Business AI Integration &amp;{" "}
        <span className="text-professional-yellow">Workflow Automation</span>
      </h1>

      <p className="mt-5 text-lg sm:text-xl text-professional-offwhite/90 max-w-2xl mx-auto leading-relaxed">
        Put AI to work on real operational bottlenecks—intake routing, private document search, PDF extraction,
        and shop-floor vision—connected cleanly to the tools you already run.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="#ai-intake"
          className="px-7 py-3.5 rounded-lg bg-professional-yellow text-black font-bold text-lg hover:bg-professional-darkyellow transition-colors"
        >
          Request a Free Workflow Audit
        </a>
        <a
          href="/guides/ai-for-alabama-businesses/"
          className="px-7 py-3.5 rounded-lg border border-professional-yellow/70 text-professional-yellow font-bold text-lg hover:bg-professional-yellow hover:text-black transition-colors"
        >
          Read the Practical AI Guide
        </a>
      </div>
    </section>

    {/* 5 Concrete Workflows */}
    <section id="workflows" aria-labelledby="workflows-heading" className="py-10 scroll-mt-24">
      <div className="text-center mb-8">
        <h2
          id="workflows-heading"
          className="text-3xl sm:text-4xl font-bold text-white border-b-4 border-professional-yellow inline-block pb-2"
        >
          5 Practical Workflows I Automate
        </h2>
        <p className="text-professional-silver mt-3 text-lg max-w-2xl mx-auto">
          Concrete systems with clear inputs, deterministic checks, and human review—not open-ended chatbot toys.
        </p>
      </div>

      <div className="space-y-5">
        {workflows.map((wf, index) => (
          <article
            key={wf.title}
            className="rounded-2xl bg-professional-darkgrey/90 border border-professional-midgrey/80 border-l-4 border-l-professional-yellow p-6 sm:p-7 shadow-xl"
          >
            <div className="flex items-baseline gap-3 mb-3">
              <span className="font-display text-sm font-bold px-2.5 py-0.5 rounded-full bg-professional-yellow text-black">
                0{index + 1}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">{wf.title}</h3>
            </div>
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base mt-4">
              <div className="bg-black/40 rounded-lg p-4 border border-professional-midgrey/50">
                <dt className="font-semibold text-professional-yellow mb-1">Input</dt>
                <dd className="text-professional-offwhite/90">{wf.input}</dd>
              </div>
              <div className="bg-black/40 rounded-lg p-4 border border-professional-midgrey/50">
                <dt className="font-semibold text-professional-yellow mb-1">What the System Does</dt>
                <dd className="text-professional-offwhite/90">{wf.automation}</dd>
              </div>
              <div className="bg-black/40 rounded-lg p-4 border border-professional-midgrey/50">
                <dt className="font-semibold text-professional-yellow mb-1">Built-In Guardrail</dt>
                <dd className="text-professional-silver">{wf.safeguard}</dd>
              </div>
              <div className="bg-black/40 rounded-lg p-4 border border-professional-midgrey/50">
                <dt className="font-semibold text-professional-yellow mb-1">Best Fit</dt>
                <dd className="text-professional-silver">{wf.fit}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>

    {/* Cloud APIs vs Private Local LLMs Table */}
    <section id="privacy" aria-labelledby="privacy-heading" className="py-10 scroll-mt-24">
      <div className="text-center mb-8">
        <h2
          id="privacy-heading"
          className="text-3xl sm:text-4xl font-bold text-white border-b-4 border-professional-yellow inline-block pb-2"
        >
          Cloud APIs vs. Private Local LLMs (Ollama)
        </h2>
        <p className="text-professional-silver mt-3 text-lg max-w-2xl mx-auto">
          Your privacy requirements dictate the architecture—not vendor lock-in. I build with both commercial
          zero-retention APIs and self-hosted local models.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-professional-midgrey/80 bg-professional-darkgrey/90 shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-black/70 border-b border-professional-midgrey">
              <th scope="col" className="p-4 text-sm font-bold uppercase tracking-wider text-professional-silver">
                Factor
              </th>
              <th scope="col" className="p-4 text-sm font-bold uppercase tracking-wider text-professional-yellow">
                Commercial Cloud APIs (OpenAI / Claude)
              </th>
              <th scope="col" className="p-4 text-sm font-bold uppercase tracking-wider text-professional-yellow">
                Private Local LLM (Ollama)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-professional-midgrey/50 text-sm sm:text-base">
            {deploymentRows.map((row) => (
              <tr key={row.criterion} className="hover:bg-black/30 transition-colors">
                <th scope="row" className="p-4 font-semibold text-white align-top whitespace-nowrap">
                  {row.criterion}
                </th>
                <td className="p-4 text-professional-offwhite/90 align-top">{row.cloud}</td>
                <td className="p-4 text-professional-offwhite/90 align-top">{row.local}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    {/* How a Pilot Works + Transparent Pricing */}
    <section id="process" aria-labelledby="process-heading" className="py-10 scroll-mt-24">
      <div className="text-center mb-8">
        <h2
          id="process-heading"
          className="text-3xl sm:text-4xl font-bold text-white border-b-4 border-professional-yellow inline-block pb-2"
        >
          How an AI Integration Project Works
        </h2>
        <p className="text-professional-silver mt-3 text-lg max-w-2xl mx-auto">
          Start small, verify ROI on one workflow, and avoid five-figure consulting retainers.
        </p>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {processSteps.map((step, i) => (
          <li
            key={step.title}
            className="rounded-xl bg-professional-darkgrey/90 border border-professional-midgrey/80 p-5"
          >
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-professional-yellow text-black font-bold text-lg mb-3">
              {i + 1}
            </span>
            <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
            <p className="text-sm sm:text-base text-professional-silver leading-relaxed">{step.body}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8 rounded-2xl bg-gradient-to-br from-professional-grey via-professional-darkgrey to-black border border-professional-yellow/35 p-6 sm:p-8 text-center">
        <h3 className="text-2xl font-bold text-professional-yellow">Straightforward Local Pricing</h3>
        <p className="mt-3 text-lg text-professional-offwhite/90 max-w-2xl mx-auto leading-relaxed">
          Discovery calls are always free. Focused AI pilots and custom automation builds are quoted either as a
          fixed-scope milestone or at{" "}
          <span className="font-bold text-white">{formatUSD(HOURLY_RATE)}/hour</span>, with clear deliverables
          agreed in writing before work begins.
        </p>
        <p className="mt-3 text-sm text-professional-silver">
          Looking for a managed small business website instead?{" "}
          <a href="/websites/" className="text-professional-yellow hover:underline font-semibold">
            See Website Plans (from $125/month) →
          </a>
        </p>
      </div>
    </section>

    {/* FAQs */}
    <section id="faq" aria-labelledby="ai-faq-heading" className="py-10 scroll-mt-24">
      <div className="text-center mb-8">
        <h2
          id="ai-faq-heading"
          className="text-3xl sm:text-4xl font-bold text-white border-b-4 border-professional-yellow inline-block pb-2"
        >
          AI Integration FAQs
        </h2>
      </div>
      <div className="space-y-3">
        {aiIntegrationFaqs.map((faq) => (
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

    {/* AI Intake Form */}
    <section id="ai-intake" aria-labelledby="ai-intake-heading" className="py-10 scroll-mt-24">
      <div className="text-center mb-8">
        <h2
          id="ai-intake-heading"
          className="text-3xl sm:text-4xl font-bold text-white border-b-4 border-professional-yellow inline-block pb-2"
        >
          Request a Free AI Workflow Audit
        </h2>
        <p className="text-lg text-professional-silver mt-3 max-w-2xl mx-auto">
          Tell me about the task eating up your team&apos;s week. I&apos;ll reply within one business day—or call
          directly at{" "}
          <a href="tel:+12562997002" className="text-professional-yellow hover:underline font-medium">
            (256) 299-7002
          </a>
          .
        </p>
      </div>
      <SchemaForm
        schema={aiIntakeForm}
        submitLabel="Request Free Workflow Audit"
        successMessage="I'll review your workflow details and reach out within one business day to schedule your free discovery call."
      />
    </section>
  </>
);

export default AiIntegrationPage;
