import { HOURLY_RATE, MINIMUM_TERM_MONTHS, formatUSD } from "../websites/plans.js";

// Single source of truth for on-page FAQs and FAQPage JSON-LD structured data.

export const homeFaqs = [
  {
    q: "What kinds of business problems can AI actually help with?",
    a: "The best first AI projects target repetitive, high-friction work: sorting and routing incoming inquiries or emails, extracting data from PDFs and forms into your existing software, answering routine customer or staff questions from your approved company documents, and drafting repeatable reports or follow-ups with human review.",
  },
  {
    q: "Do I have to replace my existing software to use AI automation?",
    a: "No. Practical AI integration connects to the tools you already rely on—your website, email, CRM, spreadsheets, or internal databases—rather than forcing your team onto a brand-new platform. If a simpler non-AI automation is the better fit, I will tell you up front.",
  },
  {
    q: "How do you keep our company data private when integrating AI?",
    a: "We define strict data boundaries before building anything. Depending on your needs, that means commercial API tiers with zero-data-retention policies, scoped access to only approved documents, human-in-the-loop approval steps, or running open-weight models locally on your own hardware (such as Ollama) so sensitive data never leaves your network.",
  },
  {
    q: "What is the difference between your AI integration work and your monthly website plans?",
    a: "Monthly website plans (starting at $199 setup and $125/month) are designed for small and local businesses that want a fast, custom-coded website hosted and maintained for one predictable price. AI integration, workflow automation, and custom software projects are scoped around a specific operational goal—starting with a focused pilot workflow so you can measure time saved before expanding.",
  },
  {
    q: "What areas of Alabama do you serve, and do you meet in person?",
    a: "I am based in Arab, Alabama and work with businesses throughout Marshall County (Arab, Guntersville, Albertville), Huntsville, Madison County, Cullman, Birmingham, and across North Alabama. I am happy to meet face-to-face locally or work remotely anywhere in the U.S.",
  },
  {
    q: "How do we get started on an AI or web project?",
    a: "Start with a free consultation by phone, email, or the contact form below. We walk through the bottleneck or website goal, confirm whether AI or custom software makes financial sense, and define a clear, low-risk first step with no pressure or jargon.",
  },
];

export const websitesFaqs = [
  {
    q: "Why a monthly plan instead of one big up-front price?",
    a: "You get a professional site without a large up-front bill, and it never goes stale. Hosting, security, updates, and your monthly edits are all covered by one predictable payment, with one local person to call.",
  },
  {
    q: "What counts as an edit?",
    a: `Updating text, swapping photos, changing hours or prices, adding a team member, posting a special, and similar small changes. New pages, redesigns, and new features are quoted separately at ${formatUSD(HOURLY_RATE)}/hour. Unused edit time doesn't roll over.`,
  },
  {
    q: "What if I need more than my monthly edit time?",
    a: `Extra time is billed at ${formatUSD(HOURLY_RATE)}/hour in 15-minute increments. I'll always tell you before starting anything that goes over your plan.`,
  },
  {
    q: `What happens after the ${MINIMUM_TERM_MONTHS}-month minimum?`,
    a: "Your plan continues month to month. You can cancel any time with 30 days' notice.",
  },
  {
    q: "Do I own my website?",
    a: "You always own your domain name and the content you provide: your text, photos, and logo. If you ever want to host it somewhere else, you can buy out the site's design and code at any time.",
  },
  {
    q: "Can I pay for the website up front instead?",
    a: `Yes. I can quote a one-time build at my ${formatUSD(HOURLY_RATE)}/hour rate, paired with a smaller monthly hosting plan. Just mention it in the form or during our consultation.`,
  },
  {
    q: "I already have a website. Can you replace it?",
    a: "Absolutely. I'll rebuild it on the same plans, move your domain over, and make sure your existing Google listing keeps pointing to the right place.",
  },
  {
    q: "Do you build or maintain WordPress sites?",
    a: "No. Every site I build is custom-coded, with no WordPress, page builders, or plugins. That means faster load times, far fewer security holes, and no plugin updates that break things. If you have a WordPress site today, I can replace it with a custom site, but I don't take over or maintain WordPress sites.",
  },
  {
    q: "Do you design logos?",
    a: "No, logo design isn't something I offer. If you already have a logo, I'll build the site around it. If you don't, I'll use a clean text version of your business name, and you can add a logo whenever you have one.",
  },
  {
    q: "Do you build online stores?",
    a: "Yes, but e-commerce is quoted separately because it depends on how many products you sell and how you handle shipping and payments. Tell me about it in the form.",
  },
];

