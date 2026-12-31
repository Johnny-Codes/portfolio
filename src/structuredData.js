import { plans } from "./websites/plans.js";
import {
  homeFaqs,
  websitesFaqs,
  aiIntegrationFaqs,
  aiGuideFaqs,
  northAlabamaFaqs,
} from "./data/faqs.js";

const SITE_URL = "https://pauljohns.dev";

const areaServed = [
  {
    "@type": "City",
    name: "Arab",
    containedInPlace: { "@type": "State", name: "Alabama" },
  },
  {
    "@type": "City",
    name: "Guntersville",
    containedInPlace: { "@type": "State", name: "Alabama" },
  },
  {
    "@type": "City",
    name: "Albertville",
    containedInPlace: { "@type": "State", name: "Alabama" },
  },
  {
    "@type": "City",
    name: "Huntsville",
    containedInPlace: { "@type": "State", name: "Alabama" },
  },
  {
    "@type": "City",
    name: "Birmingham",
    containedInPlace: { "@type": "State", name: "Alabama" },
  },
  {
    "@type": "City",
    name: "Cullman",
    containedInPlace: { "@type": "State", name: "Alabama" },
  },
  {
    "@type": "AdministrativeArea",
    name: "Marshall County, Alabama",
  },
  {
    "@type": "AdministrativeArea",
    name: "Madison County, Alabama",
  },
  {
    "@type": "AdministrativeArea",
    name: "North Alabama",
  },
];

const postalAddress = {
  "@type": "PostalAddress",
  addressLocality: "Arab",
  addressRegion: "AL",
  postalCode: "35016",
  addressCountry: "US",
};

const sameAs = [
  "https://www.linkedin.com/in/pmjohns/",
  "https://github.com/johnny-codes",
  "https://www.youtube.com/@johnnysmakerspace",
  "https://www.whatsupmarshallcounty.com",
  "https://www.boltsnapbolt.com",
  "https://homesteadandtech.com/",
];

const personEntity = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Paul Johns",
  alternateName: "Paul M. Johns",
  jobTitle: "Web Developer & AI Integration Specialist",
  description:
    "Web developer, software engineer, ASME-published edge AI researcher, and U.S. Army Special Operations veteran based in Arab, Alabama.",
  url: `${SITE_URL}/`,
  email: "mailto:johnspaulm@gmail.com",
  telephone: "+1-256-299-7002",
  address: postalAddress,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Alabama in Huntsville",
    sameAs: "https://www.uah.edu/",
  },
  knowsAbout: [
    "Business AI Integration",
    "AI Workflow Automation",
    "Local LLM Deployment (Ollama)",
    "OpenAI API",
    "Anthropic API",
    "Computer Vision & Edge AI",
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "Django",
    "Node.js",
    "PostgreSQL",
    "SQLite",
    "Docker",
    "Custom Web Development",
    "Local SEO",
    "Stripe E-commerce Integration",
  ],
  sameAs,
};

const businessEntity = {
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: "Paul Johns Business AI Integration & Web Development",
  alternateName: "Paul Johns Web Development & AI Solutions",
  description:
    "Practical AI integration, workflow automation, and custom-coded small business websites for businesses in Arab, Huntsville, Birmingham, Guntersville, and North Alabama.",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/images/og-home.png`,
  logo: `${SITE_URL}/favicon-512x512.png`,
  telephone: "+1-256-299-7002",
  email: "mailto:johnspaulm@gmail.com",
  founder: { "@id": `${SITE_URL}/#person` },
  address: postalAddress,
  geo: {
    "@type": "GeoCoordinates",
    latitude: 34.3181,
    longitude: -86.4958,
  },
  areaServed,
  priceRange: "$$",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-256-299-7002",
    email: "johnspaulm@gmail.com",
    contactType: "customer service",
    areaServed: "US-AL",
    availableLanguage: "English",
  },
  serviceType: [
    "Business AI Integration",
    "AI Workflow Automation",
    "AI Assistant Development",
    "AI Customer Support Integration",
    "Document Processing Automation",
    "Local LLM Deployment",
    "Business Process Automation",
    "Custom Software Development",
    "Small Business Website Design",
    "Web Development",
    "E-commerce Development",
    "Local SEO",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AI Integration & Web Development Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Business AI Integration & Workflow Automation",
          url: `${SITE_URL}/ai-integration/`,
          description:
            "Connect AI assistants, document processing, local LLMs, and customer inquiry tools to your existing business systems with clear data boundaries and human review.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Small Business Website Design & Hosting",
          url: `${SITE_URL}/websites/`,
          description:
            "Custom-coded responsive websites hosted on Cloudflare and maintained by a local developer for one monthly price (setup from $199, then from $125/month).",
        },
      },
    ],
  },
  sameAs,
};

