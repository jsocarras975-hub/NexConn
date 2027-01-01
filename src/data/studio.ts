// N3xUs Konc3pt'z studio content — the single source of truth for the
// merged site's marketing pages. Ported from the studio site
// (nexcon-psi.vercel.app) on 2026-11-23. Prices are the catalog prices as
// shown on the studio site's services index + detail pages.
//
// PRICE (resolved by Juan, 2026-11-23): the landing page is $150, final.
// All catalog prices are final prices, not "starting at". The old site
// disagreed with itself ($175 on the services pages, $250 in the pipeline /
// FAQ / older catalog); $150 supersedes both.

export const STUDIO = {
  name: "N3xUs Konc3pt'z",
  founder: "Juan Socarras",
  role: "Founder & Principal",
  location: "South Texas",
  email: "studio@n3xuskonc3ptz.com",
  emailJuan: "j.socarras@n3xuskonc3ptz.com",
  phone: "210-275-1837",
  phoneHref: "tel:+12102751837",
  whatsapp: "https://wa.me/12102751837",
  telegram: "https://t.me/N3xUsKonc3ptzOfficial",
  facebook: "https://www.facebook.com/profile.php?id=61597111826579",
  hours: "Mon–Fri 09:00–18:00",
  timezone: "America/Chicago",
  firstResponse: "24h on weekdays",
  rating: "5.0/5 (2 reviews)",
  priceRange: "$$",
  tagline: "Design. Development. Deployment.",
  metaDescription:
    "South Texas digital studio for custom websites, apps, Discord and Telegram bots, SEO, and managed hosting. Design, development, and deployment from one desk.",
};

export type ServiceGroup = "Build" | "Automate" | "Host" | "Amplify";

export type Service = {
  slug: string;
  name: string;
  group: ServiceGroup;
  price: string;
  pitch: string;
  deliverables: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "web-development",
    name: "Web Development",
    group: "Build",
    price: "$675",
    pitch:
      "Full-stack engineering for products that have to ship, scale, and stay maintainable. React and Node on the surface; Postgres, auth, and APIs underneath. We design the architecture before we write the first route.",
    deliverables: [
      "Full-stack application architecture",
      "API integration and custom endpoints",
      "Database modeling and migrations",
      "Auth, roles, and session handling",
      "Performance budgets and Core Web Vitals",
      "Handoff docs and deployment runbook",
    ],
  },
  {
    slug: "web-design",
    name: "Web Design",
    group: "Build",
    price: "$375",
    pitch:
      "Interface design with the restraint of print and the precision of product. We start with type, surface, and a single accent — then build pages that convert without looking like every other agency site.",
    deliverables: [
      "UI/UX for marketing or product surfaces",
      "Wireframes through high-fidelity screens",
      "Brand integration and type pairing",
      "Component inventory for engineering",
      "Mobile-first layouts",
      "Motion spec (subtle, interruptible)",
    ],
  },
  {
    slug: "responsive-web-design",
    name: "Responsive Web Design",
    group: "Build",
    price: "$500",
    pitch:
      "Reflow, not shrink. We rebuild layouts so type, hit targets, and media behave at 390px first, then up. Cross-browser checks included — Safari, Chrome, Firefox.",
    deliverables: [
      "Mobile-first layout pass",
      "Fluid type and spacing",
      "Cross-browser testing",
      "Touch target audit (44px)",
      "Overflow and orientation fixes",
      "Image and media srcset strategy",
    ],
  },
  {
    slug: "landing-page",
    name: "Landing Page",
    group: "Build",
    price: "$150",
    pitch:
      "A single, tightly written surface with a clear offer, proof, and a form that actually submits. Copy, layout, and tracking in one pass — no carousel of distractions.",
    deliverables: [
      "Offer architecture and copy",
      "Lead capture form",
      "A/B-ready section structure",
      "Analytics and conversion events",
      "Fast load, no junk scripts",
      "Mobile-first layout",
    ],
  },
  {
    slug: "website-work",
    name: "Website Work",
    group: "Build",
    price: "$100",
    pitch:
      "A scoped block of engineering time for sites that are already live. Security updates, content swaps, speed work, or the thing you've been ignoring. Unused time does not roll — we use the three hours.",
    deliverables: [
      "Security and dependency updates",
      "Content and layout edits",
      "Performance passes",
      "Bug isolation and fix",
      "Backup before we touch production",
      "Written summary of what changed",
    ],
  },
  {
    slug: "api-development",
    name: "API Development",
    group: "Build",
    price: "$100",
    pitch:
      "Contracts first: resources, auth, rate limits, errors. Then implementation with tests and docs so the next engineer — including future-you — does not have to reverse-engineer a black box.",
    deliverables: [
      "REST or GraphQL design",
      "Token and session authentication",
      "Rate limiting and abuse controls",
      "Versioning strategy",
      "OpenAPI or schema docs",
      "Staging environment",
    ],
  },
  {
    slug: "native-android-app-development",
    name: "Native Android App Development",
    group: "Build",
    price: "$300",
    pitch:
      "A real native app for your business — not a website in a wrapper. Ordering, booking, loyalty, or a tool your crew actually uses, built with the Android SDK and signed, ready to install. This is the same bench that built SuperFiles and RemotePhone.",
    deliverables: [
      "Native Android build — no web wrappers",
      "Screens designed around your workflow",
      "Local database and offline storage",
      "Account sign-in and push notifications",
      "Signed release APK, ready to install",
      "Google Play submission support and source handoff",
    ],
  },
  {
    slug: "discord-bots",
    name: "Custom Discord Bots",
    group: "Automate",
    price: "$50",
    pitch:
      "A bot is a product. We spec commands, permissions, and failure modes, then ship Discord.js with a real database. Optional AI for support or onboarding. Hosting is separate if you want us to run it.",
    deliverables: [
      "Slash commands and permissions",
      "Moderation and logging",
      "Economy / XP systems",
      "Music or media queues",
      "AI integration where it earns its keep",
      "Admin dashboard or config channel",
    ],
  },
  {
    slug: "telegram-bots",
    name: "Custom Telegram Bots",
    group: "Automate",
    price: "$50",
    pitch:
      "Telegram is where a lot of communities and shops actually live. We build bots that manage groups, take payments, and talk to your other systems — without the 3 a.m. 'bot is down' message.",
    deliverables: [
      "Group management and anti-spam",
      "Automated replies and menus",
      "Payment gateway hooks",
      "API integration",
      "Broadcast and digest jobs",
      "Logging and admin commands",
    ],
  },
  {
    slug: "premium-managed-bot-hosting",
    name: "Managed Bot Hosting",
    group: "Host",
    price: "$9.99/mo",
    pitch:
      "Bots are not websites. They need a persistent socket, isolated RAM, and a process supervisor that comes back up without you. We run Discord and Telegram workloads on dedicated resources with token-safe config and daily state backups.",
    deliverables: [
      "Isolated CPU and memory",
      "Low-latency process placement",
      "Automatic restart on crash",
      "Encrypted token storage",
      "Daily state / database snapshots",
      "Uptime watch and incident notes",
    ],
  },
  {
    slug: "premium-managed-cloud-hosting",
    name: "Managed Cloud Hosting",
    group: "Host",
    price: "$19.99/mo",
    pitch:
      "We take the box, the TLS, the backups, and the updates. Global CDN in front, daily snapshots behind, firewall and patch cadence in between. Built for the sites and apps we design — or for ones you already have.",
    deliverables: [
      "CDN and aggressive cache policy",
      "TLS, firewall, and patch cadence",
      "Daily snapshots with rollback",
      "Uptime monitoring",
      "Core updates and performance tuning",
      "Incident response during business hours+",
    ],
  },
  {
    slug: "seo",
    name: "Search Engine Optimization",
    group: "Amplify",
    price: "$150",
    pitch:
      "Crawl health, titles, internals, and a keyword map tied to pages you can ship. We do not sell a thousand backlinks. We make the site make sense to Google and to the person who lands.",
    deliverables: [
      "Keyword and intent map",
      "On-page titles, metas, headings",
      "Internal linking and IA",
      "Technical crawl fixes",
      "Schema where it is honest",
      "90-day measurement plan",
    ],
  },
  {
    slug: "internet-marketing",
    name: "Internet Marketing",
    group: "Amplify",
    price: "$150",
    pitch:
      "Strategy, creative, and tracking in one loop. PPC, landing alignment, and conversion events so you can see what the spend did — not a vanity dashboard.",
    deliverables: [
      "Campaign strategy",
      "PPC setup and structure",
      "Creative and offer alignment",
      "Conversion tracking",
      "Weekly pulse notes",
      "Kill / scale rules",
    ],
  },
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    group: "Amplify",
    price: "$250",
    pitch:
      "We pick the two surfaces that matter, write a month of posts, and set the measurement. Discord and Telegram-native if that is where your people are — not a generic grid.",
    deliverables: [
      "Channel and cadence plan",
      "30-day content set",
      "Community playbook",
      "Profile and bio pass",
      "UTM and tracking",
      "Handoff calendar",
    ],
  },
  {
    slug: "photography-videography",
    name: "Photography & Videography",
    group: "Amplify",
    price: "$150",
    pitch:
      "Product, space, and team coverage with a post pipeline. We shoot for the layouts we already designed so crops, contrast, and color actually fit.",
    deliverables: [
      "Product or space stills",
      "Short-form brand video",
      "Color and retouch",
      "Web-sized exports",
      "Usage-cleared files",
      "Optional on-site direction",
    ],
  },
];

export const SERVICE_GROUPS: { name: ServiceGroup; blurb: string }[] = [
  { name: "Build", blurb: "Sites, apps, and APIs — the thing itself." },
  { name: "Automate", blurb: "Bots that do the repetitive jobs." },
  { name: "Host", blurb: "We run it, patch it, and watch it." },
  { name: "Amplify", blurb: "Get found, get read, get the lead." },
];

export type Work = {
  slug: string;
  title: string;
  type: string;
  client: string;
  year: string;
  duration: string;
  stack: string;
  image: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
};

export const WORK: Work[] = [
  {
    slug: "elite-crete-systems-south-tx-web-platform",
    title: "Elite Crete Systems South Texas",
    type: "Web Systems",
    client: "Elite Crete Systems — Texas South",
    year: "2025",
    duration: "6 weeks",
    stack: "React / Node.js / Express",
    image: "/images/work-crete.jpg",
    summary:
      "A contractor-facing web platform for high-performance flooring in South Texas — specs, locales, and a path from inquiry to job.",
    problem:
      "Decorative and industrial flooring is sold on trust and samples, but the digital presence was a brochure that did not help a GC or property owner take the next step. Specs were scattered. Contact dropped into a void.",
    approach:
      "We rebuilt the surface as a working platform: systems and use-cases (kitchens, hangars, showrooms) as first-class routes, a cleaner inquiry flow, and a stack a local operator can actually update. Dark, material-led photography instead of clipart concrete.",
    outcome:
      "A site that reads like the product — dense, engineered, specific. Inquiries route with context (use-case, location, timeline) instead of a blank form.",
  },
  {
    slug: "nexus-moderation-bot",
    title: "Nexus Moderation & Economy",
    type: "Bots Systems",
    client: "N3xUs Studio",
    year: "2025",
    duration: "Ongoing product",
    stack: "Discord.js / PostgreSQL / Node API",
    image: "/images/work-host.jpg",
    summary:
      "A Discord bot that does two jobs well: keep the room clean, and give the economy enough depth that people stay.",
    problem:
      "Most public bots are a pile of commands with no memory. Communities outgrow them the moment they need custom roles, ledgers, or moderation that understands their rules.",
    approach:
      "Postgres for the ledger and cases. Slash commands with real permission trees. Moderation that logs, expires, and can be appealed. Economy with sinks so inflation does not eat the server in a month.",
    outcome:
      "The studio's reference bot — the same skeleton we fork for client servers. Deployed as a product, not a weekend script.",
  },
  {
    slug: "wicked-smokes",
    title: "Wicked Smokes",
    type: "Web Brand",
    client: "Wicked Smokes",
    year: "2026",
    duration: "3 weeks",
    stack: "React 19 / TypeScript",
    image: "/images/work-smokes.jpg",
    summary:
      "A retail surface for a smoke shop that needed to feel adult — dark glass, steel, no neon carnival.",
    problem:
      "The category defaults to loud. The shop wanted a presence that looked like the counter: matte, specific, easy to scan on a phone between errands.",
    approach:
      "React 19 storefront with a tight catalog, location/hours, and a visual system sampled from the actual fixtures. Type and contrast first; decoration last.",
    outcome:
      "A site that matches the room. Catalog and visit info without the template smell.",
  },
  {
    slug: "zenith-automation",
    title: "Zenith Automation",
    type: "Systems Web",
    client: "—",
    year: "2025",
    duration: "—",
    stack: "Node.js / REST / Workers",
    image: "/images/work-zenith.jpg",
    summary:
      "An operations layer for teams drowning in copy-paste between tools.",
    problem:
      "Quotes, follow-ups, and status lived in three chats and a spreadsheet. Nothing had a source of truth.",
    approach:
      "A small API and worker set that watches the tools they already use, then writes a single timeline. No new 'platform' to log into unless they want it.",
    outcome:
      "Handoffs stopped falling on the floor. The dashboard is a byproduct — the jobs are the product.",
  },
  {
    slug: "crypto-pulse",
    title: "Crypto Pulse",
    type: "Web Systems",
    client: "Studio R&D",
    year: "2025",
    duration: "R&D sprint",
    stack: "React / WebSockets / Node",
    image: "/images/work-pulse.jpg",
    summary:
      "A market pulse board: few numbers, honest latency, no casino chrome.",
    problem:
      "Crypto UIs scream. We wanted a terminal that a tired operator could read.",
    approach:
      "Live ticks over a socket, tabular figures, muted status. No token logos as decoration. Alerts as a list, not confetti.",
    outcome:
      "An internal board we still use when we need a read, and a pattern we reuse for any live ops surface.",
  },
  {
    slug: "galactic-nights",
    title: "Galactic Nights",
    type: "Web Brand",
    client: "Galactic Nights",
    year: "2025",
    duration: "2 weeks",
    stack: "React / CMS",
    image: "/images/work-nights.jpg",
    summary:
      "Event identity and a night-of site: lineup, tickets, where to stand.",
    problem:
      "The night had a name. The internet had a Facebook event and a JPEG.",
    approach:
      "A single scrolling night: type as the identity, a quiet city photograph, ticket and lineup as the only jobs of the page.",
    outcome:
      "Something you can send in a text that still looks like a poster when it opens.",
  },
  {
    slug: "neon-galactic-nights",
    title: "Neon Galactic Nights",
    type: "Web Brand",
    client: "Galactic Nights",
    year: "2026",
    duration: "3 weeks",
    stack: "React / Motion",
    image: "/images/work-neon-nights.jpg",
    summary:
      "The follow-up season: a tighter identity system and a page that can host a series, not one date.",
    problem:
      "One-off event pages rot. The series needed a home that could take the next date without a rebuild.",
    approach:
      "A season wrapper, archived nights, and a motion language that stays in the type — no particle soup.",
    outcome:
      "A living series page. Adding a date is content, not a project.",
  },
  {
    slug: "n3xus-konc3pt-z",
    title: "N3xUs Konc3pt'z",
    type: "Web Brand Systems",
    client: "This studio",
    year: "2026",
    duration: "Rebuild",
    stack: "React 19 / TanStack Start / TypeScript",
    image: "/images/hero-studio.jpg",
    summary:
      "The house site. Rebuilt from a zero-stat template into a working studio operating system.",
    problem:
      "The previous site claimed a cyberpunk aesthetic and then published 0 projects, 0 bots, and 0% satisfaction. Inner pages were thin. Copy repeated itself. Emoji stood in for a design system.",
    approach:
      "A real content model, honest work, a brief builder, a store, and a support desk. Dark, typographic, no neon. The 3 D's stay — the execution changes.",
    outcome:
      "The site you are on. Use it as the proof.",
  },
];

export type StoreProduct = {
  slug: string;
  name: string;
  priceCents: number;
  stack: string;
  summary: string;
  includes: string[];
};

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    slug: "advanced-discord-economy-bot-template",
    name: "Discord Economy Bot Template",
    priceCents: 2499,
    stack: "Discord.js · PostgreSQL · Node",
    summary:
      "The same Postgres-backed pattern we use on client servers, stripped of private branding. Slash commands, a currency with sinks, inventory, and a moderation-safe admin surface. You bring the token and the rules.",
    includes: [
      "Discord.js source",
      "Postgres schema + seed",
      "Economy, shop, and job modules",
      "Admin commands and config",
      "Deploy notes for a VPS or our hosting",
    ],
  },
  {
    slug: "cyberpunk-ui-component-kit-react",
    name: "Terminal UI Kit — React",
    priceCents: 1499,
    stack: "React · Tailwind · TypeScript",
    summary:
      "The component language of this studio, packaged. IBM Plex, hairline borders, concentric radii, signal green used once. Buttons, inputs, tabs, data rows, and a command palette shell.",
    includes: [
      "React + Tailwind v4 components",
      "Token file (CSS @theme)",
      "Command palette pattern",
      "Example dashboard page",
      "Usage notes",
    ],
  },
  {
    slug: "telegram-auto-responder-script",
    name: "Telegram Auto-Responder",
    priceCents: 999,
    stack: "Node · Telegram Bot API",
    summary:
      "A focused script for shops and community desks that need a reliable first reply, a button menu, and a path to a human. Logging included. Extend it or leave it alone.",
    includes: [
      "Bot script + env sample",
      "Menu and hours config",
      "Handoff to a human chat",
      "Basic rate limiting",
      "Run instructions",
    ],
  },
  {
    slug: "n3xus-premium-dark-mode-css-theme",
    name: "N3xUs Dark CSS Theme",
    priceCents: 499,
    stack: "CSS",
    summary:
      "A CSS-only theme for sites that need to go dark without a redesign. Near-black, bone type, sage signal. Works as a starting layer on top of a classless or lightly classed document.",
    includes: [
      "theme.css with tokens",
      "Optional grain overlay",
      "Form and table styles",
      "Reduced-motion guards",
    ],
  },
];

export type JournalPost = {
  slug: string;
  title: string;
  date: string;
  readMin: number;
  category: string;
  dek: string;
  image: string;
  body: string[];
};