export const aiIntegrationFaqs = [
  {
    q: "How much does an AI integration project typically cost?",
    a: `Every project starts with a free 30-minute discovery call to confirm ROI before you spend anything. Focused pilot integrations are billed either as a fixed-scope milestone or at ${formatUSD(HOURLY_RATE)}/hour, so small and mid-sized businesses can prove real time savings on one workflow before expanding.`,
  },
  {
    q: "When should a business run a private local LLM (Ollama) instead of OpenAI or Anthropic?",
    a: "Choose a local LLM on your own hardware when documents contain sensitive customer, financial, proprietary manufacturing, or defense-adjacent data that cannot leave your network, or when you have high-volume batch processing where per-token cloud costs add up. Commercial APIs with zero-data-retention terms are faster to launch when frontier reasoning quality matters most and cloud processing is acceptable.",
  },
  {
    q: "How do you prevent AI hallucinations in business workflows?",
    a: "Production AI systems should never rely on blind text generation. I combine strict document grounding (citing exact source passages), deterministic code validation against your database or business rules, structured JSON schemas, and human-in-the-loop review queues before anything is sent to customers or written to accounting systems.",
  },
  {
    q: "How long does a first AI workflow pilot take to build?",
    a: "A focused single-workflow pilot—such as automated lead triage, PDF/invoice extraction, or an internal SOP document assistant—typically takes 2 to 4 weeks from kickoff to testing with your team.",
  },
  {
    q: "What if our problem doesn't actually need AI?",
    a: "Many business bottlenecks are better solved with standard software automation, clean database scripts, or a better intake form—which are cheaper, faster, and 100% deterministic. If you don't need an LLM, I will tell you during the discovery call and help you build the simpler fix.",
  },
  {
    q: "Can you also help manufacturers with shop-floor computer vision or edge AI?",
    a: "Yes. My peer-reviewed ASME 2025 research evaluated running lightweight MobileNet and YOLO vision models on low-cost Raspberry Pi hardware for metal casting defect detection without cloud uploads. I can help small and mid-sized manufacturers evaluate practical edge AI and IoT monitoring.",
  },
];

export const aiGuideFaqs = [
  {
    q: "What is the best first AI project for a small business?",
    a: "Pick a task your team repeats at least 20 to 50 times a week that involves reading messy text (emails, PDFs, inquiry forms, manuals) and turning it into structured data or a draft response, where a human can review the output in seconds.",
  },
  {
    q: "Is ChatGPT Plus enough, or do we need custom AI integration?",
    a: "If one person occasionally drafts emails or summarizes notes, a $20/month chat subscription is plenty—don't pay for custom engineering. Custom integration only pays off when you want AI automatically connected to your inbox, website forms, CRM, PDFs, or internal database with consistent rules and auditability.",
  },
  {
    q: "Does using OpenAI or Claude APIs train their models on our business data?",
    a: "Commercial API tiers from OpenAI and Anthropic do not train on customer API data by default, unlike many consumer free plans. Even so, businesses with strict confidentiality rules can run open-weight models locally on their own machine via Ollama so data never leaves the building.",
  },
  {
    q: "How do I know if an AI project will actually save money?",
    a: "Run the 3-question ROI test: (1) How many staff hours per month does the task consume today? (2) Does the workflow tolerate a fast human check on edge cases? (3) Can a plain script or form solve 80% of it cheaper? If the time saved pays back the pilot build within 3 to 6 months, it is a strong candidate.",
  },
];

export const northAlabamaFaqs = [
  {
    q: "Where are you based, and how far do you travel for in-person meetings?",
    a: "I am based in Arab, Alabama (Marshall County) and regularly meet with business owners in person across Arab, Guntersville, Albertville, Boaz, Huntsville, Madison, Decatur, Cullman, and the Greater Birmingham area.",
  },
  {
    q: "Do I have to live in Marshall County or Huntsville to work with you?",
    a: "No. While most of my clients are in North and Central Alabama, I also work remotely with businesses across Alabama and the rest of the United States.",
  },
  {
    q: "Why hire a local North Alabama developer instead of a national agency or DIY builder?",
    a: "With a DIY builder you spend your own evenings fighting templates and SEO; with a national agency you often pay thousands up front and end up in a ticket queue. Working with a local developer means one accountable engineer who knows the North Alabama market, answers the phone, and builds fast custom-coded sites or practical AI tools tailored to how you actually operate.",
  },
  {
    q: "Can you help improve my Google visibility in Huntsville, Arab, or Guntersville?",
    a: "Yes. Every website I build includes clean technical local SEO (semantic HTML, structured data, fast Cloudflare hosting, mobile performance, and local keyword alignment), and the Growth website plan includes hands-on Google Business Profile setup and tune-up.",
  },
];