const websiteEntity = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "Paul Johns",
  description:
    "Business AI integration, workflow automation, custom web development, and peer-reviewed edge AI research by Paul Johns in Arab, Alabama.",
  publisher: { "@id": `${SITE_URL}/#business` },
  inLanguage: "en-US",
};

const scholarlyArticleEntity = {
  "@type": "ScholarlyArticle",
  "@id": `${SITE_URL}/#asme-paper`,
  headline: "AIM-E: AI-Driven Inspection for Manufacturing on the Edge",
  identifier: "DETC2025-166356",
  datePublished: "2025-08-17",
  url: "https://asmedigitalcollection.asme.org/IDETC-CIE/proceedings-abstract/IDETC-CIE2025/89206/1225761",
  author: [
    { "@type": "Person", name: "Cheng Chen" },
    { "@id": `${SITE_URL}/#person` },
  ],
  isPartOf: {
    "@type": "PublicationEvent",
    name: "ASME 2025 International Design Engineering Technical Conferences and Computers and Information in Engineering Conference (IDETC/CIE 2025)",
    location: { "@type": "Place", name: "Anaheim, CA" },
  },
  keywords: [
    "Defect Detection",
    "Computer Vision",
    "Edge Computing",
    "CNNs",
    "MobileNet",
    "YOLO",
    "Raspberry Pi",
  ],
};

const buildFaqEntity = (id, faqs) => ({
  "@type": "FAQPage",
  "@id": id,
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
});

const buildBreadcrumb = (id, items) => ({
  "@type": "BreadcrumbList",
  "@id": id,
  itemListElement: items.map((item, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: item.name,
    item: item.url,
  })),
});

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    websiteEntity,
    personEntity,
    businessEntity,
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: "Business AI Integration & Web Development | Paul Johns, Alabama",
      description:
        "Practical AI integration, workflow automation, and custom web development for businesses in Arab, Huntsville, Birmingham, and North Alabama.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      mainEntity: { "@id": `${SITE_URL}/#business` },
      primaryImageOfPage: `${SITE_URL}/images/og-home.png`,
      dateModified: "2026-12-30",
      inLanguage: "en-US",
    },
    scholarlyArticleEntity,
    buildFaqEntity(`${SITE_URL}/#faq`, homeFaqs),
  ],
};