export const JOURNAL: JournalPost[] = [
  {
    slug: "new-year-website-refresh-checklist",
    title: "New year website refresh: 7 fixes to make before January customers search for you",
    date: "2027-01-01",
    readMin: 5,
    category: "Web Design / San Antonio",
    dek: "A new year website refresh is seven plain fixes — hours, tap-to-call, working forms, stale pages, phone speed, real photos, and one clear next step — done before January customers start searching.",
    image: "/images/work-nights.jpg",
    body: [
      "A new year website refresh is not about a new logo or a fresh coat of paint. It is about fixing the small, plain things that cost a San Antonio business customers every week while nobody is looking: wrong hours, a phone number that is hard to tap, a form that quietly stopped sending, prices from last year. January is when people in South Texas search with intent. They are booking, fixing, joining, and starting over, and they decide fast, usually on a phone. Here are seven fixes to make before those customers search for you, in the order we would check them.",
      "Fix one is your hours, address, and phone number, everywhere they appear. Check your website, your Google Business Profile, and your Facebook page, and make sure all three say the same thing, including holiday and Saturday hours. If you moved, changed a number, or stopped taking walk-ins, say so plainly. Fix two is the tap test. Open your site on your own phone, not a desktop, and try to call, get directions, and send a message the way a customer would. If the phone number is not a tappable link, if the contact button hides below three screens of scrolling, or if the map opens the wrong place, that is money leaking out of a page you already paid for.",
      "Fix three is your forms, and this one matters more than most owners think. Send yourself a test through every form on the site: contact, booking, quote request, newsletter signup. Then check where it actually landed, including spam folders, and how fast you would see it on a normal workday. A form that broke in October has been turning away January customers without telling you. Fix four is stale information. Read your home page and your main service pages like a stranger. Old prices, a service you no longer offer, a team member who left, a promotion that ended months ago: each one makes a careful customer wonder what else is out of date. Update what changed and remove what ended.",
      "Fix five is speed on a phone. A site that loads slowly on mobile data loses people before they read a word, and the usual causes are boring: oversized photos, too many add-ons, and pages built for a desktop first. Compress the big images, cut anything on the page that does no job, and test again on your phone with Wi-Fi off. Fix six is your photos. January customers are deciding whether your place looks real, clean, and open. Replace dark, blurry, or stock-looking images with clear photos of your actual shop, crew, food, or finished work, taken in good light. You do not need a studio shoot. A steady phone, daylight, and a wiped lens will beat a generic stock photo every time, because customers are looking for proof, not polish.",
      "Fix seven is one clear next step on every page. A visitor should never have to guess what to do: call this number, book here, get a quote, see the menu, check hours. Pick the one action that page exists for and make it obvious, near the top and again at the bottom. If a page asks for three things at once, it usually gets none of them. While you are there, read the page out loud. If it sounds like a brochure instead of a person, shorten the sentences and say what you do, who it is for, where you are, and what it costs if you publish prices. Plain words close more local business than clever ones.",
      "None of this requires rebuilding your whole site, and we will tell you plainly when it does not. At N3xUs Konc3pt'z, website work is $100 in our catalog for a scoped block of work on a site that is already live, which covers most of this checklist: fixing forms, updating hours and prices, swapping photos, and cleaning up the pages customers actually use. Web design is $375 if the pages themselves need to be rebuilt so they read right on a phone. Responsive web design is $500 when the layout itself is the problem. Web development is $675 when the job reaches into booking, ordering, or accounts. SEO is $150 if you want the refreshed pages set up so Google finds them correctly. Those are final catalog prices, and we will tell you which one your job actually is before you commit.",
      "So here is the honest way to start the year. Block one hour this week, phone in hand, and run the seven fixes in order: hours and contact details, the tap test, a test message through every form, stale information, phone speed, real photos, and one clear next step per page. Write down everything that fails before you fix anything, so you can see the whole list at once. Most South Texas businesses will find two or three real problems, and most are cheap to fix compared with the customers they quietly turn away. A new year website refresh done this way is not a rebrand. It is maintenance on the hardest-working employee you have, the one who answers searches at midnight. Bring us your list, or bring us the site as it is, and we will tell you straight what to fix first and what can wait.",
    ],
  },
  {
    slug: "spanish-website-south-texas-business",
    title: "Spanish website for a South Texas business: reaching the customers you're missing",
    date: "2026-12-31",
    readMin: 5,
    category: "Web Design / South Texas",
    dek: "A Spanish website for a South Texas business should cover the pages that bring in money, read like a person wrote it, and work all the way through booking. Here is how to do it without building a second site.",
    image: "/images/work-pulse.jpg",
    body: [
      "A Spanish website for a South Texas business is not a nice extra. For plenty of customers in San Antonio, the Valley, Laredo, Corpus Christi, and the towns in between, Spanish is the language they think in, shop in, and trust in. They may speak English fine at work and still prefer to read prices, hours, services, and booking details in Spanish before they spend money. If your website only speaks English, you are asking those customers to do extra work before they can even decide whether to call you. Some will. Plenty will tap back and choose the business that made it easy.",
      "That does not mean you need two separate websites. In most cases, you need one website with a clear Spanish version of the pages that matter, and a language switch a customer can find without hunting. Put Español where people can see it, in the header, not buried in a footer or hidden behind a flag icon nobody recognizes. Keep the same phone number, address, hours, prices, and booking path in both languages. A Spanish page that is missing the details your English page has is not really a Spanish version. It is a brochure, and customers can tell the difference.",
      "Start with the pages that bring in money. Your home page, your main services or menu, your prices if you publish them, your location and hours, and your contact or booking page should come first. If you take orders, reservations, or appointments online, that whole path needs to work in Spanish too, including confirmation messages and error messages. There is no point translating the front door and then switching back to English at the exact moment a customer tries to pay or book. Blog posts and older pages can wait. Translate what helps a customer decide, call, book, or buy, then expand from there.",
      "Do the translation like you mean it. Automatic translation can help you understand a page, but publishing it raw is how a business ends up with awkward wording, wrong terms for its own services, and sentences that read like they were written by a machine, because they were. Your customers will notice, and it undercuts the trust you were trying to build. Have a person who actually speaks the language your customers speak review the wording, especially service names, prices, policies, and anything about deposits, cancellations, or health and safety. Keep sentences short and plain in both languages. Clear beats clever every time.",
      "The technical side matters too, even if you never see it. Each Spanish page should have its own address, its own title and description in Spanish, and links that tell Google which version belongs to which language, so the right page shows up when somebody searches in Spanish. Your Google Business Profile should match what the site says, and if your staff can help customers in Spanish, say so plainly on both versions of the site. Do not promise Spanish-speaking service you cannot deliver. If only one person on the team speaks Spanish, say when that person is usually available instead of leaving customers to guess.",
      "Keep the cost question plain, the same way we do with everything else. At N3xUs Konc3pt'z, website work is $100 in our catalog for a scoped block of work on a site that is already live, which is where adding a Spanish version of your key pages often starts. Web design is $375 if the pages themselves need to be rebuilt so both languages look right on a phone. Web development is $675 when the job reaches into booking, ordering, accounts, or other working parts of the site that have to function in both languages. SEO is $150 if you want the Spanish pages set up so Google can actually find and index them correctly. Those are final catalog prices, and we will tell you which one your job actually is before you commit to anything.",
      "Here is the test we would run on your site today. Open it on your phone and pretend Spanish is your first language. Can you find the Spanish version in one tap? Can you learn what the business does, what it costs, where it is, when it is open, and how to call or book, without switching back to English? Do the Spanish pages look as cared for as the English ones, or like an afterthought from three years ago? If the answer is no, you do not have a marketing problem. You have a door that is only half open, in a part of Texas where that costs you real customers. A Spanish website for a South Texas business, done plainly and kept current, is one of the most direct ways to stop missing them. Bring us your site as it is, and we will tell you straight which pages to translate first and what it would take.",
    ],
  },
  {
    slug: "social-media-marketing-small-business-san-antonio",
    title: "Social media marketing for a San Antonio small business: posts that bring in customers",
    date: "2026-12-30",
    readMin: 5,
    category: "Marketing / Social Media",
    dek: "Posting more is not the fix. Here is how a San Antonio small business should pick two platforms, post with a purpose, and turn social attention into calls, bookings, and walk-ins.",
    image: "/images/hero-studio.jpg",
    body: [
      "Social media marketing for a San Antonio small business is not about posting more. It is about posting the right things, in the places your customers already look, often enough that they remember you when they are ready to buy. Plenty of South Texas shops have a Facebook page with three posts from last spring, an Instagram account nobody has opened since the logo was uploaded, and a Google listing doing all the real work by itself. That is a planning problem, and it usually starts with picking too many platforms and having nothing specific to say on any of them.",
      "Start by picking two surfaces, not five. Where do your actual customers spend time? A neighborhood restaurant, a barber, a smoke shop, or a repair shop usually lives on Facebook and Instagram, because that is where nearby people check hours, photos, and whether a place looks alive. A business selling to a community might do better on Discord or Telegram, where regulars already talk. A contractor might get more from Google and a steady stream of job photos than from chasing short videos. Show up well in the two places that can actually send you a call, a booking, or a walk-in, and let the rest wait.",
      "Then decide what a post is for before you write it. Most small business posts fall into a few honest jobs: prove you are open and active, show the work, answer a question customers keep asking, announce a change in hours or stock, or make one clear offer. A photo of a finished job with the neighborhood named does more than a generic quote graphic ever will. A short post answering \"do you take walk-ins\" or \"how long does this repair take\" saves phone calls and builds trust at the same time. If a post does none of those jobs, it is filler, and filler is why owners burn out and quit.",
      "Consistency beats volume, and it is not close. Three solid posts a week, every week, will do more for a local business than twenty posts in one inspired weekend followed by silence. People check in when they need something, and what they are really reading is whether you are still open, still busy, and still a place they trust. A page that posted last Tuesday answers that. A page silent since a holiday three months ago raises a question you do not want a customer asking. Batch the work if you have to. One hour with your phone camera and a list of topics can cover a week of honest posts.",
      "Every post should make the next step easy, because attention without a door is wasted. Your profile needs the correct phone number, address, hours, and a link that goes somewhere useful, not a homepage that makes people hunt. When a post mentions a service, say how to book it. When it shows a product, say whether it is in stock and where to get it. When somebody comments or messages, answer like a person and answer reasonably fast, because an unanswered message on social media reads the same as an unanswered phone. And send people to ground you own when you can. Social platforms rent you an audience and can change the rules without asking. Your website and Google profile are yours, and your site should turn that attention into a call.",
      "That is also where the money question comes in, so keep it plain. At N3xUs Konc3pt'z, social media marketing is $250 in our catalog. That covers picking the two surfaces that matter for your business, a channel and cadence plan, a 30-day content set, a profile and bio pass, tracking so you can see what the posts actually did, and a handoff calendar so the work does not die when the month ends. Internet marketing is $150 when the job is paid campaigns and landing pages that match them, and SEO is $150 when the real problem is that Google cannot make sense of your site. Photography and videography is $150 if your posts are weak because your photos are. Those are final catalog prices.",
      "Here is the plain test before you spend anything. Open your pages the way a customer would. Is it obvious what you do, where you are, and whether you are open? Was the last post recent enough to trust? Do the photos look like your real business, or like stock images of somebody else's? Can a person call, book, or get directions in one tap? If those answers are no, fix the profiles and post three honest things this week before you pay anybody, including us. If the answers are yes but you cannot keep it up while running the business, that is exactly when help earns its keep. Social media marketing for a San Antonio small business works when it is steady, local, and specific. Bring us your pages as they are, and we will tell you straight whether you need a content plan, better photos, a website worth sending people to, or just a calendar you will actually follow.",
    ],
  },
  {
    slug: "responsive-website-design-what-it-means",
    title: "Responsive website design, in plain English: one site that fits every screen",
    date: "2026-12-29",
    readMin: 5,
    category: "Web Design / Small Business",
    dek: "Responsive website design means one site that rearranges itself for phones, tablets, and desktops. Here is what it should do for a San Antonio business, how to test yours, and what it costs.",
    image: "/images/work-crete.jpg",
    body: [
      "Responsive website design sounds like agency talk, but the idea is simple: one website that fits every screen a customer uses. A San Antonio customer might find you on a phone in a parking lot, check you again on a tablet at home, and finish the order or booking on a desktop at work. Responsive design means that same site rearranges itself for each of those screens, so the text is readable, the buttons are easy to tap, and nothing important is cut off or buried. You do not maintain three separate sites. You maintain one site that was built to adapt.",
      "That is different from the old way of doing things. Years ago, some businesses had a desktop site and a separate mobile site, often with less information on the mobile version. Hours, prices, or whole services would go missing, and somebody had to update both places every time something changed. The other old option was worse: a desktop-only site that shrank down to a tiny, unreadable version on a phone, where customers had to pinch, zoom, and scroll sideways just to find a phone number. A responsive site avoids both problems. The content stays the same, and the layout changes to fit the screen it is on.",
      "Here is what that looks like in practice. On a desktop, your services might sit side by side in three columns with a wide photo across the top. On a phone, those same services stack one under another, the photo gets smaller, the menu collapses into a simple button, and the call button stays where a thumb can reach it. Nothing was removed. The order just changed so the most important things come first on a small screen: what you do, where you are, when you are open, and how to reach you. For a South Texas business, that order matters, because the phone search is often the urgent one \u2014 somebody nearby, ready to call, deciding between you and the next result.",
      "You can test your own site in two minutes, and you should, because owners usually only look at their site on the computer they approved it on. Open it on your phone, the way a customer would. Can you read the text without zooming? Can you tap the phone number, the booking button, and every menu link without hitting the wrong thing? Does anything slide sideways off the screen, overlap, or disappear? Then fill out your own contact form on that phone, all the way to the end. If any of that is frustrating for you, it is frustrating for customers too, and most of them will not tell you. They will just go back to Google and pick somebody else.",
      "Good responsive work is more than making things smaller. Text has to stay large enough to read. Buttons and links need enough space around them for a real thumb, not a mouse pointer. Forms should use the right keyboard for phone numbers and email addresses, and they should not ask for more information than you actually need. Photos should load at a size that fits the screen instead of forcing a phone to download a huge desktop image over a weak connection. Menus, tables, price lists, and maps all need a plan for small screens. A price table that works on a desktop can turn into an unreadable mess on a phone if nobody thought about it, and that is exactly where customers make decisions.",
      "Now the money, because that is where owners get sold things they do not need. At N3xUs Konc3pt'z, responsive web design is $500 in our catalog. That is the work of building or rebuilding a site so the layout genuinely adapts across phones, tablets, and desktops, with mobile-first layouts and testing at real screen sizes. Web design is $375 when the job is the design itself, a landing page is $150 for one focused page, and website work is $100 for a defined fix on a site you already have. Web development is $675 when the site also has to handle accounts, ordering, booking, or other real systems behind the pages. Those are final catalog prices, not starting-at prices, and which one fits depends on what your current site can and cannot do.",
      "The plain test is this: if a customer on a phone has to pinch, zoom, scroll sideways, or hunt for your phone number, your site is not responsive in any way that matters, whatever somebody told you when it was built. If the same site reads cleanly on a phone, a tablet, and a desktop, with the call, booking, or order button always easy to reach, you are in good shape and your money belongs elsewhere. If you are not sure, pull your site up on your phone right now and try to do what a customer would do. And if it fights you, bring it to us. We will tell you straight whether it needs a $100 fix, a responsive rebuild, or a fresh start, and what each option costs before you commit.",
    ],
  },
  {
    slug: "android-app-small-business-cost",
    title: "Does your small business need an Android app? What $300 actually buys",
    date: "2026-12-28",
    readMin: 5,
    category: "Android Apps / Small Business",
    dek: "An app earns its place on a customer's phone only if it does a job they repeat. Here is when a San Antonio business needs one, when a website is the better buy, and what a $300 native Android build covers.",
    image: "/images/work-smokes.jpg",
    body: [
      "An Android app for a small business is not a trophy. It is a tool, and it only earns its place on a customer's phone if it does a job they repeat. Plenty of San Antonio businesses ask about an app because a competitor has one. That is the wrong reason to build one. The right question is simpler: do your customers, or your crew, do the same thing often enough that opening an app is faster than opening a browser, finding your site, and signing in again? If the answer is yes, an app can be money well spent. If the answer is no, a good mobile website will serve you better and cost you less to keep up.",
      "Start with what an app is actually good at. Repeat ordering, booking, loyalty points, order status, saved preferences, and push notifications for things a customer asked to hear about — those are app jobs. So are crew tools: a checklist your staff runs every shift, a simple inventory count, a delivery or job form that has to work in a parking lot with weak signal. A native app can store information on the phone and sync it later, use the camera or notifications without browser workarounds, and open straight to the one screen your regulars use. A website can do some of that, but through a browser, where saved logins and offline work get fussy.",
      "Now the other side, because this is where owners waste money. If most of your customers find you once on Google, check your hours, your menu, or your prices, and then call or walk in, they will not download an app first. Nobody installs an app to decide whether they like a business. Discovery belongs to your website and your Google listing. An app also only reaches Android phones unless you pay to build for iPhone too, so look at who your customers actually are before you commit. And an app is not a one-time purchase you forget about: Android updates, store rules change, and somebody has to keep the app working. If you have no repeat use case and no plan to maintain it, skip the app and put the money into your site.",
      "So what does the $300 actually buy at N3xUs Konc3pt'z? Native Android App Development is $300 in our catalog, and native means a real app built for Android, not your website stuffed into a wrapper with an icon on it. That covers screens designed around your workflow, local database and offline storage where the job needs it, account sign-in and push notifications, and a signed release APK ready to install, with Google Play submission support and source handoff. What it does not magically include is everything behind the app. If your app needs a server, a customer database, online payments, or a connection to your point of sale or booking system, that back end is real work too, and it has to be scoped and priced honestly before anybody starts. A store developer account and its fees are also yours, separate from the build.",
      "That is why the scope conversation matters more than the price tag. Before you pay anybody, write down the one job the app must do on day one, who will use it, and how often. 'Customers reorder their usual and get a notification when it is ready' is a scope. 'An app for my business' is not. List what has to work without signal, what information the app stores, who can see it, and what happens when a phone is lost or an employee leaves. Then ask what the second version would add, and make sure the first version stands on its own if the second never happens. A small app that does one job well beats a big app that does five jobs halfway, every time.",
      "Compare that with the website you may need first. Web design at N3xUs Konc3pt'z is $375, a landing page is $150, responsive web design is $500, and web development is $675 when the site itself has to handle accounts, ordering, or other real systems. For a lot of South Texas businesses, the honest order is website first, app second: the site gets found on Google, explains the offer, and takes the first order or booking, and the app serves the regulars who already trust you. If your site is broken on phones, an app will not fix that. It will just give your happiest customers a nicer door while new customers still hit the broken one.",
      "Here is the plain test we would give any owner. If your regulars repeat the same action every week, if your crew needs a tool that works offline, or if notifications would genuinely bring people back, an Android app for your small business is worth a serious conversation, and $300 for a native build is a fair place to start that conversation. If customers mostly find you once, compare prices, and call, spend on the website and your Google presence first. Either way, decide based on the job, not the icon. Bring us the job — ordering, booking, loyalty, or a crew tool — and we will tell you straight whether an app, a website, or both is the right build, and what each part costs before you commit.",
    ],
  },
  {
    slug: "gift-cards-small-business-website",
    title: "Gift cards on a small business website: sell them without giving a marketplace a cut",
    date: "2026-12-27",
    readMin: 5,
    category: "Web Development / Commerce",
    dek: "Selling gift cards on your own site keeps the customer, the margin, and the follow-up with your San Antonio business. Here is what the setup needs to work at the counter, not just at checkout.",
    image: "/images/work-host.jpg",
    body: [
      "Gift cards on a small business website are one of the simplest ways for a San Antonio shop, restaurant, or service business to make a sale when the buyer is not the person who will walk through the door. Somebody across town, or across the state, wants to send a birthday dinner, a haircut, a repair credit, or a little money toward a bigger purchase. If the only way to buy that card is to come in during business hours, you lose the sale. If the only way is through a marketplace, you may make the sale, but you hand part of it to a middleman and let that middleman own the customer relationship. Your own website can do this job cleanly, if the setup is built for real counter use and not just a pretty checkout page.",
      "The reason to sell on your own site is control, not pride. The buyer sees your name, amounts, and rules, and the recipient gets a card that points back to you, not a directory of competitors. You also get a record you can actually use: who bought, who it was sent to, what balance is left, and when it was redeemed. With permission, that lets you send a thank-you or a balance reminder. A marketplace can bring discovery, but that is different from routing your own gift buyers through somebody else every time.",
      "A good gift card page does not need to be complicated. It needs clear amounts, a custom amount if you want one, and a simple choice between sending it now or scheduling it for a date. The buyer should be able to add a short message, see the total before paying, and get a receipt that says exactly what was bought. The recipient should get a unique code, not a generic image anybody can copy, along with plain instructions for using it in store or online. Put a balance check where people can find it, allow partial redemption so a leftover few dollars does not become an argument, and write your refund and replacement policy in normal language before somebody has to ask. It also has to work well on a phone, where plenty of gift buying happens.",
      "The part owners forget is the counter. A gift card system is only as good as the moment a customer hands over a phone and a staff member has to redeem it without slowing the line or guessing. Decide early whether redemption connects to your point of sale, your booking system, your online store, or a simple admin screen your crew checks by code. It must prevent double spending, show the remaining balance, and keep a record your bookkeeper can reconcile, because outstanding cards are money you owe in goods or services. Test the whole path with a small card before you promote it: buy it, receive it, check the balance, redeem part of it, and redeem the rest. If your own crew gets confused in the test, customers will too.",
      "There is also honest fine print to settle before launch. Do not guess at expiration dates, fees, or replacement rules, and do not copy another shop's policy just because it sounds official. Confirm what rules apply to you, then publish the policy where buyers can read it before checkout. The same goes for fraud. Set sensible purchase limits, watch for repeated failed payments, and make sure a refunded or disputed purchase cannot leave a live code behind. None of this has to scare a normal customer. It just has to be decided by you, in advance, instead of by a frustrated employee during a rush.",
      "The common mistakes are easy to spot because they all create phone calls. A downloadable picture with no unique code invites copying. A hidden gift card link buried in a footer tells buyers you do not really want the sale. A checkout that forces account creation turns a two-minute gift into homework. A balance page that requires calling the shop makes a small leftover feel like a trap. And a launch with no staff walkthrough means the first real redemption becomes training in front of a customer. Fix those five things and you are ahead of most setups. Put the link where buyers can find it, mention it on Google and social pages during gift seasons, and keep selling it all year.",
      "Keep the cost in proportion to what you sell. If you only move a handful of cards a year, a simple, well-tested setup on your existing site may be all you need, and website work at N3xUs Konc3pt'z is $100 for a scoped block of that kind of work. If cards must tie into ordering, booking, or accounts, that is web development at $675; a fresh site design is $375 and managed cloud hosting is $19.99/mo. You will still pay normal payment processing on card sales, because selling on your own site does not make processing free. What it removes is the extra marketplace layer between you and a customer who already chose you. For a South Texas business, that is the point: make the gift easy to buy, easy to redeem, and clearly yours from start to finish.",
    ],
  },
  {
    slug: "holiday-hours-google-business-profile",
    title: "Holiday hours on your Google Business Profile: the 5-minute fix that saves you angry calls",
    date: "2026-12-26",
    readMin: 5,
    category: "SEO / Local",
    dek: "Wrong holiday hours on Google send customers to a locked door. Here is the short fix for a San Antonio business, plus the places that have to match before New Year's.",
    image: "/images/studio-desk.jpg",
    body: [
      "Holiday hours on your Google Business Profile are the first thing a customer checks before driving across San Antonio, and they are also the thing most shops forget to update. Christmas just passed, New Year's is days away, and right now somebody is searching your business name to see if you are open, closing early, or shut until January. If Google shows your normal hours while your door is locked, that customer does not blame Google. They blame you, and the next shop on the list gets the sale. The fix takes about five minutes, and it is worth doing before the next holiday, not after the first angry call.",
      "Start with the profile itself. Sign in to the Google account that manages your business, open your profile, and look for the hours section. Regular hours are your normal week. Special hours are where holidays go: a different closing time, a full day closed, or a late opening the morning after. Set each date on its own instead of changing your regular hours and hoping you remember to change them back in January. That one habit prevents the most common version of this problem, which is a shop still showing Christmas hours in the middle of the month because nobody undid the edit. While you are there, read the phone number and address out loud. Holiday traffic exposes every small mistake at once. If a second location keeps different hours, update that profile separately instead of assuming one edit covers both doors, because each listing answers for its own address and its own customers.",
      "Do not stop at Google, because customers check more than one place and they believe whichever answer they saw last. Your website should say the same thing, in a spot a visitor can find without hunting: a short banner on the home page, the hours in the footer, and the contact page if you have one. Your Facebook and Instagram pages should match too, along with any booking page that lets people pick a time. If your website takes orders or appointments, check whether it will happily book somebody for a day you are closed. That mismatch is worse than a wrong listing, because now the customer has a confirmation message in their hand when they reach your locked door.",
      "The phone matters just as much. If you will be closed or short-staffed, change the voicemail greeting for those days and say when you reopen and how to reach you for something urgent. A customer who hears a clear message will usually wait. A customer who gets endless ringing assumes you are open and ignoring them. The same goes for messages that come through your website, Google, or social pages. You do not need to answer everything on a holiday. You do need one honest line, posted where people will see it, that says when normal hours and normal replies come back. Silence reads like carelessness, even when the real reason is that your crew earned a day off.",
      "There is a search reason to bother with this, not just a manners reason. Your Google Business Profile is often the first result a local customer sees, ahead of your own website, and Google uses those hours to answer questions like whether you are open now. Wrong hours mean wrong answers at the exact moment somebody is ready to buy. Keeping the profile current is part of local SEO, the same work as correct categories, real photos, and reviews you actually reply to. None of it is glamorous. All of it decides whether a South Texas customer picks your shop or the one down the road whose listing looks alive and accurate.",
      "Make it a calendar habit instead of a December scramble. Put a reminder a week before every holiday you observe, and another one for the first normal day back, to remove banners and restore greetings. Write your holiday schedule once, in one place, and copy it everywhere: Google, website, social pages, booking tools, voicemail. If different people handle those accounts, that single written schedule keeps one person from posting noon while another posts three. And if your hours change because of weather, a family emergency, or a broken pipe, update Google first, then the website. In that order, every time, because the profile is where the drive-over decision happens.",
      "If you would rather hand this kind of upkeep to somebody, keep the cost plain. At N3xUs Konc3pt'z, SEO is $150 and website work is $100, which covers getting your listing and your site saying the same true thing. But you do not need a studio for the five-minute version. Open your Google Business Profile today, set your New Year's hours as special hours, make your website and voicemail match, and put the January reminder on the calendar. A customer who finds correct hours trusts you a little more before they ever walk in. A customer who finds a locked door may not give you a second chance to earn that trust back.",
    ],
  },
  {
    slug: "ai-chatbot-small-business-website-vs-custom-bot",
    title: "AI chatbot for a small business website vs. a custom bot: what actually answers your customers",
    date: "2026-12-23",
    readMin: 5,
    category: "AI / Bots",
    dek: "An AI chatbot handles messy questions in the customer's own words but can sound sure and be wrong; a custom bot never guesses but only follows paths you set. Here is how a San Antonio shop should choose.",
    image: "/images/work-zenith.jpg",
    body: [
      "An AI chatbot on a small business website sounds like the easy answer to a real problem: customers ask the same questions at 9 p.m., nobody is at the counter, and by morning they have bought from someone else. A custom bot promises the same thing from the other direction — a button, a menu, a straight answer, no guessing. Both can work for a San Antonio shop. They fail in different ways, though, and the failure is what you are really choosing between. Pick based on what your customers actually ask, not on which one sounds newer.",
      "Start with what an AI chatbot actually is. It reads what the customer typed, in their own words, and writes back a reply based on the information you gave it: your hours, your services, your prices, your policies. That is its strength. People do not ask questions the way a menu is written. They ask if you can squeeze them in Saturday, whether you deliver to their side of town, or if the thing they bought last month comes in another size. A good AI chat setup handles that messy, normal language without making the customer hunt through your site. For a South Texas business getting the same ten questions in fifty different wordings, that flexibility is the whole point.",
      "The weakness is just as real: an AI chatbot can sound confident and still be wrong. If your price list changed and the bot is reading an old page, it will quote the old price like it is fact. If a customer asks something your information does not cover, it may fill the gap with a plausible answer instead of saying it does not know. That is not a reason to avoid one. It is a reason to feed it a short, current source of truth, tell it plainly to hand off to a person when it is unsure, and read its transcripts the first few weeks the way you would train a new hire. A chatbot nobody checks is just a faster way to give out wrong hours.",
      "A custom bot works the opposite way. Instead of writing answers, it follows paths you set: tap Orders, tap Hours, tap Book, get the exact answer or the exact form, every time. In Discord or Telegram that might mean order status, appointment requests, or a form that lands in your inbox instead of a chat thread nobody sees. On a website it can be the same idea — a guided flow that collects a name, a phone number, and what the customer needs, then sends it where you will actually read it. It will never invent a price, because it only says what you told it to say. It also will never understand a question you did not plan for. The customer either fits the path or hits a wall.",
      "So the honest split is this. If most of your questions are information — hours, location, services, what to bring, how booking works — and people ask them in their own words, an AI chatbot earns its keep, as long as someone owns keeping its answers current. If most of your questions are actions — place an order, check a status, book a slot, get a quote started — a custom bot is the safer tool, because an action needs the right fields filled in, not a friendly paragraph. Plenty of shops need a little of both: guided buttons for the actions that make money, and plain answers for the questions that block them. What you do not need is a chat bubble that does neither well and trains customers to ignore it.",
      "Cost is where the sales pitches get fuzzy, so keep it plain. The bot itself is usually the small part. What you keep paying for is whatever runs it, answers with it, and keeps it online. At N3xUs Konc3pt'z a custom Discord or Telegram bot is $50, and managed bot hosting is $9.99/mo, so the bot stays up without you babysitting a server. An AI chat tool on your website is priced by whoever sells it, and that monthly number is the one to read twice, along with what happens to your customer conversations if you cancel. Either way, budget for the unglamorous part: updating prices, hours, and policies in one place, on the day they change. A bot reading stale information costs more than no bot at all, because the customer believes it.",
      "Before you buy either one, write down the last twenty questions customers actually asked you — from calls, messages, and the counter. Mark each one: is this information, or is this an action? If the list is mostly information in messy wording, start with an AI chatbot fed from one current page, with a clear handoff to a real person. If the list is mostly actions with the same fields every time, build the custom bot and make those paths short. And if the list is short because your website already answers everything clearly, spend the money there first — web design is $375 and web development is $675 in our catalog, and a site that answers the question beats a bot that repeats it. The goal was never to have a bot. The goal is that a customer in San Antonio gets a correct answer at 9 p.m. and still chooses you in the morning.",
    ],
  },
  {
    slug: "small-business-ecommerce-website-vs-marketplace",
    title: "Small business ecommerce website vs. a marketplace: selling online in San Antonio",
    date: "2026-12-22",
    readMin: 5,
    category: "Web Development / Commerce",
    dek: "A marketplace rents you buyers and takes a cut of every sale; your own store keeps the customer and the margin but needs traffic. Here is how a San Antonio shop should choose, and in what order.",
    image: "/images/work-pulse.jpg",
    body: [
      "A small business ecommerce website and a marketplace listing solve two different problems, and picking the wrong one first can cost a San Antonio shop real money. A marketplace puts your products in front of people who are already shopping there. Your own store gives you control over the price, the customer, and how the sale happens. Neither one is automatically right. The honest question is where your buyers actually come from today, what you sell, and how much of each sale you can afford to give away to get it.",
      "Start with what a marketplace does well. It brings traffic you did not have to earn, it handles the checkout people already trust, and it lets you test whether a product sells online before you build anything. For a shop testing a new line, or selling a handful of items that people search for by name, that is worth a lot. The trade is just as clear. You pay fees on every sale, you compete on the same page with sellers who may be cheaper, the rules can change without asking you, and the customer relationship belongs to the marketplace. If your account is paused or your listing is buried, your online sales stop that day.",
      "Your own store flips that trade. Nobody takes a cut for bringing the customer, because bringing the customer is your job. You set the prices, the bundles, the pickup options, and the story around the product. A customer who buys from you can join your list, come back for the next thing, and find you again without a marketplace standing in the middle. For a South Texas business with repeat buyers, local pickup, or products that need explaining before they sell, that control is the whole point. The cost is that a store with no traffic is just a quiet room. You have to send people there from search, social pages, your Google profile, and the customers already walking through your door.",
      "Do the math on one real order before you decide, not on a guess. Take your best-selling item, subtract what it costs you, then subtract the marketplace fees, the shipping, and the packaging. What is left is what that sale actually paid you. Then run the same item through your own store: the card processing is still there, but the marketplace cut is not. If the difference is small and the marketplace is sending you buyers you would never reach, stay there and be glad. If the fees are eating the margin on products your own customers would buy direct, that is money you are paying to rent back your own regulars.",
      "There is also the work nobody puts in the sales pitch. Either way, someone has to keep stock counts honest, answer questions, pack boxes, handle returns, and fix the listing when a price changes. A marketplace makes some of that easier and some of it stricter, with response times and shipping rules you agree to up front. Your own store lets you set policies that fit a small crew, like local pickup in San Antonio, ordering ahead for in-store pickup, or a simple note that custom items take a week. What matters is not which dashboard looks nicer. It is whether the daily work fits the staff you actually have.",
      "For most small shops, the honest answer is both, in the right order. Start where the buyers already are, learn which products sell online and at what price, and build your own store once you have repeat customers worth keeping. Or, if you already have loyal local buyers asking to order ahead, build the store first and let a marketplace be the extra shelf later. What does not work is building a full store for products nobody has asked for, or staying marketplace-only while your best customers keep paying fees on your behalf. Sequence matters more than loyalty to either side.",
      "So what does your own side cost to build right? At N3xUs Konc3pt'z, web design is $375 and web development is $675, both flat catalog prices. A clean site that presents the shop and sends buyers to checkout is usually a design job. A real store, with product pages, stock, checkout, pickup options, and a dashboard your staff can update without calling a developer, is development work. If your site is already live and you just need a scoped fix or a store link added properly, website work is $100. Managed cloud hosting is $19.99 a month if you want updates, backups, and security handled for you, and SEO is $150 if you want help being found for what you sell. Tell us what you sell and where your buyers come from today, and we will tell you plainly whether a small business ecommerce website, a marketplace, or both in that order is the right move. Reach us through N3xUsKonc3ptz.com.",
    ],
  },
  {
    slug: "how-to-brief-a-web-designer",
    title: "How to brief a web designer so you get what you asked for",
    date: "2026-12-21",
    readMin: 5,
    category: "Studio / Process",
    dek: "A good brief is one honest page: the job of the site, who it serves, your facts, examples you like, must-have features, budget, and deadline. Here is how to write one.",
    image: "/images/hero-studio.jpg",
    body: [
      "Knowing how to brief a web designer is the difference between getting the website you pictured and getting a long round of revisions that still does not feel right. Most bad projects do not start with bad design. They start with a brief that says things like make it modern, make it pop, and here are three sites I like, without explaining what the site has to do. For a San Antonio or South Texas business, the brief does not need to be long or fancy. It needs to answer a few plain questions before anyone picks colors or fonts, so the design is built around your customers instead of around guesses.",
      "Start with the job of the site, in one sentence. Not a list of pages, the job: get phone calls for estimates, take online orders, fill bookings, explain a service people keep misunderstanding, or look established enough that referrals check you out and feel good calling. Then name who it is for and what that person is worried about. A homeowner hiring a contractor wants proof you show up and do clean work. A hungry customer wants the menu, hours, and a fast way to order. A shopper wants prices and stock before driving across town. If the brief names the customer and the action, every layout choice after that has something to be judged against.",
      "Next, give the facts, all of them, in one place. Your legal business name and the name customers actually use, address or service area, phone, email, hours, services, prices or price ranges you are willing to publish, licenses or credentials, and the links to your Google profile and social pages. Say which services make you money and which ones you would rather not get calls about. List what you already have: a logo, brand colors, photos, written copy, a domain, an existing site, booking or ordering tools you need to keep. Missing facts are where projects stall, because the designer either waits on you or fills the gap with placeholder text that quietly becomes permanent.",
      "Then talk about look and feel in words a designer can use. Modern, clean, and professional mean something different to everyone, so tie them to examples. Send two or three sites you like and say exactly what you like about each one: the big readable type, the dark background, how fast the phone number shows up, the way services are laid out. Send one you do not like and say why. Name colors you must keep and colors you never want. If your business is loud, say so. If it is calm and upscale, say that. A designer can work with honest direction. What slows a project down is saying you are open to anything, then rejecting every direction because it was never what you meant.",
      "Be just as clear about scope and budget, because they decide what gets built. A landing page at $150 is one focused page with one offer. Web design at $375 is the look and layout of a site. Web development at $675 is where custom features live: dashboards, accounts, ordering, booking logic, integrations with the tools you already use. If you need a feature, name it in the brief, even if you are not sure it is possible: customers book a time, staff update the menu themselves, gift cards get sold online. Features raised halfway through a build are the ones that blow up a timeline. If money is tight, say the real number and ask what fits inside it. A good studio would rather cut a page than surprise you with a bigger bill.",
      "Also put the practical details in writing: who approves the work, how fast you can answer questions, and when you actually need the site live and why. One decision-maker beats a group chat where three people give three directions. If you have a hard date, like an opening or an event, say it up front so the schedule is built around it. Say who will update the site after launch and how often prices, menus, or hours change, because that decides whether you need an easy dashboard or whether a scoped block of website work at $100 now and then is enough. None of this is paperwork for its own sake. It is how a small studio plans your project next to everyone else's.",
      "A useful brief can fit on one page: the job of the site, who it serves, your facts and services, examples you like and why, must-have features, budget, deadline, and who approves. Send that before the first design conversation and you will get better questions back, a straighter quote, and a first draft that looks like your business instead of a template with your name on it. That is how we start projects at N3xUs Konc3pt'z here in South Texas, custom-built with no templates. If you are not sure how to write yours, start with the one sentence about the job. Everything else gets easier once that is clear.",
    ],
  },
  {
    slug: "business-website-photography-south-texas",
    title: "Business website photography in South Texas: photos that sell, and the ones that don't",
    date: "2026-12-20",
    readMin: 5,
    category: "Design / Photography",
    dek: "Real photos of your place, people, and work sell better than stock. Here is what to shoot, what to avoid, and how to use the pictures without slowing your site down.",
    image: "/images/work-nights.jpg",
    body: [
      "Business website photography is not decoration you add after the words are done. For a San Antonio customer deciding whether to call, visit, or keep scrolling, your photos answer the first questions: Is this a real place? Do real people work there? Is the work any good? What will it look like when I walk in? A stock photo of strangers shaking hands answers none of that. If your pictures could belong to any business in any city, they are filling space instead of helping you sell. Real photos are one of the simplest ways to look like the safer choice.",
      "Start with the shots a customer actually needs. Get a clean exterior in daylight so people recognize the building when they arrive. Get one wide interior shot that shows the space is real, organized, and open for business. Then photograph what you sell, up close and in use: the food on the table, not just on a cutting board; the finished room, fence, or repair, not just the tools; the shelves, chairs, equipment, and products a customer will see. Add your team doing the work, not lined up against a wall looking uncomfortable. A handful of strong, specific photos beats a long gallery of the same angle repeated.",
      "The photos that do not sell are easy to spot once you look like a customer. Dark rooms, blurry close-ups, cluttered counters, trash cans in the frame, an empty parking lot, old holiday decorations in July, and screenshots of flyers all send the same message, fair or not: nobody is paying attention here. Heavy filters do the same damage in the other direction. If the food, paint color, hair, or product looks different in person than it did online, the customer feels misled before you have said a word. Words baked into an image turn unreadable on a phone and cannot be searched or read aloud.",
      "You do not always need a professional shoot to fix this. A modern phone can handle a lot if you work with the light instead of against it. Clean the lens, shoot near windows or outside in open shade, turn the flash off, hold the phone straight, tap to focus on the subject, and take several angles instead of zooming in from across the room. Clean the space first and shoot it the way a first-time customer should find it. Where a pro earns the money is low light, food and product color, big spaces that need to look as large as they are, consistent staff photos, and getting a full set done in one visit instead of someday. Our photography and videography service is $150, and it works best when it is planned with the site itself, so the shots fit the layout instead of being cropped into whatever space is left. That planning is part of how we approach web design at $375: the page is built around your real business, not around placeholder pictures.",
      "Be careful where your images come from. Do not pull photos from a Google search, a competitor's page, or a supplier's catalog and present them as your work. That is a copyright problem, and it is also a trust problem when a customer notices. Stock photos have a place for a generic background or a subject you cannot photograph, but they should never pretend to be your team, your dining room, or your finished job. If customers, children, license plates, addresses, or private paperwork appear in a shot, get permission or choose a different frame. Keep the original files safe for print, social media, or a later redesign.",
      "Good photos still need to be handled right once they go on the site. Uploading huge originals straight from a camera makes pages slow on phones, and a slow page loses people before they ever see how good the picture was. Resize each image to its display size, compress it without turning it muddy, and crop it so the subject survives on a phone screen. Give images plain, honest alt text that describes what is in them, both for accessibility and for search engines. Never put your hours, prices, or phone number only inside a picture. And if text sits on top of a photo, check that it stays readable in bright South Texas sun on a phone, not just on your office monitor. If your current site needs its images swapped, compressed, and cleaned up, that is the kind of scoped fix our website work covers for $100.",
      "Before a launch or redesign, make a short shot list and work through it in one session: one exterior, one wide interior, three shots of your main services or products, two of your team working, one of the owner or the full team, and a few close details that show care. Update the set when the space, menu, team, or services change. If you do not have good photos yet, launch with fewer real ones rather than a gallery of stock. A customer in San Antonio does not need your website to look like a national chain. They need to see your place, your work, and your people clearly enough to trust you with the call. Get that right, and the rest of the page has a much easier job.",
    ],
  },
  {
    slug: "google-search-console-small-business-guide",
    title: "Google Search Console guide for a small business, in plain English",
    date: "2026-12-19",
    readMin: 5,
    category: "SEO / Basics",
    dek: "Google Search Console is free and it tells you what Google sees. Here are the few screens a small business actually needs, and what to fix first.",
    image: "/images/hero-studio.jpg",
    body: [
      "A Google Search Console guide sounds like homework, but for a San Antonio small business it is really just a way to hear what Google is already telling you about your website. Search Console is Google's free tool for site owners. It shows which searches brought people to your pages, which pages Google has indexed, and which pages have problems that keep them out of search results. You do not need to be technical to use it, and you do not need to check it every day. You need to know the few screens that matter, what a normal result looks like, and when a warning is worth fixing instead of ignoring.",
      "Start with verification, because nothing else works until Google knows the site is yours. If you own your domain, verify the whole domain once, not just one version of the address with or without the www. That way the data covers every page, including the ones you add later. Then submit your sitemap, which is simply a list of the pages you want Google to find. Most modern sites generate one automatically at an address like yoursite.com/sitemap.xml. Submitting it does not guarantee every page will rank, and it does not force Google to index anything. It just removes the excuse that Google did not know the page existed, which matters more than most owners expect when a new service page goes live.",
      "The Performance report is the screen you will use most. It shows the actual words people typed before they saw or clicked your site, which pages they landed on, and roughly where those pages appeared in the results. Read it like a customer list, not like a scoreboard. If people in South Texas are finding you for a service you offer but the page they land on barely mentions it, that page needs clearer words. If they are finding you for something you no longer do, that page needs updating before it wastes their time and yours. And if a page gets seen often but rarely clicked, the title and description Google shows may not match what the searcher wanted, even if the page itself is fine.",
      "The Pages report is where indexing problems show up, and it is the screen that scares people unnecessarily. Not every excluded page is a problem. Google routinely leaves out duplicate pages, old addresses that redirect to new ones, and pages you told it to ignore on purpose. What you are looking for is a page you care about — your home page, a main service page, a booking or contact page — showing up as not indexed, blocked, or returning an error. That is a real problem, because a page Google has not indexed cannot show up in search at all. A blog post from three years ago being excluded is housekeeping. Your main service page being excluded is lost work.",
      "Two more screens are worth a quick look once in a while. The Core Web Vitals and mobile usability reports tell you whether your pages load and behave well on phones, which is where most local searches happen. You do not need a perfect score, and chasing one can eat a week. You do need pages that load without a long wait, text that does not jump around while it loads, and buttons big enough to tap without zooming. The links report is simpler: it shows which other sites link to you and which of your own pages you link to most. If an important service page has almost no links from your own site pointing to it, Google has little reason to think it matters, and neither do your visitors.",
      "Here is a routine that fits a real schedule. Once a month, spend fifteen minutes in Search Console. Check Performance for any search terms that surprise you, check Pages for any important page that dropped out of the index, and glance at the phone and speed reports for anything flagged in red. Write down what you found, even if the answer is nothing changed. That short note is what turns a vague feeling that the site is not working into a specific fix you can price and schedule. At N3xUs Konc3pt'z, SEO work is $150 flat, and a scoped block of website work to fix what the reports turn up is $100. Both are final prices, not starting points, and we will tell you straight if what you found is not worth paying anyone to fix.",
      "Search Console will not make a weak website strong, and it will not write your pages for you. What it does is stop the guessing. Instead of wondering whether Google can see your site, you will know. Instead of guessing what customers search for, you will see their actual words. For a small business in San Antonio competing with bigger companies and national chains, that plain information is worth more than another opinion about marketing. Set it up once, check it monthly, fix the pages that matter, and let the rest wait. If you want a second set of eyes on what your reports are saying, reach us through N3xUsKonc3ptz.com and send a screenshot of the screen that confused you. We will explain it in plain English and tell you what, if anything, to do next.",
    ],
  },
  {
    slug: "custom-website-vs-template-two-year-cost",
    title: "Custom website vs. template: what two years really costs in San Antonio",
    date: "2026-12-18",
    readMin: 5,
    category: "Design / Conversion",
    dek: "A template looks cheaper on day one. Over two years of fees, add-ons, and your own evenings, a custom website you own often costs less.",
    image: "/images/studio-desk.jpg",
    body: [
      "Custom website vs. template is usually sold as a simple choice: pay more now for custom, or pay less now for a template and get online this weekend. For a San Antonio small business, that framing misses the real question. The real question is what the site costs you over two years — in money, in your time, and in customers who looked at the page and quietly chose somebody else. A template is not automatically a bad buy, and a custom site is not automatically worth it. It depends on what the site has to do, how often it changes, and how much work you are willing to do yourself to keep a borrowed design looking like your business.",
      "Start with what a template actually is. You pick a layout somebody else built, drop in your logo, your photos, and your words, and publish. That is fine for a simple brochure page that rarely changes. The trouble starts when your business does not fit the boxes. Your menu has sections the template never planned for. Your booking flow needs a step the form cannot do. Your best photo is the wrong shape, so it crops badly on phones. You work around it, then work around the workaround. None of that shows up in the purchase price, but you pay for it every time you update the site, and your customers pay for it when the page is confusing to use.",
      "Then count the running costs honestly. A template site usually means a monthly platform fee, a theme or plugin renewals, and paid add-ons for the features the base plan leaves out — booking, a store, better forms, removing the platform's branding. One small fee looks harmless. Stacked over twenty-four months, with a renewal or two in between, the cheap option is often not cheap anymore, and you still do not own the thing you have been paying for. Stop paying and the site goes away. Compare that with a site you own outright, on hosting you chose. At N3xUs Konc3pt'z, web design is $375 flat and managed cloud hosting is $19.99 a month if you want us to run it. You can do that math on one line, and there is no surprise tier waiting in year two.",
      "Your time belongs in the math too. Somebody has to swap the photos, fix the hours, add the new service, and figure out why the contact form stopped sending. On a template, that somebody is usually you, at night, inside a builder you open twice a year and have to relearn every time. If an update takes you an evening, that evening had a value, even if no invoice ever showed it. A custom build can be set up so the things you change often are simple to change, and the things you never touch stay out of your way. And when you would rather not touch it at all, a scoped block of website work is $100 — you send the list, it gets done, and you get a written summary of what changed.",
      "There is also the cost nobody puts in a spreadsheet: looking like everybody else. Templates are sold to thousands of businesses, including businesses in your own trade here in South Texas. Customers may not know the word template, but they recognize the feeling — the same layout, the same stock-photo smile, the same vague headline about quality and service. If your work is better than the shop down the road, your site should not make you look identical to them. A custom site is built around your actual offer, your photos, your neighborhood, and the one action you want a visitor to take. That is not decoration. That is the difference between a page that gets read and a page that gets closed.",
      "None of this means every business needs custom web development at $675, or even a full custom design. If you are testing a new idea, a landing page at $150 is the honest tool — one offer, one form, no pretending it is a full site. If you need a handful of pages that present your business properly and grow with it, custom web design at $375 is usually where the two-year math turns. If the site itself has to do work — accounts, ordering, booking logic, tools talking to each other — that is web development, and forcing that into a template is where people waste the most money, because they pay for the template first and the real build second.",
      "So run the two-year test before you choose. Add up the platform fees, the theme and plugin renewals, the add-ons, and a fair price for your own evenings spent fighting the builder. Then ask what you own at the end of those two years, and whether the site looks like your business or like a rental. If the template still wins on that math, use it with a clear conscience. If it does not, we are a South Texas studio and we will build you a site you own, at a flat price, in plain language — and we will tell you straight if the cheaper option is the right one.",
    ],
  },
  {
    slug: "telegram-bot-automation-shop-orders",
    title: "Telegram bot automation for a shop: orders, FAQs, and follow-ups",
    date: "2026-12-17",
    readMin: 5,
    category: "Telegram / Bots",
    dek: "Telegram bot automation lets a small shop answer routine questions, take clean orders, and send useful follow-ups without tying up the person behind the counter.",
    image: "/images/work-zenith.jpg",
    body: [
      "Telegram bot automation sounds like something for a big company, but for a small shop in San Antonio it solves a plain problem: the same questions and small orders keep landing on the same person, usually while that person is helping someone in the store. Hours, location, whether an item is in stock, how to place an order, when a pickup will be ready — none of that needs a phone call, and none of it should wait until closing time. A bot in Telegram can answer the routine parts right away, collect an order in a clean format, and hand the rest to a human. It does not replace your staff. It stops them typing the same answer all day.",
      "Start with the questions you already get. If customers message you on Telegram, scroll back and write down what they actually ask, not what you wish they asked. For most shops it is a short list: hours, address, parking, payment options, delivery area, returns, and whether a specific item or service is available today. Those answers go into the bot as simple buttons or short commands, so a customer taps instead of typing a paragraph. Keep each answer short and current. A bot that gives last month's hours is worse than no bot, because the customer trusted it and drove over. Someone has to own those answers and update them when things change.",
      "Orders are where the bot earns its keep. Instead of a loose chat thread — a photo, then a size, then a name, then silence — the bot walks the customer through the order one step at a time: what they want, how many, pickup or delivery, name, and phone number. At the end it sends your team one complete message with everything in it, and sends the customer a confirmation that the order was received. Nothing gets buried, and nobody guesses which message belonged to which order. Be clear about what the bot is not doing, too. If a human still has to confirm stock or take payment, say so in the confirmation. A bot that promises more than the shop can deliver creates the exact mess it was supposed to prevent.",
      "Follow-ups are the third piece, and they should be useful, not noisy. A short message when an order is ready for pickup, a reminder the day before an appointment, or a note that a requested item is back in stock — those help the customer and cut down on 'is it ready yet?' calls. What does not help is blasting everyone on your list every time you feel like promoting something. People block bots that spam them, and once they block it, you have lost the channel for the messages that actually matter. Send follow-ups only when the customer asked for one or when it is about their own order. Keep the tone plain and make it easy to reach a person.",
      "Know the limits before you build anything. A bot is good at routine, repeatable steps with clear answers. It is bad at judgment calls: a complaint, a complicated custom request, a price negotiation, or anything where the customer is upset. Every flow needs an exit to a human who is actually watching it during open hours. Also think about where your customers actually are. If your buyers in South Texas live on WhatsApp or Facebook and nobody has asked about Telegram, a Telegram bot will sit unused no matter how well it is built. We will tell you that before we take your money, because a bot nobody opens is a waste of $50. The tool has to match the customers you have, not the ones a sales page imagines.",
      "Hosting and upkeep decide whether the bot still works in six months. A bot running on a laptop under the counter goes down when the laptop sleeps, updates, or loses power, and customers just see silence. It needs to run somewhere that stays on, restart itself if it crashes, and get checked when Telegram or a connected service changes something. Your prices and stock answers will change too, and those edits should be quick. At N3xUs Konc3pt'z, a custom Telegram bot is $50, flat, and managed bot hosting is $9.99 a month if you want us to run it and keep it online. If you would rather run it yourself, we hand it over with plain instructions. Decide who owns updates before launch.",
      "So is it worth it for your shop? If your team answers the same questions all day, takes orders through messy chat threads, or loses follow-ups because nobody wrote them down, yes — that is exactly the work a bot should take off your plate. If your customers never use Telegram, spend the money somewhere else first. We are a South Texas studio, we build custom bots for $50 with hosting at $9.99 a month, and we would rather build the smaller thing that actually gets used. Bring us the list of questions your customers keep asking, and we will tell you plainly which parts a bot can handle and which parts should stay with your people.",
    ],
  },
  {
    slug: "contractor-website-san-antonio-leads",
    title: "Contractor website San Antonio: what turns searches into calls",
    date: "2026-12-16",
    readMin: 5,
    category: "Web Design / San Antonio",
    dek: "A contractor website in San Antonio turns searches into calls with clear service pages, real job photos, honest reviews, and a phone number nobody has to hunt for.",
    image: "/images/work-crete.jpg",
    body: [
      "A contractor website San Antonio homeowners can trust has a simple job: answer the questions a worried homeowner is asking, then make it easy to call. When a pipe bursts, a roof leaks, or a remodel is ready to start, nobody is browsing for fun. They are comparing local companies on a phone, looking for proof you do the work they need, serve their part of town, and will actually pick up. If your site is vague, slow, or missing a phone number they can tap, the search does not turn into a call. It turns into a call to the next contractor on the list.",
      "Start with services, written the way customers search for them. Do not hide everything under one page that just says general contracting. Name the work plainly: kitchen remodels, bathroom remodels, roofing, concrete, fencing, plumbing, electrical, or whatever you truly offer, and give the bigger services their own pages. Each page should say what is included, what is not, how the process works, and what affects the price, without promising a number you cannot stand behind. Every homeowner is asking the same thing: do you do this job, and do you do it near me? Say your service area in plain words, list the neighborhoods and nearby towns you cover, and do not claim areas you will not drive to.",
      "Proof matters more than polish. Real photos of your own finished work, taken in good light, beat stock photos of a kitchen you did not build. Show before and after when you have them, name the type of job, and keep the gallery current instead of posting the same five pictures for three years. If you carry a license, insurance, or certifications for your trade, say so clearly and keep the details accurate. If you offer a warranty on your work, explain what it covers in plain language. Homeowners are letting you into their house and paying serious money. Anything that helps them verify you are a real local business lowers the risk they feel, and that gets the phone to ring.",
      "Reviews belong on the site, but they have to be handled honestly. Link to your Google Business Profile so people can read reviews where they were actually left, and make sure the business name, phone number, and service area match everywhere: your website, your Google listing, your truck, and your invoices. Mixed-up phone numbers and old addresses make a good contractor look careless. Ask satisfied customers for a review when the job is done, and reply like a professional, including to the hard ones. Never invent testimonials. One real review that mentions the job and neighborhood is worth more than a page of perfect quotes with no names.",
      "The call to action has to match how people actually hire. Put a tap-to-call phone number at the top of every page, and keep it visible on a phone without making anyone open a menu to find it. Add a short estimate form for people who would rather write than call, and ask only for what you need to respond: name, phone, type of job, area of town, and a few lines about the work. Say what happens next and how fast you usually reply, then actually do it. A form that goes to an inbox nobody checks is worse than no form at all. Test it yourself, on your own phone, and make sure the message lands where you will see it the same day.",
      "Speed and mobile layout are not extras for a contractor. Most of these searches happen on a phone, sometimes standing in a yard or a flooded kitchen, on a signal that is not great. Pages should load fast, text should be readable without zooming, and buttons should be big enough to tap with a thumb. Compress your job photos so the gallery does not drag the whole site down, and check the site on a real phone, not just on your office computer. A site that looks sharp on a big monitor but buries the phone number on mobile is built backwards for how your customers find you.",
      "So what does getting this right cost? At N3xUs Konc3pt'z, web design is $375 and web development is $675, both flat catalog prices. A clean site with service pages, a real photo gallery, reviews, service area, and a working estimate form is usually a design job. Custom tools, like a quote calculator, a customer portal, or connections to the scheduling and invoicing systems you already use, are development work. If you only need one page for a single service or a seasonal offer, a landing page is $150. If your current site is close and just needs the phone number fixed, a form repaired, or service pages added, website work is $100. Managed cloud hosting is $19.99 a month if you want updates, backups, and security handled for you, and SEO is $150 if you want help being found for the jobs you actually want. Tell us what work you want more of in San Antonio, and we will tell you plainly what your contractor website needs and what it does not. Reach us through N3xUsKonc3ptz.com.",
    ],
  },
  {
    slug: "restaurant-website-san-antonio-menu-online-ordering",
    title: "Restaurant website San Antonio: what yours needs in 2026",
    date: "2026-12-15",
    readMin: 5,
    category: "Web Design / San Antonio",
    dek: "A restaurant website in San Antonio has one job before anything else: show the menu, the hours, and how to order or book, fast, on a phone.",
    image: "/images/work-nights.jpg",
    body: [
      "A restaurant website San Antonio diners can actually use starts with the basics done right, not with a video background or a clever intro screen. When someone searches for a place to eat, they want three answers fast: what is on the menu, are you open, and how do they order, book, or get there. If your site makes them hunt for any of those, they will not call to ask. They will pick the next place on the list. That is true for a taco truck, a neighborhood cafe, and a white-tablecloth dining room alike, because the decision usually happens on a phone, often in a car, and it happens in about a minute.",
      "The menu is the heart of the site, so treat it that way. Put the real menu on the page as readable text, with current prices, not as a blurry photo of a printed sheet or a PDF that has to be pinched and zoomed. Keep it in one place so a price change is one edit, not a scavenger hunt across five pages. Mark the things people ask about every day: what is gluten-free, what is spicy, what can be made vegetarian, and what is only available at lunch or on weekends. If a dish is sold out for the season, take it off. A menu that does not match what the kitchen is serving tonight creates an argument at the table before anyone has ordered.",
      "Hours, location, and contact details belong where nobody has to search for them. Put today's hours and the address near the top of the home page and in the footer of every page, with a tap-to-call phone number and a link that opens directions. Holiday hours and private-event closures need the same treatment, updated before the day arrives, not after. This sounds too simple to mention, but out-of-date hours are one of the fastest ways to lose a first-time guest for good. Someone who drives across town to a locked door does not give you a second chance, and they tell people why.",
      "Online ordering and reservations are where you decide how much work the website should do. If you already use a ordering or booking platform that your staff actually checks, link to it clearly and keep the button label honest about where it goes. If orders still come in by phone, say so plainly and make the number easy to tap. What does not work is a form nobody monitors, or an order button that leads to a dead page. Whatever route you choose, test it the way a guest would: place a test order or booking on your own phone, see what confirmation arrives, and make sure the kitchen or host stand sees it in time to act on it.",
      "Photos matter, but they have to be your food, your room, and your people. A few clear, well-lit photos of real dishes and the actual dining room tell a guest more than a gallery of stock images that look like every other restaurant in Texas. Keep the files sized for phones so the page loads fast on a weak signal, and write a short description for each image so search engines and screen readers know what they are looking at. Update the photos when the menu changes with the seasons. If the site shows a patio that closed last year, the guest who came for that patio starts the meal disappointed.",
      "The rest of the site should answer the questions your staff hears on the phone. Do you take large parties, and is there a minimum? Is there parking, and do you validate it? Can someone buy a gift card, book a private room, or order catering, and who do they contact? Put those answers on their own simple pages so they can be found in search and linked from your social profiles. A short page for private dining or catering, with capacity, lead time, and a contact form that reaches a real inbox, will do more for bookings than a paragraph buried at the bottom of the home page.",
      "So what does getting this right cost? At N3xUs Konc3pt'z, web design is $375 and web development is $675, both flat catalog prices. A clean site with a readable menu, hours, directions, and links to the ordering or booking tools you already use is usually a design job. Custom ordering, gift cards, a dashboard your staff can update without calling a developer, or connections to the systems you already run are development work. If your current site is close and just needs the menu fixed, hours corrected, or an ordering link added properly, website work is $100. Managed cloud hosting is $19.99 a month if you want us to handle updates, backups, and security instead of adding them to your week. Tell us how guests find you and order from you today, and we will tell you plainly what your restaurant website needs and what it does not. Reach us through N3xUsKonc3ptz.com.",
    ],
  },
  {
    slug: "online-booking-website-small-business",
    title: "Online booking website for a small business: book online or just call?",
    date: "2026-12-14",
    readMin: 5,
    category: "Design / Conversion",
    dek: "An online booking website helps a San Antonio small business catch customers after hours, but the phone still matters — here is how to offer both without double-booking yourself.",
    image: "/images/work-smokes.jpg",
    body: [
      "An online booking website for a small business sounds like an obvious upgrade, and for a lot of San Antonio shops it is. A customer finds you at 9 p.m., picks a time, and wakes up booked instead of meaning to call you tomorrow and forgetting. But booking online is not automatically better than a phone call, and putting a form on your site without thinking it through can create double-bookings, no-shows, and a calendar nobody trusts. The right answer for most local businesses is not booking form or phone. It is both, set up so each one does what it is good at.",
      "Start with what your customers actually need to decide. If the appointment is simple — a haircut, a consultation, a table, a standard service with a set length and price — online booking removes friction. The customer sees open times, picks one, and gets a confirmation without waiting for you to answer. If the job needs a conversation first, because price depends on the details or you need to know what you are walking into, a call or a short request form works better. Forcing a complicated job into fixed time slots does not save time. It just moves the confusion to later, when you have to call anyway to sort it out.",
      "The biggest mistake we see is a booking form that is really just an email with extra steps. The customer fills it out, gets no clear confirmation, and has no idea whether they actually have an appointment. Meanwhile the request sits in an inbox nobody checks until morning. If you offer online booking, the customer should know right away whether the time is theirs or whether you still need to confirm it. Say which one it is on the page, in plain words. A request form is fine. Pretending a request is a confirmed booking is not, because the customer will plan around a time you never agreed to.",
      "Your calendar has to be the single source of truth, or the system falls apart. If walk-ins, phone bookings, and online bookings all land in different places, sooner or later two people will show up for the same slot. Before you add booking to a website, decide where every appointment gets written down, who can block off time, and how far ahead someone can book. Build in the real rules of your business: how long each service takes, buffer time between jobs, lunch, days off, and how late someone can cancel. A booking page that ignores those rules will happily sell times you cannot work.",
      "Reminders and no-shows are the other half of the decision. A phone booking at least puts a voice and a name together. An online booking can feel less real to the customer, which is why a confirmation right away and a reminder before the appointment matter. Keep the form short — name, phone or email, service, time, and anything you truly need to prepare — because every extra field gives someone a reason to quit halfway. Ask for a deposit only when no-shows are actually costing you money, and be clear about the cancellation policy before they pay, not after. The goal is a booking that sticks, not a form that looks impressive. Test the whole flow yourself on a phone before you send anyone to it: book a time, read the confirmation the way a customer would, cancel it, and make sure the slot opens back up. If any step confuses you, it will confuse them, and they will not call to explain why they gave up.",
      "Keep the phone number visible either way. Some customers in South Texas will always rather call, especially for a first visit, a bigger job, or anything urgent, and some will start booking online and get stuck on a question the form does not answer. A clear call button next to the booking button is not a failure of the website. It is how you avoid losing the people the form does not fit. The same goes for your hours, your address, and what happens after someone books. If a customer has to hunt for basic information, the booking system is not the problem. The page around it is.",
      "So what does this cost to build right? A simple booking request form on a clean site is a different job from real scheduling with live availability, calendar sync, reminders, and payments. At N3xUs Konc3pt'z, web design is $375 and web development is $675, both flat catalog prices, and which one your booking page needs depends on how much logic sits behind it. If your site is already live and you just need a scoped fix or a form added properly, website work is $100. Tell us how you take appointments today — phone, walk-ins, a paper book, an app you half-use — and we will tell you plainly whether online booking will help your business or just add another calendar to babysit. Reach us through N3xUsKonc3ptz.com.",
    ],
  },
  {
    slug: "website-security-basics-small-business",
    title: "Website security basics for a small business",
    date: "2026-12-13",
    readMin: 5,
    category: "Infra / Security",
    dek: "Strong passwords, real updates, tested backups, and a plan for when something goes wrong — the website security basics a San Antonio small business can actually keep up with.",
    image: "/images/work-host.jpg",
    body: [
      "Website security for a small business in San Antonio is not about buying the most expensive tool on the market. Most local shops do not have a full-time IT person, and they do not need one to keep a site reasonably safe. What they need is a short list of basics done right and kept up: strong passwords, updates that actually get installed, backups that actually exist, and a clear answer to who can get into the site and why. Skip those basics and even a good-looking website becomes an easy target. Do them, and you have handled the problems that cause most of the trouble we see.",
      "Start with passwords and access, because that is where a lot of break-ins begin. Every account tied to your site — hosting, domain, email, the site admin itself — should have its own long password, not the same one you use everywhere else. Turn on two-factor authentication wherever it is offered, especially on email, because whoever controls your email can usually reset everything else. Then look at who still has access. Old employees, a freelancer from two years ago, a cousin who helped once — if they no longer need in, take them out. Fewer accounts with access means fewer ways in, and it costs nothing but ten minutes of attention.",
      "Next is updates. If your site runs on a platform with plugins or themes, those pieces get security fixes for a reason, and leaving them old is like leaving a known broken lock on the door. The same goes for the server software underneath a custom site. Updates are not exciting, which is exactly why they get skipped until something breaks or gets hacked. A simple routine helps: check for updates on a set schedule, back up before you apply them, and confirm the site still works afterward. If you would rather not think about it at all, that routine is part of what managed hosting is for.",
      "Backups are the piece people only think about after they need one. A backup that lives on the same server as your site does not help much if that server is the thing that fails or gets compromised. You want copies kept somewhere separate, taken on a schedule, and — this is the part almost nobody does — restored once in a while to prove they work. An untested backup is a hope, not a plan. At N3xUs Konc3pt'z, managed cloud hosting is $19.99 a month and includes daily snapshots with rollback, TLS, a firewall, and a patch cadence, because those pieces belong together. Whether you host with us or somewhere else, ask the same question: if the site went down tonight, how fast could it come back, and who would do it?",
      "Then there is the front door itself. Your site should load over HTTPS, with a valid certificate, so information people send through forms is encrypted on the way. Forms are also where spam and abuse show up first, so a contact or booking form needs some protection against bots — rate limits, a challenge when something looks automated, and validation on the server side, not just in the browser. If your site takes payments, use a real payment processor and never store card numbers yourself. And be careful about what your site collects in the first place: every piece of customer information you keep is a piece you are responsible for protecting. Collect what you need, keep it only as long as you need it, and make sure the people who can see it are the people who should.",
      "Watch for the human side, too, because it catches South Texas businesses just as often as any technical flaw. Phishing emails that look like they came from your host, your domain registrar, or a payment company are designed to get you to type your password into a fake page. The defense is boring and it works: do not log in from a link in an email. Go to the site yourself, the way you normally do, and check there. Be suspicious of urgent messages about expiring domains or suspended accounts, and teach anyone who answers your business email to do the same. One careful habit like that stops a whole category of problems before they start.",
      "Finally, know what you would do if something did go wrong. Who do you call? Where are the backups? Who has the hosting login? Writing that down somewhere safe — not on a sticky note, and not only in one person's head — turns a panic into a procedure. If your site is already live and you are not sure where it stands, our website work block is $100 and covers security and dependency updates, with a backup taken before we touch production and a written summary of what changed. And if you are building new, security belongs in the build from the start, not bolted on after launch. A custom site from us — web design is $375, web development is $675 — is built with auth, roles, and session handling thought through up front. Reach us through N3xUsKonc3ptz.com and we will tell you plainly what your site needs, and what it does not.",
    ],
  },
{
    slug: "how-much-does-a-custom-discord-bot-cost",
    title: "How much does a custom Discord bot cost?",
    date: "2026-12-12",
    readMin: 5,
    category: "Discord / Pricing",
    dek: "A custom Discord bot is $50 at N3xUs Konc3pt'z, with hosting at $9.99 a month if you want us to run it — here is what that covers and when a free bot is enough.",
    image: "/images/work-zenith.jpg",
    body: [
      "How much does a custom Discord bot cost? That is the first question most people ask, and it deserves a straight answer before anything else. At N3xUs Konc3pt'z, a custom Discord bot is $50. That is a flat catalog price, not a starting-at number. If you run a community, a shop, or a crew here in San Antonio or anywhere in South Texas and you want a bot built for the way your server actually works, $50 is what the build costs. Hosting is separate, and we will get to that below, because the build and the running are two different things.",
      "First, be honest about whether you need a custom bot at all. There are free public bots that handle basic moderation, welcome messages, and music, and for a small server with friends, one of those may be plenty. Custom makes sense when the free bots almost do what you need but not quite — when you need your own commands, your own rules, your own roles and permissions, or a bot that talks to something else you run, like a website, a booking form, or an order list. If a free bot already does the job, use it and save your money. We would rather tell you that up front than sell you a build you did not need.",
      "What the $50 covers is the bot itself, built to a spec we agree on before any code gets written. That means slash commands your members can actually find, permissions set so the right people can run the right commands and nobody else can, moderation and logging so you can see what happened in your server and when, and a real database underneath so levels, points, settings, or records survive a restart. It can also mean an economy or XP system, a music queue, or an admin config channel so you can change settings without calling a developer. The point is that the bot fits your server instead of your server bending around a public bot's defaults.",
      "What drives the price up anywhere you shop for this work is scope, not mystery. A bot that answers a few commands is a small job. A bot that has to connect to outside systems, handle payments, keep complicated records, or run an AI feature for support or onboarding is a bigger one, because each connection is another thing that can break and another thing that has to be tested. That is also why a clear spec matters more than a long feature list. Before you pay anyone, you should be able to say in plain words what the bot does, who can use it, and what happens when something goes wrong. If a builder cannot explain the failure side — what the bot does when Discord is down, when a command is typed wrong, when the database cannot be reached — you are not getting a finished product, you are getting a demo.",
      "Hosting is the second cost, and it is the one people forget. A Discord bot is not a website you upload once and leave alone. It has to stay connected and running, all day, every day, or it simply is not there when a member types a command. You can run it yourself on a machine you keep on, and some people do. Or we can run it for you: managed bot hosting is $9.99 a month, with automatic restart if the bot crashes, daily backups of its data, and its token kept in encrypted storage instead of sitting in a file on someone's laptop. That token is the key to your bot — anyone who has it can act as your bot. Where the token lives and who can see it should be part of any price conversation, not an afterthought.",
      "So the honest total looks like this: $50 once for the custom Discord bot, and $9.99 a month if you want us to host it and keep it up. No percentage games, no quote that doubles after the first call, and no pretending hosting is free when it is really your old laptop in a closet. If you already have a bot and it keeps going down, or it was built by someone who has disappeared, that is a different conversation — sometimes the fix is hosting, sometimes it is a rebuild, and we will tell you which one it is before you spend anything. The same goes for Telegram, if that is where your customers actually are: a custom Telegram bot is also $50, with the same $9.99 a month hosting if you want us to run it.",
      "If you are pricing this out for a San Antonio business, a gaming community, a church group, a car club, or a shop that takes orders through Discord, start by writing down the three things you wish the bot did that your current setup does not. That short list is the spec, and it is what keeps the price at $50 instead of turning into a month of back-and-forth. Send that list through N3xUsKonc3ptz.com and we will tell you plainly whether a custom bot is the right tool, what it will do, and what it will cost — the build, the hosting, and nothing hidden in between."
    ],
  },
{
    slug: "dark-website-design-accessibility",
    title: "Dark website design that people can actually read",
    date: "2026-12-11",
    readMin: 5,
    category: "Design / Type",
    dek: "Dark backgrounds look sharp until nobody can read the text — here is how to keep a dark site readable, on a phone and in the sun.",
    image: "/images/work-nights.jpg",
    body: [
      "Dark website design is everywhere now. Open a phone at night and half the apps you use are dark — dark background, light text. It looks sharp, and for a lot of people it is easier on the eyes after dark. But a dark site that people cannot read is worse than a plain light one. If the text is grey on near-black, if the links disappear into the background, if the buttons are invisible until you hover over them, the design has failed at its one job: being read. Dark is a choice, not a shortcut, and it only works when the contrast is handled on purpose.",
      "Contrast is the whole job. On a light site, dark text on a white page does most of the work for you. On a dark site, you have to build that contrast yourself, line by line. Body text should be close to white — not a soft grey, not a muted silver. Grey body text on a dark background is the most common mistake we see, and it is the one that costs you the most readers. Headlines can be bolder and brighter, but the paragraphs people actually read need to be bright enough to scan at a glance, on a phone, in a parking lot, in sunlight. If a visitor has to squint, they are gone.",
      "Pure black and pure white are usually the wrong pair. A true black background with true white text can glare — the letters bleed into the dark around them, especially for people with astigmatism, and long pages get tiring to read. A very dark grey background with off-white text is easier on the eyes and still looks dark. The same goes for surfaces: cards, panels, and boxes on the page should be a step lighter than the background, not the same shade, so the page has depth instead of one flat black slab. Subtle steps are what make a dark page feel designed instead of unfinished.",
      "Links and buttons need the same attention. A dark page makes it tempting to use a dim accent color because it looks calm, but a dim link is a hidden link. Your accent — the color for links, buttons, and calls to action — has to be bright enough to spot without hunting. And do not rely on color alone: links in body text should be underlined, and buttons should have a solid fill or a clear border, so someone who cannot tell your accent from your body text still knows what to tap. A button that only shows up on hover does not exist on a phone.",
      "Photos and forms are where dark designs usually fall apart. A photo that looks great on a white page can turn muddy against a dark background, so images need to be checked in place, not just picked from a folder. Logos with a white box baked in look broken on a dark page — the logo file needs a transparent background, or a version made for dark surfaces. Forms are the same problem in a different shape: an input field with a thin grey border on a dark background is hard to find, and a label in small grey text is easy to miss. Fields need visible borders, labels that stay put, and a clear focus state so the person typing knows where they are.",
      "Accessibility is not a separate step here; it is the test of whether the design works. A dark site has to be readable for people with low vision, for older customers, and for anyone reading on a cheap phone in bright light. That means checking the contrast numbers, not just eyeballing it, and testing the site on a real phone instead of only on a big monitor in a dark room. It also means giving people a choice: respect the phone's own light or dark setting, and offer a toggle on the site itself. Some visitors will always prefer light, and forcing dark on them is the same mistake.",
      "Whether dark fits your business is a separate question from whether it is done well. For a South Texas bar, a tattoo studio, a late-night taco spot, or a music venue, a dark site can match the room your customers already walk into. For a dentist's office, a daycare, or a law firm, light usually fits better, because the feeling you are selling is open and calm. The design should match the customer, not the trend — the trend will move on in a year, and your customers will still be the same people.",
      "If your site is already dark and hard to read, or you want a new site built dark from the start, that is a web design project — $375, and the contrast work is part of it, not an add-on. If the site is fine and only the dark mode needs fixing, a scoped fix is website work at $100. Either way, the test is the same: open it on your phone, outside, in the sun, and read it like a customer would. If you can read every word without squinting, it is done. If you cannot, it is not finished yet — no matter how good it looks in a screenshot. Get in touch through N3xUsKonc3ptz.com and we will take a look."
    ],
  },
{
    slug: "api-integration-small-business-tools",
    title: "API integration for a small business: connecting the tools you already use",
    date: "2026-12-10",
    readMin: 5,
    category: "API / Engineering",
    dek: "Your booking system, payment processor, and email list already work. An API is what makes them work together, so you stop being the connection between them.",
    image: "/images/work-pulse.jpg",
    body: [
      "API integration for a small business sounds like something only a big company pays for. It is not. If you run a shop in San Antonio and your booking system, your payment processor, and your email list each live in their own little world, you are already paying for the problem an API fixes. An API — short for application programming interface — is just the agreed-upon way two programs talk to each other. When your website takes an order and your inventory sheet updates itself, that is an API doing the talking. No one on your staff has to retype anything, and nothing gets lost between one screen and the next.",
      "Most small businesses already own the pieces. You probably have a website, a way to take payments, a way to book appointments or take orders, and a way to email customers. The trouble is that none of them know about each other. A customer books through your site, and you find out because you checked the booking app. They pay, and you find out because you checked the payment app. They ask a question, and you answer from memory because the order details are in a third place. Each tool works fine on its own. Together they make you the connection between them, and that connection is you doing the same copying and checking all day.",
      "That manual work is the real cost. It is not dramatic. It is ten minutes here, a missed order there, a customer who got the wrong pickup time because the details were copied from one place to another by hand. It adds up the same way any slow leak does. An integration replaces the copying with a rule: when this happens in one tool, do that in the other. A new order on the website creates a row in your order sheet. A new booking adds the customer to your email list. A payment confirmation sends the receipt and updates the customer record. You set the rule once, and it runs every time.",
      "Not everything needs to be connected, and that is worth saying plainly. If you take a handful of orders a week and one person handles all of them, copying the details by hand is fine. Integration earns its keep when the volume gets high enough that the copying starts causing mistakes, or when the same information has to live in three places and you are the one keeping them in sync. A good test is simple: if you have ever found out about an order, a booking, or a payment late because you had not checked the right app yet, you have a connection problem, not a staffing problem.",
      "The other thing to know is that not every tool can be connected. Some apps offer a proper API and some do not, and the ones that do not will not open up just because you ask nicely. Before you buy a new booking system, payment processor, or email tool, ask whether it connects to the tools you already use. It is a boring question, and it saves real money later. The tools that work together are the ones that save you time. The ones that do not become another dashboard you have to check.",
      "Here is what one connection looks like in practice. A customer orders pickup through your website on a Friday evening. Without an integration, that order sits in the website dashboard until someone checks it, then gets retyped into the kitchen sheet, then the customer gets a text from a different phone. With the connection in place, the order lands in the kitchen sheet the moment it is paid for, and the customer gets a confirmation with the pickup time automatically. Nobody did anything extra. The order did not get faster because anyone worked harder. It got faster because the information stopped waiting on a person to carry it from one place to another. That is the whole point of an integration: the work still happens, but the carrying does not.",
      "What does it cost to get this done? A single connection — your contact form feeding your email list, your online orders landing in a spreadsheet — is the kind of job our API Development service covers, at $100. A bigger build, like a custom ordering flow or a full store tied into your inventory, falls under web development, at $675. Either way, the price is for the connection itself, not for a new system. You keep the tools you already like. We just make them talk to each other.",
      "If this sounds like your setup, start by writing down the tools you use and where the information stops moving. The list is usually short: website, payments, bookings, email. Mark the places where you copy something from one to another by hand. Those are the connections worth building first. You do not need to connect everything at once. One connection that removes the daily copying is worth more than a plan to automate the whole business someday. Fix the handoff that costs you the most time, then do the next one."
    ],
  },
{
    slug: "landing-page-conversion-one-offer",
    title: "Landing page conversion: how to choose the one offer your page should make",
    date: "2026-12-09",
    readMin: 5,
    category: "Design / Conversion",
    dek: "A landing page that asks for five things gets none of them. Choosing one offer — and building the whole page around it — is what turns visitors into calls.",
    image: "/images/studio-desk.jpg",
    body: [
      "A landing page has one job, and most of them try to do five. A visitor in San Antonio clicks an ad or a search result, lands on your page, and finds a menu, three different services, a newsletter signup, and a button that says Learn More — so they do none of it and leave. Landing page conversion is not about design tricks or a clever headline. It is about giving one person one clear thing to do, and making it obvious what happens when they do it. If your page cannot answer that in five seconds, the design does not matter.",
      "Start with what an offer actually is. An offer is not a discount and it is not a slogan. It is the trade your page is proposing: the visitor gives you something — a phone number, an email address, a few minutes on a call — and gets something specific in return. A free quote for a roof repair. A booked appointment for a haircut. A call back within the hour. The offer is the reason the page exists, and everything else on the page — the headline, the photo, the form — is there to make that one trade easy to say yes to.",
      "The most common mistake is putting more than one offer on the page. A contractor's landing page asks visitors to get a quote, download a guide, follow the business on social media, and call for emergencies, all at once. Each extra option gives the visitor another reason to decide later, and later means never. A page with one offer is not a page with less on it. It is a page where every line points the same way, so the visitor never has to stop and figure out what you want them to do.",
      "So how do you choose the one offer? Pick the thing the customer who lands on this page already wants. The page is not the place to introduce your whole business. It is the place to finish the thought that brought the visitor here. If the ad said free estimates, the offer is a free estimate, not a newsletter. If the search was for emergency plumbing in San Antonio, the offer is a call now, not a contact form that promises a reply in two days. Match the offer to the moment, and the visitor does not have to think. They just have to act.",
      "Make the offer concrete and low risk. Vague offers do not convert because nobody knows what they are agreeing to. Get started means nothing. Get a written quote by tomorrow means something. Book a free 15-minute call tells the visitor exactly how much time it costs and what they get out of it. The best offers for a South Texas business are usually the simplest ones: a quote, a booking, or a call. If your offer needs a paragraph to explain, it is not an offer. It is a pitch, and a pitch belongs somewhere else.",
      "Once the offer is chosen, the rest of the page is simple. The headline says what the visitor gets. One or two lines say why they should believe it — real photos of your work, your service area, your hours. The form asks for the least you need to deliver on the offer: a name and a phone number will do for most local businesses. The button repeats the offer in plain words, like Get my free quote, instead of Submit. The same button can appear twice on a longer page, but it should always say the same thing, because the page only ever asks for one thing.",
      "Once the page is live, the offer tells you whether it works, and the numbers are plain. Count the visitors, count the calls and form fills, and divide. If a hundred people land on the page and two of them reach out, the offer or the page needs work — not a bigger ad budget. Change one thing at a time: the offer first, then the headline, then the form. A small business in San Antonio does not need a testing tool or a dashboard full of charts. It needs to know whether the page earns its keep, and the answer is in the phone log, not in a report.",
      "If your current page asks visitors to do three things, fixing it does not mean starting over. Pick the offer that brings in the customers you actually want, take the rest off the page, and let the page do its one job. A landing page is $150, web design is $375, and web development is $675 when the page has to do real work like booking or ordering — final prices, not starting points. Send a brief to studio@n3xuskonc3ptz.com or call 210-275-1837, Monday to Friday, 09:00 to 18:00, and tell us what you want the page to do. We will tell you what it takes, in plain terms, before you pay anything."
    ],
  },
{
    slug: "south-texas-web-design-mistakes",
    title: "The South Texas web design mistakes we see most from local businesses",
    date: "2026-12-08",
    readMin: 5,
    category: "Web Design / South Texas",
    dek: "Most South Texas business websites do not fail because of one big problem. They fail because of five small ones, and every one of them can be fixed.",
    image: "/images/work-crete.jpg",
    body: [
      "The South Texas web design we get asked to fix did not start out broken. It started out as a favor, a template, or a quick job from someone who meant well — a cousin who knows computers, a page builder with a free trial, a designer who disappeared after launch. The owner did the sensible thing: they needed a website, they got one, and they went back to running the business. Months or years later, the site is still there, quietly working against them. The phone number is old. The menu is from two years ago. The photos are stock images of a town that is not theirs. None of it happened on purpose. It happened because nobody was looking after the site, and the mistakes that pile up on a South Texas business website are almost always the same ones.",
      "The first mistake is the site does not say what the business does, or where it does it. A customer lands on the page and sees a big photo, a clever slogan, and a menu that says Home, About, Services, Contact. None of that tells them whether this is the shop they were looking for. A San Antonio customer searching for a mechanic, a bakery, a contractor, or a salon needs three things in the first few seconds: what you do, where you are, and how to reach you. If those are buried or missing, the customer does not go looking. They go back to the search results and call the next business on the list. A website is not a brochure. It is the front door, and the front door needs a sign.",
      "The second mistake is the phone. Most customers who find a South Texas business on their phone want one thing: to call, get directions, or check the hours. Too many local sites make all three hard. The phone number is a picture instead of a link, so tapping it does nothing. The address is written out in a paragraph instead of a map link, so the customer has to copy it into their maps app by hand. The hours are on a different page, or missing, or wrong since the last time they changed. A site that works on a desktop and fights you on a phone is a site that loses the customers who matter most, because most local searches happen on a phone, in a car, or standing outside the shop.",
      "The third mistake is the site looks like every other site. A template with stock photos of smiling strangers and a paragraph of generic text about quality service and customer satisfaction could belong to any business in any town. It tells a customer nothing about this business, and it gives them no reason to choose it over the one down the road. Real photos of the shop, the staff, and the work cost nothing extra to take and change everything about how a site feels. A South Texas business does not need a website that looks expensive. It needs a website that looks like itself.",
      "The fourth mistake is the site never changes. A website that still lists a menu from 2024, a service the business stopped offering, or a price that moved twice since then is worse than no website at all, because it lies to the customer before they ever walk in. The fix is not complicated. It is regular: a standing habit of updating the hours, the prices, and the photos whenever they change in real life. That is what managed hosting is for. Ours is $19.99 a month and covers the hosting, the security certificate, the backups, and the updates, plus small changes like new hours or a swapped photo, so the site stays true without becoming another job on the owner's list.",
      "The fifth mistake is treating the website like a project that ends. A business pays for a site, it launches, and everyone moves on. But a website is a working address, not a finished object. The software underneath it gets updates. The certificate that puts the padlock in the browser expires on its own schedule. The contact form breaks quietly and nobody notices for a month. A site nobody looks after does not stay the same — it slowly goes out of date, and every wrong detail on it is a customer who decides to call someone else. The businesses with websites that work are not the ones that spent the most — they are the ones whose sites get looked after.",
      "If your site has two or three of these mistakes, it is not a disaster. It is a list, and a list can be fixed. Start with the three questions a customer asks first: what you do, where you are, and how to reach you. Fix those on the front page before anything else. Then fix the phone number, the hours, and the photos. A full web design is $375 and a landing page is $150, and if the site has to do real work like booking or ordering, web development is $675 — final prices, not starting points. Send a brief to studio@n3xuskonc3ptz.com or call 210-275-1837, Monday to Friday, 09:00 to 18:00, and tell us what your site gets wrong. We will tell you what it takes to fix it, in plain terms, before you pay anything."
    ],
  },
{
    slug: "discord-bot-hosting-why-your-bot-keeps-going-down",
    title: "Why your Discord bot keeps going down, and what Discord bot hosting fixes",
    date: "2026-12-07",
    readMin: 5,
    category: "Hosting / Bots",
    dek: "A Discord bot that keeps going down usually does not have a bot problem — it has a hosting problem, and here is what actually keeps one online.",
    image: "/images/work-pulse.jpg",
    body: [
      "If you run a Discord server for your business in San Antonio, you have seen it happen: the bot goes quiet right when your community is busiest. Orders stop coming in, new members get no welcome message, and the questions your bot used to answer start piling up in the general channel. The problem is rarely the bot itself. It is where the bot lives. Most small business bots run on someone's laptop, a home computer, or a cheap server that nobody is watching. Discord bot hosting is the fix for that — a place for the bot to run that stays on, stays connected, and gets looked after when something goes wrong.",
      "A Discord bot is a small program that has to stay connected to Discord every second it is supposed to work. The moment the computer it runs on goes to sleep, loses its internet connection, or gets restarted for an update, the bot drops off. That is why bots that run on a laptop go down at night, when the laptop lid closes, and why bots on a home computer go down when the power blinks or the internet drops. The bot did not break. It just lost its home. And because the bot is silent when it is down, nobody notices until a customer complains or an order goes missing.",
      "The other common setup is a VPS, a virtual private server, which sounds like the right answer and often is not — at least not on its own. A VPS is a rented slice of a server, and it will keep running when your laptop is off. But everything else is your job: the updates, the security patches, the certificate, the restarts when the bot crashes, the watching. A bot on a VPS goes down for a different set of reasons than a bot on a laptop. The server runs out of disk space because the logs were never cleaned up. An update reboots the machine at 2 a.m. and the bot never starts back up. The bot hits an error, stops, and nobody is watching to start it again. The monthly price looks small because the work is not included.",
      "Managed bot hosting is the difference between renting a server and hiring someone to look after it. The bot runs on a server that is always on, and someone else handles the parts you never see: the updates, the restarts, the monitoring that notices the bot is down before your customers do. If the bot crashes, it gets started again on its own. If the server needs a patch, it gets patched. You do not have to learn how to run a server to keep a bot running, and you do not have to check on it every morning to see if it survived the night.",
      "What to look for is simple. First, uptime that someone is actually responsible for — if the bot goes down, who notices, and how fast does it come back? Second, automatic restarts, so a crash at 3 a.m. fixes itself instead of waiting until you wake up. Third, updates to the bot when your business changes: new prices, new hours, new answers. A bot is only as good as the information it has, and a bot that still quotes last year's menu is worse than no bot at all. And fourth, a plain price. Ours is $9.99 a month for managed bot hosting, and a custom Discord or Telegram bot is $50 to build. Those are final prices, not starting points.",
      "There are two cases where a VPS still makes sense. If your bot does something unusual — heavy work, a big database, a connection to systems a managed host does not support — you may need your own server, and that is a real engineering decision, not a cost-saving one. And if you enjoy running servers and have the hours to spare, a VPS is a fine hobby. But if the bot is a business tool, the question is not what the server costs. It is what an hour of downtime costs you in missed orders, unanswered customers, and a community that learns not to rely on the bot. Most small businesses in San Antonio do not need a server. They need the bot to be there when a customer talks to it.",
      "If your bot keeps going down, start with the honest check: where does it live right now, and who notices when it stops? If the answer is a laptop in the back room, that is the problem, and it is a cheap one to fix. Send us the bot, or tell us what you need it to do, and we will build it for $50 and host it for $9.99 a month — always on, watched, and restarted before your customers notice it was gone. You can reach the desk at studio@n3xuskonc3ptz.com or 210-275-1837, Monday to Friday, 09:00 to 18:00."
    ],
  },
{
    slug: "what-happens-after-your-website-launches",
    title: "What happens after your website launches: your website maintenance plan",
    date: "2026-12-06",
    readMin: 5,
    category: "Studio / Process",
    dek: "Launch day is the day the site starts working. A website maintenance plan is the small, regular work that keeps the hours, prices, and phone number true after it — here is what it covers and what it costs.",
    image: "/images/work-crete.jpg",
    body: [
      "Launch day feels like the finish line, and it is not. The day your website goes live is the day it starts working for your business, and a website is only as good as the information on it the week after launch, the month after, and the year after. That is what a website maintenance plan is: the small, regular work of keeping the site true — the hours right, the prices right, the phone number working, the pages loading fast. A site nobody looks after does not stay the same. It quietly goes out of date, and every wrong detail on it is a customer who decides to call someone else.",
      "The first week after launch is the one to watch closely. Every form on the site should be filled in and submitted for real, to make sure the message actually reaches you. The phone number should be tapped on a phone, not just looked at on a desktop. If the site takes bookings or orders, run one through end to end. Check it on a phone on a cellular connection, the way your customers will see it, not only on the office wifi. Most problems after a launch are small — a form that sends to the wrong inbox, a link that points at the old page, a photo that never got swapped — and they are cheap to fix in the first week and expensive to find three months later, after customers have already hit them.",
      "After that, the work settles into a rhythm. Hours change. A menu changes. A service gets added or dropped. A price moves. Every one of those changes has to reach the website, or the website starts lying about your business. The software underneath needs the same attention: the platform the site runs on gets updates, and those updates close holes that get found sooner or later. Backups need to actually exist and actually restore, not just be a setting someone turned on once. The security certificate that puts the padlock in the browser expires on its own schedule, and it will not warn you first. None of this is complicated work. It is regular work, and regular is the part most businesses skip.",
      "What goes wrong without a plan is never dramatic. It is slow, and it is quiet. The certificate expires on a Friday night and the site shows a warning all weekend. A form breaks after an update and nobody notices for a month, because the customers who tried it just called a competitor instead of telling you. The site gets slower as images pile up and nothing gets cleaned out. The hours on the site say one thing and the door says another, and the customer who drove over on the strength of the website leaves a review about it. None of this shows up as a bill or an alert. It shows up as fewer calls, and by the time someone notices, the fix costs more than the maintenance would have.",
      "A maintenance plan is just the answer to one question: who does the work, and when. Ours is straightforward. Managed site hosting is $19.99 a month, and it covers the hosting, the security certificate, the backups, and the updates — the parts you never see, which are the parts that matter most when something breaks. Small changes to the site — new hours, a new price, a swapped photo — get handled as part of looking after it, instead of turning into a separate project every time. If the site needs more than maintenance, like a new page or a new feature, that is a separate job with a separate price: a landing page is $150, web design is $375, web development is $675 when the site has to do real work like booking or ordering. The plan is for keeping what you already have working, not for rebuilding it.",
      "Some of it you can do yourself, and you should, if you have the time. Nobody knows your business better than you do, and updating your own hours or menu is a ten-minute job when the site is built to be updated. What you should not do yourself is the server work — the updates, the backups, the certificate, the watching — unless you enjoy it and have the hours to spare. The test is simple: if an hour of your time is worth more than an hour of someone else keeping the site running, hand it over. If the site is a single landing page with a phone number on it, there is very little to maintain and you probably do not need a plan at all. A real website with pages that change, a form, or a booking flow needs someone minding it, whether that is us or someone else.",
      "If your website is already live and nobody is looking after it, start with the honest check: open it on your phone, tap the number, fill in the form, and read the hours. If anything on it is wrong, that is the maintenance it has been waiting for. Send us the address and we will tell you what is actually running, what is out of date, and what it needs — in plain terms, before you pay anything. You can reach the desk at studio@n3xuskonc3ptz.com or 210-275-1837, Monday to Friday, 09:00 to 18:00.",
    ],
  },
{
    slug: "seo-basics-small-business-website-2026",
    title: "SEO basics for a small business website in 2026",
    date: "2026-12-05",
    readMin: 5,
    category: "SEO / Basics",
    dek: "SEO for small business means making sure people in San Antonio who search for what you do can find your website — and that it looks like the right answer when they do.",
    image: "/images/hero-studio.jpg",
    body: [
      "SEO for small business is not a trick and it is not a mystery. It is the work of making sure that when someone in San Antonio searches for what you do, your website shows up, and when it shows up, it looks like the right answer. Most small business owners have heard the term and never had it explained in plain words, so they either ignore it or pay someone who talks around it. The basics are simpler than the industry makes them sound, and most of them are things you can check yourself in an afternoon.",
      "Start with the search itself. Open your phone and search for the thing you sell, the way a customer would. Type the words your customers would type and look at what comes up. The businesses at the top have one thing in common: their websites say clearly what they do and where they do it. Google cannot rank a page it cannot understand, and it understands plain words better than clever ones. If your home page says “welcome to our website” and never says what you sell or where you are, Google has nothing to rank you for. Put the words your customers use on the page, in the headline and in the first paragraph, and you have done the first half of SEO.",
      "The second half is your Google Business Profile. It is free, it takes about half an hour to set up, and for a local business in San Antonio it matters more than anything else on this list. When someone searches for a business near them, the map and the short list of businesses underneath it come from those profiles, not from your website. Fill it in completely: the right name, the right address, the right hours, the right phone number, and photos of the actual business, not stock photos. Keep it updated when the hours change. Answer the reviews people leave, good and bad, in plain words. A profile that is filled in and looked after will outrank a nicer website with an empty profile, because Google trusts the business that looks alive.",
      "Then come the pages. A website with one page can only be found for one thing. A website with a page for each service, each written in plain words, can be found for all of them. A plumber who has a page for drain cleaning, a page for water heaters, and a page for emergency calls will show up for all three searches. A plumber with one page that lists everything in a bullet list will show up for none of them, or only for the business name. Each page needs one job, one subject, and words a customer would actually use. Do not write for a search engine. Write the page the way you would explain the service to a customer standing in front of you, and the search engine will understand it, because that is what it is built to do.",
      "The technical parts matter, but they are not complicated. The site has to load fast on a phone, because that is where most of your customers are. The text has to be big enough to read without pinching the screen. The phone number has to be a tap, not a picture of a number. The site has to work over a secure connection, the little lock in the address bar, because browsers warn people away from sites that do not have it. None of this is advanced. It is the same as keeping the front door of your shop in good repair. A site that is slow, hard to read, or hard to reach will lose customers before they ever read a word on it, no matter how good the words are.",
      "What SEO does not do is also worth saying plainly. It does not bring customers overnight. A new page can take weeks to show up in results, and a new site can take months to settle into the place it deserves. Anyone who promises you the top of Google in a week is selling you something that will not last, or that will get your site pushed down when it is caught. It does not replace a good website, a good service, or a customer who had a good experience and told a friend. What it does, done steadily, is make sure the people who are already looking for what you do can find you, and that when they find you, the site tells them plainly what you do, where you are, and how to reach you.",
      "If you want a place to start, start with the three things above: the words on your home page, your Google Business Profile, and one page per service. That is most of the work, and you can do all of it without paying anyone. If you would rather hand it over, our SEO service is $150, and we will look at the site, tell you what is actually wrong with it in plain terms, and fix it. A website from us is $375 for web design, or $675 for web development when the site has to do real work like booking or ordering. You can reach the desk at studio@n3xuskonc3ptz.com or 210-275-1837, Monday to Friday, 09:00 to 18:00."
    ],
  },
{
    slug: "how-to-write-website-copy-that-sells",
    title: "How to write website copy that sounds like your business",
    date: "2026-12-04",
    readMin: 5,
    category: "Design / Conversion",
    dek: "Good website copy sounds like the person behind the business, not like a template. Here is how to write it in plain words a customer in San Antonio can trust.",
    image: "/images/studio-desk.jpg",
    body: [
      "Website copywriting for a small business is simpler than most people make it, and harder than a template makes it look. The job of the words on your site is to tell a visitor in San Antonio what you do, who you do it for, and what they should do next — in the time it takes to read one paragraph. If the words sound like your business, the visitor trusts you. If they sound like every other website on the internet, the visitor leaves and tries the next result. The difference is not talent. It is whether you wrote for the customer standing in front of you or for a search engine you have never met.",
      "Start with what you do, in plain words, at the top of the page. A visitor should know in five seconds whether you are the business they were looking for. If you run a tire shop on the South Side, say so. If you fix air conditioners across Bexar County, say that. The businesses that lose customers are not the ones with bad websites; they are the ones whose websites make a visitor work to figure out what they sell. Put the answer first, then the detail. A headline that says what you do beats a clever slogan every time, because a customer searching for help does not want to be entertained. They want to know they are in the right place.",
      "Write the way you talk to a customer who walks in. Listen to yourself the next time someone asks what you do. You do not say \"we leverage synergistic solutions to deliver best-in-class outcomes.\" You say what the job is, how long it takes, and what it costs. That is the voice your website needs. Read every line out loud before it goes on the page. If you would not say it to a customer face to face, do not put it on the site. If it sounds like something a real person would say, keep it. This one test fixes more bad copy than any course or template ever will.",
      "The words that matter most are the practical ones: what it costs, when you are open, where you are, and how to reach you. Customers come to a small business website with a short list of questions, and the same five come up every time — your hours, your location, your prices, whether you can do the job, and how to get hold of you. Answer them early and answer them honestly. A price on the page is not a risk. It is the reason a serious customer calls instead of a curious one browsing. A service page that hides its price is a page that sends the customer to the competitor who shows theirs.",
      "Cut the words that say nothing. \"Welcome to our website\" says nothing. \"We are committed to excellence\" says nothing. \"Our team of professionals\" could describe any business in the city. Every sentence on your site should earn its place by telling the visitor something they did not know or helping them decide something. If a line could appear on a plumber's site, a bakery's site, and a law firm's site without changing a word, it is not doing any work for you. Delete it and say something only your business can say: the neighborhood you serve, the work you are proud of, the reason you started.",
      "Give every page one job. The home page tells a visitor what you do and points them to the next step. A service page explains one service, who it is for, and what it costs. A contact page makes it easy to call, message, or find you. When a page tries to do everything — tell the company history, list every service, and sell a special offer at the same time — it does none of it well. One page, one job, one clear next step. A visitor who knows what to do next is a visitor who might actually do it.",
      "If you are stuck, start with what your customers already ask you. Write down the five questions you answer most often, and answer them on the page in your own words. That is your copy. It will sound like you because it is you, and it will work because it answers the questions real people are already asking. A custom website from us is $375 for web design, or $675 for web development when the site needs real features like booking or ordering. A landing page is $150 when one page with a phone number is all the business needs. If you want us to write the words too, send us the answers to those five questions and we will build the page around them. You can reach the desk at studio@n3xuskonc3ptz.com or 210-275-1837, Monday to Friday, 09:00 to 18:00.",
    ],
  },
{
    slug: "discord-vs-telegram-bot-which-one",
    title: "Discord vs Telegram bot: which one fits your community?",
    date: "2026-12-03",
    readMin: 5,
    category: "Discord / Telegram",
    dek: "Discord is a clubhouse and Telegram is a messenger, and the bot does its job in whichever room your customers already use. Here is how to pick, and what the bot actually does once it is there.",
    image: "/images/work-zenith.jpg",
    body: [
      "The Discord vs Telegram bot question comes up in almost every conversation we have with a San Antonio business that wants a bot. Both platforms do the same job: answer the questions your customers ask ten times a day, take an order, and hand the conversation to a person when something goes wrong. The difference is not the bot. It is the room the bot works in. Discord is a clubhouse where people hang around and talk to each other. Telegram is a messenger people already use to talk to their friends, their family, and their favorite shop. Pick the room your customers are already in, and the bot does its job. Pick the wrong room, and even a good bot sits there unused.",
      "Discord works best when your customers are a community, not just a list of buyers. That is the gaming group that plays together every night, the hobby shop with regulars who trade tips, the local scene that wants a place to gather. A Discord server gives those people channels to talk in, roles that mark who is a regular and who is staff, and voice rooms for the times typing is too slow. A bot in that server can welcome new members, hand out roles, post announcements, keep the order channel tidy, and answer the questions that come up in public so the whole room sees the answer. What it does well is group life. What it does badly is a quiet one-to-one conversation with a customer who just wants to know if you are open.",
      "Telegram works best when your customers are people who message you, not people who join you. Most of your customers already have Telegram on their phone, and they do not need to learn anything new to use it: they open a chat, type a question, and the bot answers. There is no server to join, no roles to figure out, no channel list to scroll through. For a restaurant taking orders, a shop answering questions about stock, or a service business booking appointments, that is the whole job. The bot talks to one customer at a time, takes the order, sends a confirmation, and hands the chat to a person when the question is one it cannot answer. It is closer to a phone call than a clubhouse, and for most small businesses in South Texas, that is what customers actually want.",
      "The practical differences are small, but they decide the answer. On Discord, your customer needs the app installed and has to join your server before the bot can help them, which is one step too many for someone who just wants to place an order. On Telegram, the customer only needs a chat, and the conversation is private by default, which suits orders, addresses, and payment questions. On Discord, a bot can moderate a room, run events, and keep a community organized. On Telegram, a bot is better at a straight line from question to answer to order. Neither platform is better in general. Discord is better at a crowd. Telegram is better at a customer.",
      "What the bot does is the same on both, and it is worth being plain about. It answers the five questions you get asked most: your hours, your address, your prices, whether something is in stock, and how to order. It takes the order in the same steps your staff would, and it sends a confirmation so the customer knows it went through. It does not sell for you, it does not fix a bad menu, and it does not make customers appear. It is only as good as the information you give it. If your prices change and nobody updates the bot, it will confidently quote the old price. The setup is the real work: writing clear answers, laying out the order flow the way your staff actually works, and deciding what the bot handles and what goes straight to a person.",
      "So the choice is simple, and it has nothing to do with which app you like more. Look at where your customers already talk to you. If they are in a Discord server you run, or in one you could run, build the bot there. If they message you on their phones, or would if you gave them a button to tap, build it on Telegram. If they are in both places, start with the one that takes the orders today and add the other one later, because a bot in the wrong room is a bot nobody uses. A custom Discord or Telegram bot from us is $50, and managed bot hosting is $9.99 a month, which covers keeping it online, updated, and watched so it does not quietly stop answering while you are busy with customers.",
      "If you are still not sure, the answer is in your own phone. Open the last ten messages from customers and count where they came from. That is where the bot belongs. Send us what the bot needs to know — your menu or price list, your hours, your address, and the five questions you answer most — and we will build it around your business, test the order flow with you, and hand over something your customers can use the same day. You can reach the desk at studio@n3xuskonc3ptz.com or 210-275-1837, Monday to Friday, 09:00 to 18:00.",
    ],
  },
{
    slug: "website-redesign-signs-san-antonio",
    title: "Seven signs your San Antonio business needs a website redesign",
    date: "2026-12-02",
    readMin: 5,
    category: "Web Design / San Antonio",
    dek: "A website redesign is not about chasing a new look. It is about whether your site still gets found, loads fast, and turns a visit into a call. Here are seven signs it has stopped doing that.",
    image: "/images/work-nights.jpg",
    body: [
      "A website redesign in San Antonio is not about chasing a new look. It is about whether your site is still doing its job: getting found, loading fast, and turning a visit into a call, a booking, or an order. Most business owners can feel when their site has stopped working, but it is hard to tell whether the problem is the design, the words, or the way it was built. Here are seven signs that the site itself is the problem, and that patching it one more time will cost more than starting over.",
      "The first sign is that the site looks wrong on a phone. Most of your customers will meet your business on a phone, standing somewhere, doing something else. If the text is too small to read, the buttons are too close together to tap, or the menu opens and covers the phone number, those customers are gone before they ever read what you do. A site that was built for a desktop screen and squeezed onto a phone is not a mobile site. It is a desktop site that happens to load on a phone, and it will lose you the customers who matter most.",
      "The second sign is that the site is slow. Not a little slow — slow enough that you notice it yourself when you open it on your own phone. The usual causes are images that were never resized, a template that loads features you never use, and hosting that was chosen because it was cheap. A slow site does not get a second chance. The customer does not know why it is slow and does not care. They tap the next result.",
      "The third sign is that the information on the site is wrong, and fixing it is a chore. The hours are from two years ago. The menu lists dishes you stopped serving. The services page describes work you no longer do. If updating a phone number means emailing someone, waiting a week, and paying for the change, the site is working against you. A site you cannot update will lie to your customers, and every wrong detail is a reason to go somewhere else.",
      "The fourth sign is that the site does not say what you do, clearly, in the first few seconds. A visitor should be able to land on your site and know, without scrolling, what the business is, where it is, and what to do next. If the headline is a slogan nobody understands, the photos are stock images of a different city, and the phone number is buried at the bottom, the site is making people work to give you money. A business in San Antonio should sound like one, not like a template that could belong to anyone, anywhere.",
      "The fifth sign is that the site brings in almost no calls, bookings, or orders — or you have no idea whether it brings in any at all. A website that cannot be measured is a website that cannot be improved. If there is no way to tell whether a call came from the site, whether anyone filled in the form, or whether the booking page even works, you are paying for a brochure and hoping it works. A redesign is the chance to build in the things that were missing: a phone number that is easy to tap, a form that actually reaches you, and a way to see what customers do when they arrive.",
      "The sixth sign is that the site cannot do the things your business needs now. Maybe you want to take bookings online, or let customers order ahead, or show a menu that changes with the season. If the site was built as a few static pages and every new feature means bolting on another plugin that slows it down or breaks something else, you have outgrown it. That is normal: a business changes, and a site built for the business you had three years ago will not fit the business you have today. The seventh sign is the simplest one: you are embarrassed to send people to it. If you give customers your Instagram instead of your website, or you apologize for the site before you share the link, that is the answer. Your website should be the place you are proud to point people to, not the thing you work around. A redesign is not vanity. It is making the front door of your business match the work you actually do inside it.",
      "If two or three of these signs sound familiar, a redesign is worth more than another round of patches. A website from us is $375 for web design, or $675 for web development when the site has to do real work like booking, ordering, or payments. A landing page is $150 when a single page with a phone number is all the business needs. Managed site hosting is $19.99 a month and covers the hosting, the certificate, the backups, and the updates, so the site does not quietly fall behind again after launch. If you are not sure whether your site needs a redesign or just a few fixes, send us the address. We will look at it and tell you, in plain terms, before you pay anything.",
    ],
  },
{
    slug: "what-is-managed-hosting-and-do-you-need-it",
    title: "What managed hosting is, and whether you need it",
    date: "2026-12-01",
    readMin: 5,
    category: "Hosting / Infra",
    dek: "Managed hosting means someone else runs the server side of your site: the updates, the backups, the certificate, and the watching. Here is what it covers, what it costs, and how to tell if you need it.",
    image: "/images/work-host.jpg",
    body: [
      "Managed website hosting is what it sounds like: someone else runs the server side of your website for you. The hosting, the security certificate, the software updates, the backups, and the watching to make sure the site is still up at 2 a.m. — all of it is handled by the people who built the site. You do not get a login to a control panel you never asked for, and you do not get a bill from a company you have never heard of when something breaks. You get a site that is looked after. For a small business in San Antonio, that is usually the right trade: your time goes to your customers, not to learning how servers work.",
      "Unmanaged hosting is the other end. You rent a piece of a server, usually for a few dollars a month, and everything else is your job. The certificate that keeps the padlock on your browser expires and nobody tells you. The software your site runs on gets an update and nobody installs it. The site gets hacked through a plugin you forgot existed, and the first person to notice is a customer who calls to ask why your site is selling something you do not sell. The monthly price looks small because the work is not included. It is just waiting for you, and it will arrive at the worst time.",
      "The word managed gets used loosely, so ask what is actually included before you pay for it. At minimum, managed hosting should cover the hosting itself, a current security certificate, software updates, regular backups you can actually restore from, and someone who notices when the site goes down and fixes it. The parts that matter most are the ones you never see: the backup that was tested, the update that was applied before the vulnerability made the news, the certificate that renewed on its own. If a plan does not include those, it is not managed. It is a server with a nicer name.",
      "The decision comes down to who does the work when something needs doing, and whether that person is you. If you run a shop, a restaurant, a salon, or a contracting crew, your job is the work customers pay for. The site is a tool, not a second business. Learning to patch a server, restore a backup, or read an error log is not hard in the way fixing a roof is hard, but it is time, and it is time spent on something that earns you nothing. The math is simple: if an hour of your time is worth more than an hour of someone else keeping the site running, managed hosting pays for itself. If you enjoy the work and have the time, it does not.",
      "There are two kinds of businesses that should not buy managed hosting. The first is a business whose website is a single landing page with a phone number on it and nothing else. A landing page is $150 and there is very little to maintain — it does not take bookings, it does not hold customer data, and if it goes down for a few hours, the phone still rings. The second is a business with someone on staff who actually knows servers and has the hours to look after them. Everyone else with a real website — hours that change, a menu that changes, a booking form, a store — needs someone minding it, whether that is us or someone else.",
      "What usually goes wrong without it is not dramatic. It is slow. A certificate expires on a Friday night and the site shows a warning all weekend. A backup was never set up, so when an update breaks the site, there is nothing to go back to. The site loads slower and slower because nobody cleared anything or updated anything, and customers leave before the page finishes. None of this shows up on a bill. It shows up as fewer calls, fewer orders, and a site that slowly starts lying about your hours because nobody updated it. By the time someone notices, the fix costs more than a year of hosting would have.",
      "Our managed site hosting is $19.99 a month. That covers the hosting, the certificate, the backups, and the updates, for a site we built — a $375 website, or $675 for web development when the site has to do real work like booking, ordering, or payments. We also host bots for $9.99 a month if your business runs on Discord or Telegram. The point is the same in both cases: you should not have to think about it. If your site is already live and nobody is looking after it, send us the address. We will tell you what is actually running, what is out of date, and whether it needs managed hosting or just one afternoon of fixes — in plain terms, before you pay anything.",
    ],
  },
{
    slug: "why-your-website-is-slow-on-phones",
    title: "Why your website is slow on phones, and what to fix first",
    date: "2026-11-30",
    readMin: 4,
    category: "Infra / Performance",
    dek: "Most of your customers meet your site on a phone. Here is what makes it slow, and the order to fix it in.",
    image: "/images/work-pulse.jpg",
    body: [
      "Most of your customers will meet your website on a phone, on a cellular connection, while they are standing somewhere doing something else. That is the whole test. Website speed on mobile is not a technical metric for developers to argue about. It is whether a person in San Antonio searching for a plumber, a taco truck, or a salon waits for your page to load or taps the next result instead. A slow site does not get a second chance. The customer does not know why it is slow and does not care. They just leave.",
      "When people say a website is slow on phones, they usually mean one of three things, and they are all fixable. The first is images. A phone photo straight off a camera can be several megabytes, and a page with six of those is asking a phone on a weak signal to download a small movie before it shows anything. The fix is simple and unglamorous: resize the image to the size it will actually display at, compress it, and use a modern format. A photo that is 200 kilobytes instead of 4 megabytes looks the same on a phone screen and loads twenty times faster. Nobody notices the compression. Everybody notices the wait.",
      "The second is everything loading before the page does. Fonts from three different providers, a chat widget, a review widget, a tracking script, a video that starts playing before anyone asked for it, a slider with five slides when the customer only ever sees the first one. Each of those is a separate request the phone has to make, and on a bad connection each one adds a delay. The honest question for each one is whether it earns its place. A chat widget that nobody answers is not a feature. It is a weight. Cut what does not help the customer, and load what is left after the page itself is on screen.",
      "The third is the hosting and the way the site was built. A cheap shared host that puts your site on a crowded server with hundreds of others will be slow no matter how good the design is. So will a site built from a bloated template that loads every feature it ships with, whether you use them or not. Caching helps. Compression helps. A host that keeps the software updated helps. But there is no plugin that fixes a foundation that was never built for speed. If the site was assembled from a template with a page builder and twenty plugins, it will carry that weight on every single visit.",
      "Here is how to check your own site honestly. Open it on your own phone, on cellular data, not on your shop wifi. Time it. Tap through to the page a customer actually needs, the menu, the booking form, the contact page. If it feels slow to you, it is slow to them, and you are the most patient visitor it will ever get. There are free tools that will score the page and list the problems, and they are useful as a starting point. Do not chase a perfect score. Chase the feeling of the page opening when you tap it.",
      "The order to fix things in matters. Start with the images, because they are usually the biggest single win and the cheapest to fix. Then cut the widgets and scripts that are not doing real work. Then look at the hosting and the build itself. That order works because it fixes the things the customer feels first. A site that loads its text and its call button in a second and its photos a moment later feels fast. A site that shows nothing for five seconds and then everything at once feels broken, even if the total time is the same.",
      "That is how we build. A website from us is $375 for web design, $675 for web development when the site has to do real work like booking or ordering, and it is built to load fast on a phone from the start, not fixed later. Managed site hosting is $19.99 a month and covers the hosting, the certificate, the backups, and the updates, so the site does not quietly get slow again after launch. If you already have a site and it is slow, send us the address and tell us what feels wrong. We will tell you what to fix first, in plain terms, before you pay anything.",
    ],
  },
{
    slug: "local-seo-san-antonio-google-business-profile",
    title: "Local SEO in San Antonio starts with your Google Business Profile",
    date: "2026-11-29",
    readMin: 5,
    category: "SEO / Local",
    dek: "Before a customer ever sees your website, Google shows them your Business Profile. Fill it out completely, keep it true, and ask for the review while the customer is still smiling.",
    image: "/images/work-host.jpg",
    body: [
      "Local SEO in San Antonio starts with your Google Business Profile, not your website. When someone in Stone Oak searches for a plumber, or someone downtown searches for tacos near the River Walk, the first thing Google shows is a map with three businesses on it, before any website, including yours. That box is built from your Google Business Profile: your hours, your phone number, your address, your photos, your reviews. If that listing is empty, outdated, or wrong, the customer calls the next business on the list and never sees your site at all. Your website still matters, but the profile is what gets you picked first, and it costs nothing to set up.",
      "The profile is free, and most of the work is filling it out completely and keeping it true. Use your business name exactly as it is on your sign and your invoices, not a version stuffed with keywords. Pick the one category that says what you actually do, not five that sound close. Put in your real address and the neighborhoods you actually serve, from Alamo Heights to the South Side to Boerne and New Braunfels if you go that far. Set hours that match when someone will actually reach you, and update them for holidays. Half of the profiles I look at around San Antonio have the wrong hours or a phone number that goes nowhere. Google notices that, and so do customers.",
      "Photos are next. A profile with no photos looks closed, even when it is not. Put up real pictures of the shop, the work, the food, the truck, the people who answer the phone. Phone pictures are fine. Customers trust a real photo of your dining room more than a stock photo of a restaurant that could be anywhere. Add new photos when something changes: a new menu board, a finished job, a remodeled storefront. It takes five minutes, and it is the cheapest way to make the listing look alive. A business that updates its photos is a business that is still open and still paying attention.",
      "Reviews are where most small businesses stall. Google ranks profiles partly on how many reviews they have and how recent they are, and customers read them before they call. The way to get reviews is to ask, at the moment the customer is happiest: right after the job is done, right after the meal, right after the delivery. A short text with the link is enough. Answer every review, including the bad ones, in plain language. A calm, specific reply to a complaint does more for the next customer reading it than a hundred five-star reviews with no replies. Never buy reviews, and never offer a discount for one. Google removes them, and a customer who spots a fake review stops trusting the real ones.",
      "The profile also has a posts section, and it is worth using once a week or so. A post can be a special, a new service, a change in hours, a job you just finished. It does not have to be clever. It has to be current. A profile whose last post is from two years ago reads like a business that closed. The same goes for the questions and answers section. If a customer asks something there and nobody answers, the next person assumes nobody is minding the store. Check it once a week and answer in your own words. None of this takes long, and all of it is the kind of thing only the owner can do well, because only the owner knows the answers.",
      "The profile only works if the rest of your presence agrees with it. Your name, address, and phone number have to be the same everywhere: on your website, on Yelp, on Facebook, in every directory that lists you. If your site says one phone number and your profile says another, Google does not know which one to trust, and it trusts neither. Your website should have a page that says what you do and where you do it, in words a customer in San Antonio would actually use, with the same address and phone number on it. That is most of local SEO. It is not a trick and it is not a secret. It is consistency, repeated across every place your business shows up online.",
      "That is the work our search engine optimization service does: a keyword and intent map tied to pages you can actually ship, on-page titles and headings, internal linking, technical crawl fixes, and schema where it is honest, plus a 90-day measurement plan so you can see whether any of it moved. It is $150. No thousand backlinks, no monthly report full of numbers that mean nothing. If your profile is a mess and your site disagrees with it, that is where we start. Fill out the profile first, keep it true, and ask for the review while the customer is still smiling. If you want someone to handle the site side of it, that is what we do."
    ],
  },
{
    slug: "telegram-bot-for-business-orders-support",
    title: "Using a Telegram bot for business orders and support without hiring anyone",
    date: "2026-11-28",
    readMin: 5,
    category: "Telegram / Bots",
    dek: "A Telegram bot takes orders and answers the same questions all day, so your team can do the work that needs a person.",
    image: "/images/work-smokes.jpg",
    body: [
      "A Telegram bot for business is a small program that lives inside Telegram and does the repetitive work your team does by hand: taking orders, answering the same questions, and keeping customers in the loop. If you run a small business in San Antonio or anywhere in South Texas and your customers already use Telegram, it is the closest thing to hiring someone who never sleeps, never forgets, and never asks for a day off. It does not replace your people. It takes the routine off their plate so they can do the work that actually needs a person.",
      "Orders are where a bot earns its keep. A customer opens Telegram, taps through your menu or your service list, and places an order in under a minute. The bot confirms it, repeats it back so there are no mistakes, and drops it where your staff can see it — a group chat, a channel, or straight to the person on shift. No phone tag, no missed call while you are with another customer, no order scribbled on a scrap of paper that gets lost by lunch. For a restaurant, a bakery, a shop, or any business that takes the same kind of order all day, that is hours a week back.",
      "Support is the other half. Most of the messages a small business gets are the same five questions: what are your hours, where are you, how much is it, do you have this in stock, can I book a time. A bot answers those instantly, at midnight or on a Sunday, without anyone on your team having to pick up the phone. When a question is actually complicated, the bot hands it to a person instead of guessing. Customers get an answer in seconds instead of waiting hours for a reply, and your team stops spending the morning clearing a backlog of messages that a machine could have handled.",
      "Telegram is a good place for this because your customers are already there. There is no app for them to download, no account to create, and no password to forget. It works the same on an old Android phone and a new iPhone, and messages arrive the moment they are sent. A customer who finds you on Google or walks past your shop can scan a code or tap a link and be talking to your business in ten seconds. That low friction is the whole point: every extra step between a customer and an order is a customer who gives up.",
      "Here is what a bot will not do. It will not sell for you, it will not fix a bad menu, and it will not make customers appear. It is only as good as the information you give it: if your prices change and nobody updates the bot, it will confidently quote the old price. The setup is the real work — writing clear answers, laying out the order flow the way your staff actually works, and deciding what the bot handles and what goes straight to a person. A bot built in an afternoon and never touched again slowly becomes wrong. One that gets updated when your business changes stays useful.",
      "What we build at N3xUs Konc3pt'z is a custom Telegram bot made for one business, not a generic template with your name pasted on it. It takes orders the way you take them, answers the questions your customers actually ask, and sends the order straight to your team. A custom Telegram bot is $50, and managed bot hosting is $9.99 a month, which keeps it online, updated, and backed up so you never have to think about servers. If your customers are on Discord instead, the same idea applies there too — the platform is a detail, the work is the same.",
      "The test is simple. If you answer the same questions every day, take orders by phone or direct message, and lose messages after hours, a Telegram bot will pay for itself fast. If your customers mostly walk in and your phone rarely rings, it will not, and you should spend the money on something else. That is the honest way to decide. If it sounds like your business, tell us how you take orders now and what your customers keep asking — we will tell you straight whether a bot fits, and what it would do for you.",
      "If you want one, the fastest way to start is to gather what the bot needs to know: your menu or price list, your hours, your address, and the five questions you answer most. That is most of the work, and it is work only you can do — nobody else knows your business that well. Send it to us and we build the bot around it, test the order flow with you, and hand over something your customers can use the same day. No new app for them, no new system for your team to learn, just the messages you already answer, handled before they reach you."
    ],
  },
{
    slug: "custom-discord-bot-for-small-business",
    title: "A custom Discord bot for a small business: what it actually does",
    date: "2026-11-27",
    readMin: 5,
    category: "Discord / Bots",
    dek: "It answers the same questions, takes orders, and keeps the server tidy. Here is what it does, what it does not do, and when it is worth $50.",
    image: "/images/work-zenith.jpg",
    body: [
      "A custom Discord bot is a small program that lives in your Discord server and does the repetitive work your team does by hand: answering the same questions, taking orders, posting announcements, and keeping the place tidy. It is not a mascot, and it is not magic. It is a tool, and for a small business in San Antonio with customers already on Discord, it is often the cheapest hire you will ever make. It does not need a desk, a schedule, or a day off.",
      "Here is what one actually does, day to day. A customer asks what time you close, and the bot answers before anyone on your staff has to type. Someone wants to order, and the bot takes the order, confirms it, and puts it where your team can see it. A new member joins, and the bot welcomes them and points them to the rules and the menu. You have a special on Friday, and the bot posts it to the right channel at the right time instead of you remembering to do it at 4 p.m. None of this is glamorous. All of it is time your people get back, and time is the one thing a small team never has enough of.",
      "A bot also does the quiet work nobody notices until it stops. It can watch for spam links and remove them before your customers see them. It can give regulars a role and keep newcomers out of staff channels. It can log who did what, so when something goes wrong you are not guessing. If your server has more than a handful of people in it, that kind of housekeeping is the difference between a community and a mess, and it is the work nobody on your team wants to do at 10 p.m.",
      "What a bot does not do matters just as much. It does not create a community. If nobody is talking in your server, a bot will not make them talk. It does not replace a person when a customer is upset or the order is wrong. It hands that conversation to a human, fast, instead of pretending it can fix it. And it does not know things you never told it. A bot answers from what you give it: your hours, your menu, your prices, your policies. If that information is wrong, the bot will be confidently wrong, which is worse than saying nothing at all.",
      "So when does it make sense for a small business in South Texas? The test is simple: are your customers already on Discord? If you run a game shop, a cafe with regulars, a gym, a tattoo studio, or a restaurant with a following, and your customers already hang out in a server, a bot meets them where they are. If your customers are not on Discord and never will be, a bot is the wrong tool, and a website or a phone number is the right one. We will tell you that before we take your money, because a bot nobody uses is a waste of $50, and we would rather have you as a customer later than a refund now.",
      "A custom Discord bot from us is $50, final. That is a bot built for your server and your rules, not a template with your name pasted on it. We build it with Discord.js, test it in a private server before it ever touches yours, and hand it over working. You also need somewhere for it to live. A bot has to be running to answer, and a bot on a laptop that goes to sleep is a bot that is down. Our managed bot hosting is $9.99 a month, and it keeps the bot online, updated, and watched. If you would rather host it yourself, we hand you the code and the runbook and you own it outright.",
      "Before you hire anyone to build one, ask three questions. First, who owns the code: you, or the person who built it? Second, what happens when it goes down at 9 p.m. on a Saturday, and who fixes it? Third, can it grow: can it take orders today and bookings next month without being rebuilt from scratch? If the answers are vague, keep looking. A bot is a small piece of software, but it is still software, and the same rules apply. You should own it, someone should watch it, and it should be built to change.",
      "Start with the job, not the bot. Write down the three things your staff repeats most in Discord: the question, the order, the announcement. That list is your bot. If the list is real, a custom Discord bot will pay for itself in a week of saved typing. If the list is empty, spend the money on something else. Either way, you will know before you spend it, and that is the whole point."
    ],
  },
{
    slug: "how-long-does-it-take-to-build-a-website",
    title: "How long does it take to build a website, really?",
    date: "2026-11-26",
    readMin: 5,
    category: "Studio / Process",
    dek: "A landing page takes about a week, a full website about two. Here is what decides the date, and what slows it down.",
    image: "/images/work-crete.jpg",
    body: [
      "How long does it take to build a website? If you ask around San Antonio, the answer you usually get is a shrug, or a range so wide it means nothing. Here is the honest version: a landing page takes about a week. A full custom website takes about two weeks. A site with real engineering behind it takes longer, and anyone who gives you a date before they have seen the work is guessing.",
      "A landing page is one page with one job. It is the fastest thing we build, and it is fast because there is less to decide: one offer, one audience, one action. We design it, build it, write the copy with you, and wire up the form. That is about five to seven days from the day we start, and most of that time is you looking at it and telling us what to change. Our landing page is $150, final, and it is built so it can grow into a full site later instead of being thrown away. The reason it moves fast is that the decisions are small and the feedback loop is short: you see it, you react, we change it, and the next day it is done.",
      "A full website is a different job. There are more pages, more copy, and more decisions: services, about, hours, contact, the pages Google finds when someone searches for what you do. We build a custom website in 14 days or less, start to finish. That is not a rush job. It is the pace you get when the design is custom but the process is settled. We know what we need from you, and we ask for it up front instead of discovering it in week three.",
      "Web development is where the calendar stretches. If the site needs bookings, accounts, a store, an API, or one system talking to another, that is engineering, not design. Web development is $675, and the timeline depends on what it has to do. A booking form is days. A store with real products and payments is weeks. We will give you a date before we start, and we will not give you one before we understand the work. The other reason a bigger build takes longer is that it has to be tested like a tool, not looked at like a picture. A form that takes a booking has to take the booking every time, on a phone, on a slow connection, at midnight. That testing is part of the build, and it is the part you never see.",
      "The thing that slows a build down is almost never the building. It is the waiting. Copy that nobody has written. Photos that live on someone's phone. A decision about the offer that keeps changing. A site that should take two weeks takes two months because the business is still deciding what it sells. The fastest builds we have done had one thing in common: the owner knew the offer before we started. It also helps to know who decides. If three people have to approve the copy, the build takes as long as the slowest approval, not as long as the work. One person who can say yes is worth more to a timeline than any tool we own.",
      "So the way to get a straight answer is to bring a straight brief. What is the one thing the site has to do? Who is it for? What do they do next? If you can answer those three questions, we can give you a date, and we will hit it. If you cannot, that is fine too, but the first week of the build will be spent answering them. That is honest work, not wasted time, and it is better to do it at the start than to rebuild a finished site around a new answer.",
      "Here is what to expect from us. We will tell you the price before we start, and it will not change: web design is $375, a landing page is $150, web development is $675. Managed site hosting is $19.99 a month once it is live, which covers the hosting, the certificate, the backups, and the updates. We build a standard site in 14 days or less. If something in your project needs more time, we will say so on day one, not day thirteen. And if you already have a site that is doing its job, you do not need a new one. A redesign makes sense when the site is costing you customers, not when you are bored of looking at it.",
      "If you run a business in San Antonio or anywhere in South Texas and you have been putting a website off because you do not know how long it will take, the answer is simpler than you think. A page takes a week. A site takes two. The hard part is deciding what it should do, and that part is yours. Once you know, we can build it, and we can tell you the day it will be done.",
    ],
  },
{
    slug: "landing-page-vs-website-san-antonio",
    title: "Landing page vs. website: which one does a San Antonio business need?",
    date: "2026-11-25",
    readMin: 5,
    category: "Design / Conversion",
    dek: "One page with one job, or the whole business online: how to tell which one you need first.",
    image: "/images/studio-desk.jpg",
    body: [
      "A landing page San Antonio businesses ask us about is usually one page with one job: get the visitor to do one thing. Book the table. Get the quote. Call the shop. A website is the whole business online: the services, the about page, the hours, the contact page, the pages Google finds when someone searches for what you do. The question is not which one is better. The question is which job you need done first.",
      "A landing page is enough when you have one offer and one audience. A roofer running ads after a hail storm. A food truck announcing a new spot for the weekend. A shop pushing one seasonal sale. The visitor arrives, reads the offer, sees the proof, fills in the form. There is nothing else to click, and that is the point. Our landing page is $150: one page, custom designed and built, with the copy, the layout, and a form that actually submits.",
      "A landing page is not enough when people need to find you and learn about you. Someone hears your name from a friend and searches for it. They want your hours, your menu, your services, your location. A single page cannot carry all of that, and it cannot rank for the searches that bring you new customers. That is what a website is for. Web design is $375, and it is the address you own instead of a page you rent from an ad platform.",
      "The mistake we see most is buying the big site first and then never finishing the copy for it, or buying the landing page and then trying to make it do the work of a site. Both cost more than doing it in the right order. Start with the page that makes money, then add the pages that answer questions. We build a landing page so it can grow into a site, same design language and same code, instead of building something you throw away in six months.",
      "Cost is the other half of the decision, and it should be plain. A landing page is $150. A full website design is $375. If the site needs real engineering, bookings, accounts, an API, a store, web development is $675. Managed site hosting is $19.99 a month, which covers the box, the certificate, the backups, and the updates. Those are final prices, not starting points, and a custom site from us is built in 14 days or less. If a quote does not list what is included, it is not a quote. After launch, the two need different care. A landing page is a campaign asset: you check the form submissions, you change the offer when the campaign ends, and most months there is nothing to do. A website is a living address: hours change, services change, pages get added, and someone has to keep the software patched and the backups running. That is what managed hosting is for, and it is why a landing page on its own is cheap to own and a website on its own needs an owner. Neither one maintains itself, and the page nobody updates is the page that starts lying about your hours.",
      "Three questions settle it. First, do people search for more than one thing you do? If yes, you need the pages a website gives you. Second, do you need to be found on Google for your services? A landing page can rank for one thing. A website can rank for all of them. Third, are you running ads to one offer? That is the landing page's job, and a website with five exits will do it worse. If you answered yes to the first two, get the website. If only the third applies, get the landing page and spend the difference on the ads.",
      "There is one more case worth naming: the business that already has a website and still needs a landing page. Your site answers every question. Your ad answers one. Sending ad traffic to the homepage is how a good offer dies in a navigation menu. A landing page gives the ad somewhere to land that matches what the ad promised, same offer, same words, same button. It is not a replacement for the site. It is the front door you build for one campaign.",
      "What we ask before we build either one is the same: what is the offer, who is it for, and what is the one action you want? If you cannot name the one action, you need the website conversation first, because a page without a job is a brochure. If you can name it in one sentence, the landing page is probably the right spend. Either way, the answer is in the brief, not in the template. Write to studio@n3xuskonc3ptz.com or call 210-275-1837 and tell us the offer. We will tell you which one it needs.",
    ],
  },
{
    slug: "san-antonio-small-business-website-checklist",
    title: "The San Antonio small business website checklist",
    date: "2026-11-24",
    readMin: 4,
    category: "Web Design / San Antonio",
    dek: "Ten things to check on your own site before you spend a dollar on ads — from the phone number to the map pin, in the order that matters.",
    image: "/images/hero-studio.jpg",
    body: [
      "If you run a small business in San Antonio, your website is the first person a customer meets — and it works the hours you don’t. This checklist is for a small business website San Antonio owners depend on every day: the site for the shop, the truck, the studio, or the restaurant. Open it on your phone and work through it. If an item fails, fix it before you spend anything on ads.",
      "One: the phone number. It should be at the top of every page, and tapping it should start a call. If a customer has to hunt for it or copy it into a dialer, they are gone. Two: the hours. They should match what is on your door and what Google shows, including holidays and the days you close early. Three: the address and the map. A customer should be able to tap once and get directions. If the address on your site disagrees with your Google Business Profile, Google trusts neither, and neither will a customer driving across town.",
      "Four: one page for each thing you actually sell. A restaurant needs a menu page, a shop needs its services, a contractor needs each trade spelled out. Lumping everything onto one page means Google has nothing to show for a specific search, and a visitor has nothing to land on. Five: say what you do in the words your customers use. Nobody searches for fancy phrases. They search for tacos near me, or an electrician in Alamo Heights. Write the way your customers talk, and the site will be found by the people it is for.",
      "Six: photos of the real place. Your food, your shop, your crew, your work. Stock photos of a smiling stranger do not sell a South Texas business. A phone camera and good light are enough. If the photos on the site are not of your business, a visitor who walks in will feel misled before you have said a word.",
      "Seven: speed on a phone. Most of your visitors are on a phone, often on a bad connection. If the page takes more than a few seconds to show something useful, they leave — and they do not come back to tell you why. Big images are usually the cause. Eight: one clear action per page. Call, book, order, or get a quote. A page that asks a visitor to do four things asks them to do nothing. Check the form actually submits, too. A form that swallows messages is worse than no form, because you will never know what you lost.",
      "Nine: someone is in charge after launch. A site is not finished the day it goes live. Prices change, hours change, links break, and software needs updates. Decide who does that before launch, not after the first broken page. Managed site hosting is $19.99 a month with us, which covers the box, the backups, and the updates — the point is that someone is watching it. Ten: you own it. The domain is in your name, the hosting is in your name, and you can walk away with the site. If a vendor holds the keys, you are renting your own business card.",
      "What does it cost to get this right? A landing page is $150 and covers one offer on one page — right when you have a single service and need it live this week. A full website is $375 for web design, and $675 for web development when the site has to do real work like booking, ordering, or payments. Those are final prices, not estimates that grow in the first call. If your site fails half this list, you do not need a new site — you need someone to fix the list. Send a brief to studio@n3xuskonc3ptz.com or call 210-275-1837, and tell us which items failed. We will tell you what it takes to fix them, in plain terms, before you pay anything.",
    ],
  },
{
    slug: "how-much-does-web-design-cost-san-antonio",
    title: "How much does web design cost in San Antonio?",
    date: "2026-11-23",
    readMin: 5,
    category: "Web Design / San Antonio",
    dek: "A straight answer for a San Antonio small business: what you are actually paying for, what a $150 landing page covers, and when a custom site earns its keep.",
    image: "/images/studio-desk.jpg",
    body: [
      "If you search for web design in San Antonio, you will get prices from $99 to $10,000 and no explanation for the gap. Both ends can be honest. The difference is what is included, who does the work, and who is still there the week after launch.",
      "Here is what we charge, because a price list you have to ask for is not a price list. A landing page is $150. Web design is $375. Web development starts at $675. A custom Discord or Telegram bot is $50. Managed site hosting is $19.99 a month. Those are final prices for the listed job, not starting points that double in the first call.",
      "A landing page covers one job: one offer, one page, one action. It is right when you have a single service, a launch, or a test you want live this week. It is wrong when a customer needs to compare services, read about the shop, or find you on a map and call from the same visit. That is a website, and it costs more because it does more.",
      "What actually drives the price is not the number of pages. It is the decisions. Who writes the copy. Who takes or sources the photos. Whether a customer can book, order, or pay on the page. Whether the site has to work on a cracked phone screen on a bad connection, which is how most of your customers will meet it.",
      "A template is the cheapest way to look like everyone else. We have written before that templates convert until they do not, and the same holds here. If your shop, your food, or your trade is the reason people come, the site should sound like the business. A visitor who has seen your hero section on three other sites has already decided you are interchangeable.",
      "Three questions to ask any San Antonio web designer before you pay. Who owns the domain and the hosting when we are done. Who fixes it when it breaks, and what that costs. And show me a site you still maintain a year later, not just one you launched. The answers tell you more than a portfolio does.",
      "Local search is the other half of the price question. A site that Google cannot read is a brochure in a drawer. That means a real business name, address, and phone number that match everywhere, a Google Business Profile that is actually finished, pages that load fast on a phone, and one page per service you want to be found for. None of that is magic. It is maintenance, and it is the part most cheap sites skip.",
      "If you want a number for your job, send a brief. Tell us what the site has to do in 90 days, what you already have, and what has to be true after launch. We will send back a smaller brief and a fixed price. You can reach the desk at studio@n3xuskonc3ptz.com or 210-275-1837, Monday to Friday, 09:00 to 18:00.",
    ],
  },
  {
    slug: "rise-of-agentic-coding-ai-software-development",
    title: "Agentic coding is not a junior hire",
    date: "2026-06-21",
    readMin: 6,
    category: "AI / Engineering",
    dek: "An agent can stand up a route before lunch. That is not the same as shipping a product someone will pay for.",
    image: "/images/hero-studio.jpg",
    body: [
      "In 2026, an agent can stand up a route, a schema, and a plausible UI before lunch. That is not the same as shipping a product someone will pay for. The studio that treats the agent as a junior who never sleeps, and themselves as the staff engineer, is the one that gets faster without getting sloppy.",
      "We use agents the way we used to use Stack Overflow and snippets: to collapse boilerplate. We do not let them name the product, pick the type, or invent a third database 'just in case.'",
      "What actually changed: The cost of a first implementation dropped. The cost of a wrong abstraction did not. If anything it went up, because you can now generate a wrong abstraction at terrifying speed.",
      "Review is the skill. Spec is the skill. Knowing when a generated test is asserting the mock, not the behavior — that is the skill.",
      "How we work with it: Briefs still start on paper. Agents get a bounded task with a definition of done. Humans take the merge. If you want a studio that presses generate and invoices, there are plenty. We are not that.",
    ],
  },
  {
    slug: "build-custom-discord-bot-nodejs-2026",
    title: "Building a Discord bot in 2026, without the folklore",
    date: "2026-06-17",
    readMin: 8,
    category: "Discord / Node.js",
    dek: "Slash commands, intents you can explain, and state that is not a JSON file on a hobby VPS.",
    image: "/images/work-zenith.jpg",
    body: [
      "Discord is no longer a gamer VoIP with a bot graveyard. DAOs, shops, and support desks run on it. The engineering bar went up: slash commands, intents you can explain, and state that is not a JSON file on a hobby VPS.",
      "The stack we actually use: Node, Discord.js, Postgres. Commands as data. Permissions as a tree, not a boolean. Secrets in the environment, never in the repo. A process manager that restarts on a thrown promise.",
      "Hosting is a different product from the bot. A sleeping free dyno is not an architecture.",
      "Ship it: Containerize. Healthcheck the websocket. Log to something you will read. If you do not want to run that, that is what managed bot hosting is for — including ours.",
    ],
  },
  {
    slug: "custom-web-design-vs-templates-conversion",
    title: "Templates convert until they don't",
    date: "2026-05-12",
    readMin: 5,
    category: "Design / Conversion",
    dek: "A template teaches the visitor you are interchangeable — because they have already seen your hero.",
    image: "/images/studio-desk.jpg",
    body: [
      "Templates are honest tools. They get a plumber on the internet by Friday. They also teach the visitor that you are interchangeable, because they have already seen your hero, your three-column features, and your fake 4.9 stars.",
      "Conversion is not a button color. It is whether the page sounds like the business. Custom design is expensive relative to a theme and cheap relative to a year of looking like everyone else.",
      "When a template is correct: Validating an offer. A two-week landing test. An internal tool nobody outside the shop will see. We will say so.",
      "When the brand is the product — a shop, a venue, a specialist contractor — the template is a tax.",
    ],
  },
  {
    slug: "how-custom-discord-bots-increase-community-engagement",
    title: "Bots do not create culture. They remove friction.",
    date: "2026-04-02",
    readMin: 7,
    category: "Discord / Bots",
    dek: "A custom bot is closer to a concierge: it knows the welcome flow, the muted words, the shop, the season pass.",
    image: "/images/work-smokes.jpg",
    body: [
      "A public bot is a Swiss Army knife with 400 commands and no memory of your rules. People click it, get a wall, and go back to pinging mods.",
      "A custom bot is closer to a concierge. It knows the welcome flow, the muted words, the shop, the season pass. It does the jobs that used to sit in a Google Doc titled 'please read.'",
      "The 300% number: We have seen onboarding completion and weekly chatters move like that when the first ten minutes of a new member's life are automated well. That is not magic. That is not having to find the right channel while three bots yell.",
      "If you want a bot that plays music and also runs a bank and also does tickets, we will still ask which of those is the product.",
    ],
  },
  {
    slug: "dark-web-aesthetic-trends-2026",
    title: "Dark does not mean neon",
    date: "2026-03-18",
    readMin: 5,
    category: "Design / Type",
    dek: "The sites that still feel expensive in the dark went the other way: near-black, one metal accent, type you can sit with.",
    image: "/images/work-nights.jpg",
    body: [
      "Cyberpunk as a brand cue aged into a cliché: purple bloom, scanlines on everything, a HUD that fights the content. The sites that still feel expensive in the dark went the other way. Near-black. One metal accent. Type you can sit with.",
      "We kept the terminal language — status, clocks, mono labels — and threw out the rave. If a glow is doing the job of a hierarchy, the hierarchy failed.",
    ],
  },
  {
    slug: "how-to-choose-the-right-developer",
    title: "How to hire a studio without getting a pitch deck",
    date: "2026-02-09",
    readMin: 6,
    category: "Studio / Process",
    dek: "Ask who will design, who will commit, and who is on the hook the week after launch.",
    image: "/images/work-crete.jpg",
    body: [
      "Most agencies are a sales layer on top of a freelancer network. That is fine if you know it. It is not fine if you thought you bought a studio.",
      "Ask who will design, who will commit, and who is on the hook the week after launch. Ask for a site they still maintain. Ask what they refused to build last quarter.",
      "A useful test: Send a messy brief. See if they send back a smaller one. The people who add scope to look busy are the people who will invoice you for looking busy.",
    ],
  },
  {
    slug: "mastering-serverless-architecture",
    title: "Serverless is a tool. Bots still need a socket.",
    date: "2026-01-22",
    readMin: 6,
    category: "Infra / Architecture",
    dek: "Serverless is excellent for bursty HTTP. It is a poor home for anything that must hold a connection.",
    image: "/images/work-host.jpg",
    body: [
      "Serverless is excellent for bursty HTTP. It is a poor home for anything that must hold a connection. We still meet briefs that try to host a bot on a function because 'scale.'",
      "Use the right idle: a small always-on process for the gateway, functions for the webhooks, a database that is not a spreadsheet. Boring, on purpose.",
    ],
  },
  {
    slug: "the-future-of-api-architecture",
    title: "APIs that other humans can stand",
    date: "2025-12-11",
    readMin: 5,
    category: "API / Engineering",
    dek: "GraphQL or REST is a preference. Undocumented 500s with HTML in the body is a choice.",
    image: "/images/work-pulse.jpg",
    body: [
      "The future of your API is the same as the past of a good one: a contract. GraphQL or REST is a preference. Undocumented 500s with HTML in the body is a choice.",
      "We design resources, auth, and rate limits before a single handler. Then we generate the collection you will actually import. That is the whole future.",
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: "Sarah J.",
    role: "Community Manager, Elite Gaming",
    date: "2026-07-22",
    quote:
      "The custom Discord bot replaced three public bots and a spreadsheet. Onboarding is automatic. Moderation logs are something I can actually read. Engagement went up because people stopped waiting on staff.",
  },
  {
    name: "Marcus T.",
    role: "Founder, CyberTrade",
    date: "2026-06-14",
    quote:
      "The platform they designed for us is quiet and fast. Dark, specific, no carnival. Performance held up under a real launch. I would hire them again for the next surface.",
  },
];

export const PIPELINE = [
  {
    n: "01",
    title: "Discovery",
    body: "A written brief: audience, constraints, host, and what has to be true in 90 days. No Figma until that exists. Typical: one weekday to reply, then a 45-minute call if it fits.",
  },
  {
    n: "02",
    title: "Design",
    body: "Tokens, type, key pages at 390px first. You get screens you can reject — not a moodboard. Web design in the catalog is $375; a single landing page is $150.",
  },
  {
    n: "03",
    title: "Engineering",
    body: "React, Node, Postgres unless the job says otherwise. Discord.js or Telegram Bot API when it is a bot. Staging URL, migrations, auth. Web development is $675; a custom bot is $50.",
  },
  {
    n: "04",
    title: "Deploy",
    body: "TLS, backups, first week of traffic covered. Site hosting $19.99/mo, bot hosting $9.99/mo, or we hand you the repo and the runbook. We do not disappear on launch day.",
  },
];

export const BILLING = [
  {
    title: "Project",
    tag: "Fixed scope",
    body: "A written brief, a price, a date. Design through deploy. Best when you know the job — a site, a bot, a storefront.",
    includes: [
      "Discovery workshop",
      "Design + engineering",
      "Launch week coverage",
      "30-day patch window",
    ],
  },
  {
    title: "Retainer",
    tag: "Monthly",
    body: "Hosting, bots, and a block of hours after launch. Catalog hosting is $19.99/mo for sites, $9.99/mo for bots; retainers add a named hour block.",
    includes: [
      "Managed cloud or bot hosting",
      "Scheduled updates",
      "Priority queue",
      "Monthly status note",
    ],
  },
  {
    title: "Rescue",
    tag: "Time & materials",
    body: "Something is live and hurting. We isolate, patch, and leave a runbook — no rebuild unless you ask. 72-hour triage is the default first move.",
    includes: [
      "72-hour triage",
      "Backup before touch",
      "Root-cause note",
      "Optional follow-on project",
    ],
  },
];

export const PRINCIPLES = [
  {
    n: "01",
    title: "Aesthetic, then invisible",
    body: "IBM Plex, near-black, one sage signal. No gradient blobs, no stock neon. If a screen needs a second accent to work, the layout is wrong. The type pass is in the brief, not a polish week at the end.",
  },
  {
    n: "02",
    title: "Code that survives a year",
    body: "Postgres with backups, a staging URL before production, tokens vaulted, a runbook in the repo. Catalog jobs include a 30-day patch window. Pretty that cannot deploy is a mock — we do not invoice for mocks.",
  },
  {
    n: "03",
    title: "Build with, not at",
    body: "A four-question brief (what, budget, timing, notes) before pixels. We will cut a feature that does not change the 90-day outcome. Specialists, if any, are named in writing. You are not buying a sales layer.",
  },
];

export const IN_SCOPE = [
  "Marketing sites & storefronts",
  "Product UI / internal tools",
  "Native Android apps",
  "Discord & Telegram systems",
  "APIs, workers, Postgres",
  "Managed hosting & process watch",
  "SEO and campaign structure",
];

export const OUT_OF_SCOPE = [
  "Native iOS apps",
  "Print, packaging, fashion",
  "Paid media spend management at scale",
];

export const STACK = [
  { name: "React", note: "Sites, apps, this studio OS" },
  { name: "TypeScript", note: "The default. Fewer 3 a.m. surprises" },
  { name: "Node.js", note: "APIs, workers, Discord.js, Telegram" },
  { name: "PostgreSQL", note: "Ledgers, CMS, anything that must remember" },
  { name: "Prisma", note: "Schema and migrations we can hand off" },
  { name: "Discord API", note: "Slash commands, economy, moderation" },
  { name: "Telegram API", note: "Menus, shop desks, broadcasts" },
  { name: "Stripe", note: "When money has to move" },
  { name: "Android SDK", note: "Native apps — signed, Play-ready" },
];

export const FAQS = [
  {
    q: "Who actually does the work?",
    a: "Juan Socarras, principal. If a job needs a specialist (motion, photography, a second language), they are named in the brief with a line item. You are not buying a sales layer.",
  },
  {
    q: "How do we start?",
    a: "Open a brief: what you need (Build / Automate / Host / Amplify), budget band, timing, and a paragraph of notes. Weekday first response within 24 hours. If we are wrong for it, we say so.",
  },
  {
    q: "Do you take equity or revenue share?",
    a: "No. Cash for work. Hosting and retainers are monthly. Digital goods (Discord Economy Bot Template $24.99, UI kit $14.99) are a one-production license, not a partnership.",
  },
  {
    q: "Are these prices final?",
    a: "Yes — these are final prices, not starting points. Web design $375, web development $675, custom Discord or Telegram bot $50, landing page $150, managed site hosting $19.99/mo. Custom auth, data migrations, or a second language are scoped on top as separate line items — never a surprise invoice for the listed job.",
  },
  {
    q: "Where are you?",
    a: "South Texas, America/Chicago. Desk Monday–Friday 09:00–18:00. Remote by default. On-site photography or a handshake by arrangement. studio@n3xuskonc3ptz.com",
  },
  {
    q: "Can you take over a site you did not build?",
    a: "Yes — Rescue or Website Work. We need repo or host access. We will not pretend a tangle is a two-hour job. Backup first, then a root-cause note, then a price to fix or rebuild.",
  },
];

export const BRIEF_QUESTIONS = {
  what: ["Build", "Automate", "Host", "Amplify"],
  budget: ["Under $500", "$500–2k", "$2k–8k", "$8k+", "Not sure"],
  timing: ["ASAP", "This month", "This quarter", "Exploring"],
};
