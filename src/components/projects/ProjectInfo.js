const projects = [
  {
    id: 0,
    title: "What's Up Marshall County",
    description: "A comprehensive business and event directory platform connecting the Marshall County, Alabama community with local businesses in Arab, Guntersville, Albertville, and surrounding areas. Features include business listings, event management, and community engagement tools.",
    technologies: [
      "python",
      "django",
      "htmx",
      "alpinejs",
      "digitalocean",
      "docker",
      "postgresql"
    ],
    website: "https://www.whatsupmarshallcounty.com",
    image: "/images/whats-up-marshall-county.jpg",
    alt: "What's Up Marshall County local events and business directory"
  },
  {
    id: 4,
    title: "BoltSnapBolt - Magic: The Gathering Hub",
    description:
      "A Magic: The Gathering site where players look up any card to see what answers it, what it beats, which cards it's played with in tournaments, and its daily price history. Celery jobs import card data from Scryfall and decklists from TopDeck.gg and Magic Online, label each deck's archetype, and build a network of cards that are played together. A local LLM (Ollama) suggests how cards interact, code checks its claims against each card's exact stats, and players confirm or reject the results. It also has a deck builder that enforces each format's rules, card collections with value tracking and a card scanner, per-format ratings with threaded comments, and a studio that turns blog articles into YouTube Shorts with Gemini. The front end is server-rendered Next.js for SEO, with a Django and Wagtail CMS and API behind it, deployed as Docker images to a DigitalOcean droplet by a CI/CD pipeline.",
    website: "https://www.boltsnapbolt.com",
    image: "/images/boltsnapbolt.jpg",
    alt: "BoltSnapBolt Magic: The Gathering card search home page",
    technologies: [
      "python",
      "django",
      "wagtail",
      "nextjs",
      "react",
      "typescript",
      "tailwindcss",
      "postgresql",
      "celery",
      "redis",
      "ollama",
      "gemini",
      "docker",
      "digitalocean",
    ],
  },
  {
    id: 5,
    title: "Fluency Through Fables - Spanish Learning Platform",
    description:
      "A live language-learning site, Spanish so far, with 225 graded short stories that progress from toddler-level sentences to conversation, 185 CEFR-leveled vocabulary lessons from A1 to C2 with quizzes, and conjugation tables for 966 verbs. Readers tap any word in a story to see its meaning and which verb form it is, listen to passages narrated by text-to-speech voices recorded on a local GPU, and save words to a spaced-repetition daily review or their own flashcard sets. Stories also print as writing-practice sheets and answer keys. Readers share answers to practice questions and correct each other in a community built to be safe for all ages, with an age screen, content filters, flagging, and an admin moderation queue. Chispa, the site's puppy mascot, cheers readers on during quizzes, stars in his own story series, and replies to unanswered posts with corrections drafted by a local LLM (Ollama) that an admin reviews before posting. Since the stories, lessons and verbs are AI-generated, every one has a report-a-mistake button that feeds an admin review queue. It also has an admin dashboard, an A/B-tested Stripe support link, and support for adding more languages. It runs on Node.js with its built-in SQLite and no third-party runtime packages, in Docker with nightly backups, and has structured data and llms.txt for search and AI answer engines.",
    image: "/images/fluency-through-fables.jpg",
    alt: "Fluency Through Fables home page: A little story. A lot of possibility.",
    technologies: ["nodejs", "sqlite", "ollama", "stripe", "docker"],
  },
  {
    id: 1,
    title: "IoT Digital Twin & Industrial Automation",
    description: "Advanced IoT network implementation utilizing ESP32 microcontrollers and Raspberry Pi devices to create a digital twin of manufacturing operations. Demonstrates expertise in hardware integration, data collection, and real-time monitoring systems applicable to business automation and Industry 4.0 solutions.",
    technologies: [
      "python",
    ]
  },
  {
    id: 2,
    title: "coINventory - Business Management System",
    description:
      "Full-stack inventory management and invoicing platform with integrated Stripe payment processing. Features include real-time inventory tracking, automated invoicing, and secure payment gateway integration. Perfect example of custom business automation solutions tailored to specific industry needs.",
    technologies: [
      "python",
      "django",
      "postgresql",
      "vite",
      "react",
      "stripe",
      "tailwindcss",
    ],
    youtube: "",
    image: "",
    alt: "coINventory logo",
    website: "",
    github: "",
  },
  {
    id: 3,
    title: "Homestead & Tech",
    description:
      "A personal project bringing together programming, gardening, and practical technology for homesteading. Homestead & Tech explores open-source smart-farm ideas, Raspberry Pi automation, and sustainable living in Alabama.",
    technologies: [],
    website: "https://homesteadandtech.com/",
    youtube: "https://www.youtube.com/@homesteadandtech",
  },
  // {
  //   id: 3,
  //   title: "AI-Powered Campaign Management System",
  //   description:
  //     "Sophisticated content management platform for collaborative storytelling and campaign coordination. Demonstrates complex database relationships, user role management, and multi-entity data handling. Showcases ability to build comprehensive admin systems with RESTful API architecture applicable to business content management needs.",
  //   technologies: ["python", "fastapi", "postgresql"],
  //   youtube: "https://youtu.be/fXpeTJha9Nw",
  //   image: "",
  //   alt: "Campaign Management System",
  //   website: "",
  //   github: "https://github.com/Johnny-Codes/dnd-dm-assistant",
  // },
  // {
  //   id: 4,
  //   title: "IntelliCram - AI-Powered Learning Platform",
  //   description:
  //     "AI-integrated study platform showcasing advanced implementation of GPT-based content generation and personalized learning algorithms. Features intelligent flashcard generation, adaptive quizzing, and AI-curated study materials. Demonstrates expertise in OpenAI API integration and building AI-powered features that deliver real value to users.",
  //   technologies: [
  //     "python",
  //     "fastapi",
  //     "react",
  //     "vite",
  //     "postgresql",
  //     "tailwindcss",
  //   ],
  //   youtube: "",
  //   image: "https://main--intellicram.netlify.app/assets/HomePageText-19f5a868.png",
  //   alt: "IntelliCram AI Learning Platform",
  //   website: "https://main--Intellicram.netlify.app/",
  //   github: "",
  // },
];

export default projects;