export const websitesStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    websiteEntity,
    personEntity,
    businessEntity,
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/websites/#webpage`,
      url: `${SITE_URL}/websites/`,
      name: "Small Business Website Design & Hosting | North Alabama | Paul Johns",
      description:
        "Small business websites for Arab, Guntersville, Huntsville, Birmingham and North Alabama. Designed, hosted and maintained by a local developer for one monthly price. Setup from $199, then from $125/month.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/websites/#service` },
      breadcrumb: { "@id": `${SITE_URL}/websites/#breadcrumb` },
      primaryImageOfPage: `${SITE_URL}/images/og-websites.png`,
      dateModified: "2026-12-30",
      inLanguage: "en-US",
    },
    buildBreadcrumb(`${SITE_URL}/websites/#breadcrumb`, [
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Small Business Website Plans", url: `${SITE_URL}/websites/` },
    ]),
    {
      "@type": "Service",
      "@id": `${SITE_URL}/websites/#service`,
      name: "Small Business Website Design & Hosting",
      serviceType: "Website Design",
      url: `${SITE_URL}/websites/`,
      image: `${SITE_URL}/images/og-websites.png`,
      description:
        "Custom-coded websites for small and local businesses in North Alabama, designed, hosted on Cloudflare, and maintained by a local developer for one monthly price.",
      provider: { "@id": `${SITE_URL}/#business` },
      areaServed,
      offers: plans.map((plan) => ({
        "@type": "Offer",
        name: `${plan.name} Website Plan`,
        description: `${plan.tagline} Includes up to ${plan.pages} pages and ${plan.editMinutes} minutes of edits per month.`,
        priceCurrency: "USD",
        price: plan.monthly,
        url: `${SITE_URL}/websites/#plans`,
        availability: "https://schema.org/InStock",
        priceSpecification: [
          {
            "@type": "UnitPriceSpecification",
            name: "Monthly fee",
            price: plan.monthly,
            priceCurrency: "USD",
            unitCode: "MON",
          },
          {
            "@type": "UnitPriceSpecification",
            name: "One-time setup fee",
            price: plan.setupFee,
            priceCurrency: "USD",
          },
        ],
      })),
    },
    buildFaqEntity(`${SITE_URL}/websites/#faq`, websitesFaqs),
  ],
};

export const aiIntegrationStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    websiteEntity,
    personEntity,
    businessEntity,
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/ai-integration/#webpage`,
      url: `${SITE_URL}/ai-integration/`,
      name: "Business AI Integration & Workflow Automation | North Alabama | Paul Johns",
      description:
        "Practical AI workflow automation, private document assistants, form extraction, and local LLMs (Ollama) for businesses in Huntsville, Arab, Birmingham, and North Alabama.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/ai-integration/#service` },
      breadcrumb: { "@id": `${SITE_URL}/ai-integration/#breadcrumb` },
      primaryImageOfPage: `${SITE_URL}/images/og-ai-integration.png`,
      dateModified: "2026-12-30",
      inLanguage: "en-US",
    },
    buildBreadcrumb(`${SITE_URL}/ai-integration/#breadcrumb`, [
      { name: "Home", url: `${SITE_URL}/` },
      { name: "AI Integration & Workflow Automation", url: `${SITE_URL}/ai-integration/` },
    ]),
    {
      "@type": "Service",
      "@id": `${SITE_URL}/ai-integration/#service`,
      name: "Business AI Integration & Workflow Automation",
      serviceType: [
        "Business AI Integration",
        "AI Workflow Automation",
        "Local LLM Deployment",
        "Document Processing Automation",
        "Edge AI Consulting",
      ],
      url: `${SITE_URL}/ai-integration/`,
      image: `${SITE_URL}/images/og-ai-integration.png`,
      description:
        "Focused AI workflow automation, private company document assistants, PDF/invoice data extraction, and local LLM (Ollama) deployment for small and mid-sized businesses in North Alabama.",
      provider: { "@id": `${SITE_URL}/#business` },
      areaServed,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AI Integration Workflows",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Lead Intake, Triage & Routing Automation" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Private Company Document & SOP Assistant" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "PDF, Invoice & Form Data Extraction" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Customer Inquiry Drafting & Triage" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Shop-Floor Edge AI & Computer Vision" } },
        ],
      },
    },
    scholarlyArticleEntity,
    buildFaqEntity(`${SITE_URL}/ai-integration/#faq`, aiIntegrationFaqs),
  ],
};

export const aiGuideStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    websiteEntity,
    personEntity,
    businessEntity,
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/guides/ai-for-alabama-businesses/#webpage`,
      url: `${SITE_URL}/guides/ai-for-alabama-businesses/`,
      name: "How Alabama Small Businesses Actually Use AI (Without the Hype)",
      description:
        "A practical engineering guide to AI for small and mid-sized businesses in North Alabama: the 3-question ROI test, industry use cases, cloud vs. private local LLMs, and 5 signs NOT to use AI.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/guides/ai-for-alabama-businesses/#article` },
      breadcrumb: { "@id": `${SITE_URL}/guides/ai-for-alabama-businesses/#breadcrumb` },
      primaryImageOfPage: `${SITE_URL}/images/og-ai-guide.png`,
      dateModified: "2026-12-30",
      inLanguage: "en-US",
    },
    buildBreadcrumb(`${SITE_URL}/guides/ai-for-alabama-businesses/#breadcrumb`, [
      { name: "Home", url: `${SITE_URL}/` },
      { name: "AI Integration", url: `${SITE_URL}/ai-integration/` },
      {
        name: "How Alabama Small Businesses Actually Use AI",
        url: `${SITE_URL}/guides/ai-for-alabama-businesses/`,
      },
    ]),
    {
      "@type": "TechArticle",
      "@id": `${SITE_URL}/guides/ai-for-alabama-businesses/#article`,
      headline: "How Small & Mid-Sized Alabama Businesses Actually Use AI (Without the Hype)",
      description:
        "An engineer's field guide to evaluating business AI: the 3-question ROI test, real use cases for trades, manufacturing, and local offices, cloud vs. local Ollama privacy trade-offs, and 5 signs you should skip AI.",
      image: `${SITE_URL}/images/og-ai-guide.png`,
      author: { "@id": `${SITE_URL}/#person` },
      publisher: { "@id": `${SITE_URL}/#business` },
      mainEntityOfPage: { "@id": `${SITE_URL}/guides/ai-for-alabama-businesses/#webpage` },
      datePublished: "2026-12-30",
      dateModified: "2026-12-30",
      inLanguage: "en-US",
      keywords: [
        "small business AI Alabama",
        "AI workflow automation North Alabama",
        "local LLM Ollama for business",
        "private business AI assistant",
        "manufacturing edge AI",
        "when not to use AI",
      ],
    },
    buildFaqEntity(`${SITE_URL}/guides/ai-for-alabama-businesses/#faq`, aiGuideFaqs),
  ],
};

export const northAlabamaStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    websiteEntity,
    personEntity,
    businessEntity,
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/north-alabama/#webpage`,
      url: `${SITE_URL}/north-alabama/`,
      name: "Local Web Developer & AI Consultant for North Alabama | Arab, Huntsville & Birmingham",
      description:
        "Based in Arab, AL — custom small business websites, AI workflow automation, and software engineering across Marshall County, Guntersville, Huntsville, Cullman, and Birmingham.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      mainEntity: { "@id": `${SITE_URL}/#business` },
      breadcrumb: { "@id": `${SITE_URL}/north-alabama/#breadcrumb` },
      primaryImageOfPage: `${SITE_URL}/images/og-north-alabama.png`,
      dateModified: "2026-12-30",
      inLanguage: "en-US",
    },
    buildBreadcrumb(`${SITE_URL}/north-alabama/#breadcrumb`, [
      { name: "Home", url: `${SITE_URL}/` },
      { name: "North Alabama Service Area", url: `${SITE_URL}/north-alabama/` },
    ]),
    buildFaqEntity(`${SITE_URL}/north-alabama/#faq`, northAlabamaFaqs),
  ],
};

const structuredDataByPage = {
  home: structuredData,
  websites: websitesStructuredData,
  "ai-integration": aiIntegrationStructuredData,
  "ai-guide": aiGuideStructuredData,
  "north-alabama": northAlabamaStructuredData,
};

export function getStructuredData(page) {
  return structuredDataByPage[page] ?? structuredData;
}
