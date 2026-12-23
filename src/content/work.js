/**
 * Playbooks, each with its own page under /work, told as a story: the
 * situation, the problem, how we would approach it, what we would build, how
 * it would ship, the outcome we design for, and what happens after launch.
 *
 * A playbook (`concept: true`) describes how a typical engagement runs for a
 * common problem, with a typical client and design-goal figures; the site
 * presents it as a playbook, never as past work. A real client project, once
 * it can be shown with permission, goes in with `concept: false`, the actual
 * client and measured figures, and is tagged "Client project".
 *
 * `art` names the 3D render in /public/pictures and `ground` its court colour;
 * `visual` is only read by the older draft routes. `photo` is an optional stock photograph (Unsplash or Pexels licence; the credit is
 * kept here for the record).
 */

export const caseStudies = [
  {
    slug: "company-website",
    seo: {
      title: "Company Website Redesign: A Playbook",
      description:
        "How we redesign a slow, dated company website in two languages without losing its Google rankings: structure, copy, design, build and redirects, in seven weeks.",
      keywords: ["company website redesign", "website redesign process", "multilingual website", "website redesign SEO", "B2B website development"],
    },
    concept: true,
    sector: "Website",
    client: "A family-owned manufacturer in Estonia selling to the Nordics and Germany",
    title: "A company website that brings in enquiries",
    summary: "A slow, ten-year-old site rebuilt in three languages, with every old ranking carried over and a clear path to an enquiry.",
    offer: "Fixed-scope project",
    duration: "7 weeks",
    team: "Founder-led, one designer, one developer",
    art: "web",
    ground: "orange",
    visual: "web",
    service: "web-development",
    metric: { value: "2 s", label: "Design goal: the longest wait for the main content on a mid-range phone" },
    outcomes: [
      { value: "2 s", label: "At most, until the main content is visible on a mid-range phone" },
      { value: "3", label: "Languages, each with its own indexable pages" },
      { value: "100%", label: "Of old addresses redirected to the right new page" },
    ],
    situation: [
      "The company makes excellent products and has customers in four countries. The website was built ten years ago, takes six seconds to open on a phone, and lists machines nobody has sold since.",
      "Most new business comes through trade fairs and word of mouth. When a buyer looks the company up afterwards, the site makes it look smaller and older than it is, and there is no obvious way to ask for a quote.",
    ],
    problem: {
      lead: "The website was not wrong. It had just stopped speaking for the company.",
      points: [
        "Buyers cannot tell in ten seconds what the company makes",
        "Slow pages, worst on the phones people use at fairs",
        "Only one language is ever up to date",
        "Nobody can change a page without calling the old developer",
      ],
    },
    approach: [
      { title: "Begin with the buyer", copy: "Short conversations with sales and two or three real customers, to learn what people ask before they buy." },
      { title: "Keep what already ranks", copy: "Every page and search term that brings visits today is listed first, so nothing valuable is thrown away." },
      { title: "Words before pictures", copy: "The structure and the key sentences are agreed on plain outlines. Design comes after the message is right." },
      { title: "One path to an enquiry", copy: "Every product page ends in the same simple step: ask for a quote, with the product already filled in." },
    ],
    build: [
      { title: "Product pages", copy: "Clear specifications, photos and downloads, from one template the team can reuse." },
      { title: "Three languages", copy: "Estonian, English and German, each with its own addresses and hreflang." },
      { title: "Quote form", copy: "Arrives in the sales inbox with the product, country and language attached." },
      { title: "Editable content", copy: "Marketing changes text, products and news without a developer." },
      { title: "Redirect map", copy: "Every old address leads to its new home, checked one by one." },
    ],
    timeline: [
      { when: "Week 1", title: "Discovery", copy: "Interviews, search data and an inventory of the old site.", payment: "40% deposit" },
      { when: "Week 2", title: "Structure and copy", copy: "Sitemap, page outlines and key messages signed off." },
      { when: "Weeks 3–4", title: "Design", copy: "Home, product and article templates, for phone and desktop." },
      { when: "Weeks 5–6", title: "Build", copy: "All templates, languages and forms, with a new preview every week.", payment: "40% on milestone" },
      { when: "Week 7", title: "Test and launch", copy: "Speed, redirects, accessibility and training, then go live.", payment: "20% at launch" },
    ],
    outcome: [
      "The goal is a site that loads in under two seconds on an ordinary phone, says what the company makes in the first sentence, and gives every buyer an easy way to ask.",
      "And because the old addresses still work, the search traffic built up over ten years arrives at the new site instead of an error page.",
    ],
    after: "A small monthly plan covers updates, a check of search results in each language, and one improvement a month based on what visitors do.",
    stack: ["Next.js", "Sanity CMS", "Structured data", "Consent Mode", "Cloudflare", "EU hosting"],
  },
  {
    slug: "online-store",
    seo: {
      title: "Online Store for Europe: A Playbook",
      description:
        "How we build an online store that sells in several European countries: platform choice, local payments, parcel lockers, VAT, languages and search, in eight weeks.",
      keywords: ["online store development", "e-commerce playbook", "cross-border e-commerce Europe", "Shopify store development", "multilingual online store"],
    },
    concept: true,
    sector: "E-commerce",
    client: "A small home goods brand selling through marketplaces and one shop",
    title: "An online store ready for more than one country",
    summary: "Its own store at last, with local payments, parcel lockers and three languages, that two people can run.",
    offer: "Fixed-scope project",
    duration: "8 weeks",
    team: "Founder-led, one designer, one developer",
    art: "shop",
    ground: "sky",
    visual: "web",
    service: "ecommerce-development",
    metric: { value: "3 steps", label: "Design goal: from product page to paid order" },
    outcomes: [
      { value: "3 steps", label: "From product page to paid order on a phone" },
      { value: "3", label: "Countries at launch, each with its own payments" },
      { value: "2", label: "People needed to run it day to day" },
    ],
    situation: [
      "The brand sells well on marketplaces, but the marketplace owns the customer, takes its share and decides who appears first. There is an online store too, set up in a weekend, that nobody really uses.",
      "Orders come from three countries. Each has its own habits: how people pay, where they want the parcel, what the return should look like. Today all of that is handled by hand.",
    ],
    problem: {
      lead: "The products were ready for Europe. The checkout was not.",
      points: [
        "Delivery cost appears only on the last page",
        "One payment method for every country",
        "Stock is updated by hand in two places",
        "Product pages that search engines cannot read well",
      ],
    },
    approach: [
      { title: "Choose the boring platform", copy: "For a small team Shopify does nearly everything needed. Money goes into the storefront, not into reinventing a basket." },
      { title: "Design the checkout first", copy: "Delivery, total and payment are visible early. Everything before it exists to get people there calmly." },
      { title: "One country at a time", copy: "The home market opens first. The next two follow once orders, returns and VAT run smoothly." },
      { title: "Real orders before launch", copy: "Every payment and delivery method is bought, sent, returned and refunded for real." },
    ],
    build: [
      { title: "Storefront", copy: "Home, collections and product pages that open instantly on a phone." },
      { title: "Local checkout", copy: "Bank links, cards and pay later, shown by country." },
      { title: "Parcel lockers", copy: "Pick a locker on the map during checkout, labels printed automatically." },
      { title: "One stock level", copy: "Shop, store and marketplaces read from the same number." },
      { title: "Search setup", copy: "Product data that shows price and availability directly in results." },
    ],
    timeline: [
      { when: "Week 1", title: "Discovery", copy: "Products, margins, markets, and how an order is handled now.", payment: "40% deposit" },
      { when: "Weeks 2–3", title: "Design", copy: "The path from search result to paid order, phone first." },
      { when: "Weeks 4–6", title: "Build", copy: "Storefront, payments, delivery and stock, demoed weekly.", payment: "40% on milestone" },
      { when: "Week 7", title: "Test orders", copy: "Every method tried with real orders, refunds and returns." },
      { when: "Week 8", title: "Launch", copy: "Home market live, the next two countries prepared.", payment: "20% at launch" },
    ],
    outcome: [
      "The goal is a store where a new customer can go from a product page to a paid order in three steps on a phone, and where nothing about the price is a surprise.",
      "For the two people running it, the win is quieter: no more copying stock between systems, and customers who belong to the brand.",
    ],
    after: "Monthly care covers updates, a look at where people leave the checkout, and opening the next country when the numbers say so.",
    stack: ["Shopify", "Next.js", "Local payments", "Parcel locker APIs", "Merchant feeds", "Consent Mode"],
  },
  {
    slug: "mobile-app",
    seo: {
      title: "Building a Mobile App for iOS and Android: A Playbook",
      description:
        "How we take a booking app from idea to the App Store and Google Play: prototype, one codebase, backend, beta testing and store launch, in twelve weeks.",
      keywords: ["mobile app development process", "booking app development", "React Native app", "App Store launch checklist", "iOS and Android app"],
    },
    concept: true,
    sector: "Mobile app",
    client: "A chain of five padel and tennis clubs with an overloaded phone line",
    title: "A booking app people open every week",
    summary: "Book a court, invite friends, split the cost: one app for iPhone and Android, live in both stores.",
    offer: "Fixed-scope project",
    duration: "12 weeks",
    team: "Founder-led, one designer, two developers",
    art: "mobile",
    ground: "green",
    visual: "chat",
    service: "mobile-app-development",
    metric: { value: "20 s", label: "Design goal: from opening the app to a booked court" },
    outcomes: [
      { value: "20 s", label: "From opening the app to a booked court" },
      { value: "2", label: "App stores served by a single codebase" },
      { value: "50%", label: "Design goal for bookings that no longer need a call" },
    ],
    situation: [
      "Courts are booked by phone, by message and on paper at the desk. In the evening the phone never stops, and the same court is sometimes promised twice.",
      "Members keep asking for an app. The clubs have seen quotes for two separate apps, one for iPhone and one for Android, at a price that made no sense for five clubs.",
    ],
    problem: {
      lead: "Members did not want an app. They wanted a court at seven.",
      points: [
        "Free courts are only visible to staff",
        "Double bookings when it gets busy",
        "Four players, one payer, and a week of reminders",
        "Two separate apps are too expensive to keep up",
      ],
    },
    approach: [
      { title: "Design for one hand", copy: "Open, see free courts tonight, tap, done. Everything else is allowed to be one step further away." },
      { title: "One codebase", copy: "React Native for both platforms, so a fix or a feature is built once and reaches everyone." },
      { title: "The same system for the desk", copy: "Staff use a web version of the same calendar, so there is only one truth about who has which court." },
      { title: "Test with one club", copy: "A beta with forty members at one club, two weeks before anyone else hears about it." },
    ],
    build: [
      { title: "Court calendar", copy: "Live availability for all five clubs, with favourites on top." },
      { title: "Booking and payment", copy: "Apple Pay, Google Pay or card, and the cost split between players." },
      { title: "Invitations", copy: "Send a link, friends join the game, everyone gets a reminder." },
      { title: "Desk view", copy: "A web calendar for staff with moves, blocks and refunds." },
      { title: "Club news", copy: "Tournaments and changes sent only to the people they concern." },
    ],
    timeline: [
      { when: "Weeks 1–2", title: "Discovery and prototype", copy: "A clickable version on real phones, tried by ten members.", payment: "40% deposit" },
      { when: "Weeks 3–5", title: "Foundation", copy: "Accounts, court calendar, backend and automatic test builds." },
      { when: "Weeks 6–9", title: "Build", copy: "Booking, payments, invitations and the desk view, weekly on your phone.", payment: "40% on milestone" },
      { when: "Weeks 10–11", title: "Beta", copy: "Forty members, one club, and a short list of fixes." },
      { when: "Week 12", title: "Store launch", copy: "Listings, review, and release in both stores.", payment: "20% at launch" },
    ],
    outcome: [
      "The goal is a court booked in twenty seconds and a phone at the desk that rings half as often in the evening.",
      "Because both apps share one codebase and one backend, the clubs can afford to keep improving it, which is what makes people open it every week.",
    ],
    after: "Support covers each new iOS and Android release, crash monitoring, and a new feature every few weeks chosen from what members ask for.",
    stack: ["React Native", "Expo", "Node.js", "PostgreSQL", "Stripe", "Push notifications"],
  },
  {
    slug: "saas-mvp",
    seo: {
      title: "SaaS MVP Development, Idea to First Users: A Playbook",
      description:
        "How we take a subscription product from idea to paying users: one core workflow, accounts, bookings and billing, multi-tenant from day one.",
      keywords: [
        "SaaS MVP development",
        "subscription app development",
        "booking platform development",
        "startup MVP development",
        "multi-tenant SaaS",
      ],
    },
    photo: {
      src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=80",
      alt: "Small startup team working together around laptops at a shared table",
      credit: "Annie Spratt",
      source: "Unsplash",
      href: "https://unsplash.com/photos/group-of-people-using-laptop-computer-QckxruozjRg",
    },
    concept: true,
    sector: "SaaS MVP",
    client: "A first-time founder building software for small fitness studios",
    title: "A subscription product, idea to first users",
    summary: "Accounts, bookings and billing: the smallest product studio owners can sign up to, use and pay for.",
    offer: "Project Build (MVP)",
    duration: "8 weeks",
    team: "Founder-led, two engineers",
    art: "saas",
    ground: "lime",
    visual: "dashboard",
    service: "saas-platforms",
    metric: { value: "8 weeks", label: "Planned path from agreed scope to first paying user" },
    outcomes: [
      { value: "8 weeks", label: "From agreed scope to the first paying studio" },
      { value: "1", label: "Core workflow done properly, not ten half-built" },
      { value: "100%", label: "Code in the founder's own repository from day one" },
    ],
    situation: [
      "The founder ran a studio for years, interviewed twenty other owners, and built a spreadsheet that half a dozen of them already used to manage classes and memberships. The demand was proven.",
      "The spreadsheet could not take payments, could not handle two studios, and could not be shown to an investor as a product. The next step needed to be real software, on a budget that left no room for building the wrong thing.",
    ],
    problem: {
      lead: "The risk was never the code. It was building too much before anyone paid.",
      points: [
        "A long wish list and pressure to launch with all of it",
        "Accounts and billing are hard to bolt on later",
        "A fixed budget with no room for a rebuild",
        "Investors want usage, not mock-ups",
      ],
    },
    approach: [
      {
        title: "Cut to one workflow",
        copy: "A member books a class and pays for it; the owner sees who is coming. Everything else goes on a list for after launch.",
      },
      {
        title: "Multi-tenant from day one",
        copy: "Every studio is a separate tenant with its own staff and members, so adding the hundredth studio needs no rework.",
      },
      {
        title: "Buy the commodity parts",
        copy: "Payments, subscriptions and invoices run on Stripe Billing. Budget goes into the booking experience, which is what makes the product different.",
      },
      {
        title: "Demo to real owners weekly",
        copy: "Three friendly studios see a working build every Friday, so feedback arrives while it is still cheap to act on.",
      },
    ],
    build: [
      { title: "Sign-up and studio setup", copy: "An owner creates a studio, adds rooms and instructors, and invites staff with roles." },
      { title: "Schedule and booking", copy: "Recurring classes, capacity limits, waitlists, and booking from a phone in two taps." },
      { title: "Memberships and payments", copy: "Plans, class packs and subscriptions, billed through Stripe with receipts sent automatically." },
      { title: "Owner dashboard", copy: "Today's classes, revenue this month, and members who have stopped coming." },
      { title: "Admin for the founder", copy: "Every studio, plan and payment, with support tools to help a studio without logging in as them." },
    ],
    timeline: [
      { when: "Week 1", title: "Discovery and the cut", copy: "The wish list, the one workflow, and a written scope the founder signs off.", payment: "40% deposit" },
      { when: "Weeks 2–3", title: "Foundation", copy: "Tenancy, accounts, roles and the billing skeleton, deployed to staging." },
      { when: "Weeks 4–6", title: "Booking and memberships", copy: "The core workflow, demoed to three studios every Friday.", payment: "40% on milestone" },
      { when: "Week 7", title: "Hardening", copy: "Edge cases, emails, performance and a short security review." },
      { when: "Week 8", title: "Launch", copy: "The first studio signs up and pays on the live product.", payment: "20% at launch" },
    ],
    outcome: [
      "The goal for week eight is one studio paying for the product on its own card, and a product that can take the next fifty studios without being rebuilt.",
      "The founder leaves with working software, real usage to show investors, and every line of code in their own repository, ready for whoever builds the next version.",
    ],
    after:
      "Dedicated Support turns the launch list into a roadmap: two-week cycles, a demo at the end of each, and monitoring so problems are found before studios report them.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe Billing", "AWS", "GitHub Actions"],
  },
  {
    slug: "clinic-assistant",
    seo: {
      title: "AI Front-Desk Assistant for Clinics: A Playbook",
      description:
        "How we build an AI assistant that answers routine patient questions from a clinic's own documents, hands the rest to staff, and starts as a paid two-week pilot.",
      keywords: [
        "AI assistant for clinics",
        "healthcare chatbot development",
        "RAG chatbot",
        "AI receptionist",
        "patient enquiry automation",
      ],
    },
    photo: {
      src: "https://images.pexels.com/photos/4269274/pexels-photo-4269274.jpeg?auto=compress&cs=tinysrgb&w=2000",
      alt: "Two staff members in scrubs talking at the front desk of a modern clinic",
      credit: "Cedric Fauntleroy",
      source: "Pexels",
      href: "https://www.pexels.com/photo/a-receptionist-and-a-practitioner-at-the-reception-4269274/",
    },
    concept: true,
    sector: "AI automation",
    client: "A private physiotherapy clinic with three locations",
    title: "A front-desk assistant for a clinic",
    summary: "Answers routine patient questions from the clinic's own documents and hands everything else to staff.",
    offer: "Paid pilot, then Project Build",
    duration: "6 weeks",
    team: "Founder-led, one engineer",
    art: "ai",
    ground: "ink",
    visual: "chat",
    service: "ai-solutions",
    metric: { value: "40%", label: "Design goal: routine questions answered without staff" },
    outcomes: [
      { value: "40%", label: "Routine questions answered without a person" },
      { value: "1 min", label: "At most, for a first reply, evenings and weekends included" },
      { value: "0", label: "Medical advice given by the assistant" },
    ],
    situation: [
      "Reception answers the phone, checks people in and replies to messages, all at the same time. Most messages ask the same handful of things: opening hours, prices, what to bring, how to prepare for a first visit, whether insurance covers it.",
      "Booking requests sit in the shared inbox behind those questions. Messages that arrive on a Friday evening wait until Monday, and some of those people book somewhere else in the meantime.",
    ],
    problem: {
      lead: "The clinic did not need a chatbot. It needed its reception time back for the patients in front of them.",
      points: [
        "The same twenty questions take most of reception's day",
        "Booking requests wait behind routine messages",
        "Answers vary depending on who replies",
        "Evening and weekend messages wait days for a reply",
      ],
    },
    approach: [
      {
        title: "Start with a paid two-week pilot",
        copy: "One location, website chat only, using the clinic's existing FAQ and price list. Small, fixed-price, and credited if the clinic continues.",
      },
      {
        title: "Answer only from approved documents",
        copy: "The assistant retrieves answers from documents the clinic controls. When the answer is not there, it says so and passes the question to the team.",
      },
      {
        title: "Hard limits on medical topics",
        copy: "No diagnosis, no treatment advice. Anything clinical goes straight to a person, with the conversation attached so nobody asks twice.",
      },
      {
        title: "Measure before scaling",
        copy: "Track what it answered, what it handed over and what people asked next, then decide with real numbers whether to roll it out.",
      },
    ],
    build: [
      { title: "Website chat assistant", copy: "Answers hours, prices, preparation and insurance questions in plain language." },
      { title: "A document library staff edit", copy: "Update a price or a preparation note once, and the assistant uses it immediately." },
      { title: "Hand-off with context", copy: "Clinical or unclear questions go to staff with the full conversation attached." },
      { title: "One booking queue", copy: "Booking requests collected with the details reception needs to confirm in one step." },
      { title: "A weekly report", copy: "Questions answered, handed over and missing from the documents, so gaps get filled." },
    ],
    timeline: [
      { when: "Weeks 1–2", title: "Paid pilot, one location", copy: "Chat on the website, answering from the existing FAQ, with every hand-off reviewed.", payment: "Pilot fee" },
      { when: "Week 3", title: "Review and scope", copy: "Pilot numbers on the table, then a fixed scope for all three locations.", payment: "50% deposit" },
      { when: "Weeks 4–5", title: "Three locations and the queue", copy: "Location-aware answers, the booking queue and the staff hand-off." },
      { when: "Week 6", title: "Launch and training", copy: "A short session for reception at each site, then live.", payment: "50% at launch" },
    ],
    outcome: [
      "The design goal is that four in ten routine questions are answered well without anyone at reception touching them, and that every message gets a first reply within a minute, any time of day.",
      "Equally important is what the assistant never does: it gives no medical advice, and it never guesses. When it does not know, a person answers, with the context already there.",
    ],
    after:
      "Support covers keeping the documents current, a monthly review of hand-offs to find new questions worth answering, and tuning as the clinic adds services.",
    stack: ["Next.js", "LLM API", "Retrieval (pgvector)", "PostgreSQL", "Node.js", "EU hosting"],
  },
  {
    slug: "logistics-portal",
    seo: {
      title: "Shipment Tracking Customer Portal: A Playbook",
      description:
        "How we build a customer portal with live shipment status, documents and delay alerts from several carrier systems, so customers stop asking where their shipment is.",
      keywords: [
        "shipment tracking portal",
        "logistics software development",
        "customer portal development",
        "carrier API integration",
        "freight tracking software",
      ],
    },
    photo: {
      src: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=2000&q=80",
      alt: "Aerial view of rows of shipping containers in a logistics yard",
      credit: "CHUTTERSNAP",
      source: "Unsplash",
      href: "https://unsplash.com/photos/aerial-view-of-shipping-container-yard-9cCeS9Sg6nU",
    },
    concept: true,
    sector: "Logistics",
    client: "A regional freight forwarder with about 300 business customers",
    title: "A tracking portal that answers before customers call",
    summary: "One customer portal with live shipment status, documents and delay alerts, pulled from three carrier systems.",
    offer: "Project Build",
    duration: "6 weeks",
    team: "Founder-led, two engineers",
    art: "webapp",
    ground: "blue",
    visual: "dashboard",
    service: "web-app-development",
    metric: { value: "Half", label: "Design goal: half as many status calls and emails" },
    outcomes: [
      { value: "Half", label: "As many calls and emails asking where a shipment is" },
      { value: "24/7", label: "Status and documents without calling anyone" },
      { value: "3", label: "Carrier systems combined into one timeline" },
    ],
    situation: [
      "Customer service spends most of its day answering one question: where is my shipment? To answer it, someone checks the internal transport system, then one of three carrier portals, then emails the customer back.",
      "Customers also call for proof of delivery and invoices, documents the company already has but can only send by hand. When a shipment is late, the customer usually finds out first and calls, already annoyed.",
    ],
    problem: {
      lead: "The information existed. It was just in four places, and only staff could reach it.",
      points: [
        "Status scattered across the transport system and three carrier portals",
        "Staff time spent relaying information customers could read themselves",
        "Documents sent by hand, one email at a time",
        "Customers learn about delays before the company tells them",
      ],
    },
    approach: [
      {
        title: "Read-only first",
        copy: "The portal reads from the existing systems and adds no new data entry for staff. Nothing about how shipments are booked changes.",
      },
      {
        title: "One status language",
        copy: "Every carrier names its statuses differently. They are mapped once into a single, plain timeline customers understand.",
      },
      {
        title: "Tell them before they ask",
        copy: "When an estimated arrival slips, the customer gets an email with the new time, before they think to call.",
      },
      {
        title: "Pilot with ten customers",
        copy: "A small group of regular customers uses it for a week before everyone gets a login, so the rough edges are found early.",
      },
    ],
    build: [
      { title: "Company accounts", copy: "Each customer company gets logins for its own staff, with roles for operations and finance." },
      { title: "One shipment timeline", copy: "Every shipment, from booking to delivery, in one view, whichever carrier moves it." },
      { title: "Documents on demand", copy: "Proof of delivery, invoices and customs papers downloadable the moment they exist." },
      { title: "Delay alerts", copy: "Automatic emails when an estimated arrival changes, with the new time and the reason." },
      { title: "An internal view", copy: "Customer service sees exactly what the customer sees, so conversations start from the same page." },
    ],
    timeline: [
      { when: "Week 1", title: "Discovery and data mapping", copy: "The transport system, the three carrier APIs, and a map of every status.", payment: "40% deposit" },
      { when: "Week 2", title: "Integration spike", copy: "Live data from all four sources into one model, proven before the interface is built." },
      { when: "Weeks 3–4", title: "Portal and timeline", copy: "Accounts, the shipment list and the timeline, demoed weekly.", payment: "40% on milestone" },
      { when: "Week 5", title: "Documents and alerts", copy: "Document downloads and delay emails, tested against real late shipments." },
      { when: "Week 6", title: "Pilot, then roll-out", copy: "Ten customers for a week, fixes, then logins for everyone.", payment: "20% at launch" },
    ],
    outcome: [
      "The design goal is to halve the calls and emails asking for status, because customers can see it themselves, any time, in one place.",
      "The quieter win is trust: a customer who hears about a delay from you, with a new time, is far less likely to start looking for another forwarder.",
    ],
    after:
      "Support keeps the carrier integrations healthy as their APIs change, and adds what customers ask for next, usually quotes and booking.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Carrier & TMS APIs", "Redis queues", "AWS"],
  },
  {
    slug: "release-pipeline",
    seo: {
      title: "Calm Releases for Many Websites: A Playbook",
      description:
        "How we give a company with forty websites one release pipeline, staging, tested backups and monitoring, so updates stop being a gamble. Planned over four weeks.",
      keywords: [
        "website deployment pipeline",
        "hosting many websites",
        "CI/CD for websites",
        "website monitoring",
      ],
    },
    photo: {
      src: "https://images.unsplash.com/photo-1629904853893-c2c8981a1dc5?auto=format&fit=crop&w=2000&q=80",
      alt: "Two developers working on code at monitors in a bright office",
      credit: "Compagnons",
      source: "Unsplash",
      href: "https://unsplash.com/photos/people-coding-at-monitors-in-workspace-Im_cQ6hQo10",
    },
    concept: true,
    sector: "Cloud",
    client: "A travel group running about 40 regional websites",
    title: "Calm releases for forty websites",
    summary: "One release pipeline, staging and monitoring for forty regional sites, and nobody uploading files by hand.",
    offer: "Audit, then fixed-scope project",
    duration: "4 weeks",
    team: "Founder-led, one engineer",
    art: "cloud",
    ground: "blue",
    visual: "infra",
    service: "cloud-infrastructure",
    metric: { value: "10 min", label: "Design goal: the longest wait from approved change to live" },
    outcomes: [
      { value: "40", label: "Sites on one release process" },
      { value: "10 min", label: "At most, from approved change to live, with a one-click rollback" },
      { value: "0", label: "Releases done by hand over FTP" },
    ],
    situation: [
      "The sites look good. The hosting behind them is a patchwork: some sites on shared hosting, some on a server one developer set up years ago, and releases done by uploading files over FTP.",
      "Friday releases regularly turn into weekend emergencies. Backups exist, but nobody has tried restoring one, and the only person who understands the old server is about to go on leave.",
    ],
    problem: {
      lead: "The risk was invisible until a site went down.",
      points: [
        "Manual releases with no staging to check them first",
        "Backups that have never been restored",
        "Knowledge of the servers held by one person",
        "Outages found when a customer calls, not before",
      ],
    },
    approach: [
      {
        title: "Audit before changing anything",
        copy: "A fixed-price technical audit inventories every site, where it is hosted, how it is released and what is most at risk, with a written plan the company keeps.",
      },
      {
        title: "One pipeline, many sites",
        copy: "Every site deploys the same way from its repository, so a fix to the process fixes it for all forty.",
      },
      {
        title: "Staging for every site",
        copy: "Each change goes to a private link the regional team can check before it goes live.",
      },
      {
        title: "Nothing kept in one head",
        copy: "Everything is defined in code and written down, so the setup survives holidays, new jobs and us.",
      },
    ],
    build: [
      { title: "Release pipelines", copy: "Merge an approved change and it builds, tests and deploys, with a one-click rollback." },
      { title: "Staging links", copy: "A preview of every change, ready to send for sign-off." },
      { title: "Backups that are tested", copy: "Automatic backups, and a scheduled restore test that proves they work." },
      { title: "Monitoring and alerts", copy: "Uptime and error monitoring for every site, alerting the team before a visitor notices." },
      { title: "Runbooks", copy: "How everything works, written down, so no single person is the only one who knows." },
    ],
    timeline: [
      { when: "Week 1", title: "Technical audit", copy: "Every site inventoried, risks ranked, and a migration plan the company keeps.", payment: "Audit fee" },
      { when: "Week 2", title: "Pipeline and first five sites", copy: "The release process proven on five representative sites.", payment: "50% deposit" },
      { when: "Week 3", title: "Migrate in batches", copy: "The remaining sites moved in small groups, each checked on staging first." },
      { when: "Week 4", title: "Monitoring and handover", copy: "Alerts, backup restore tests and runbooks, walked through with the team.", payment: "50% at handover" },
    ],
    outcome: [
      "The goal is that releasing a change to any of the forty sites takes under ten minutes from approval to live, with a rollback a click away, and that no one ever uploads files by hand again.",
      "For the team, it means releases on a Friday afternoon stop being a gamble, and the next developer they hire can understand the setup from the runbooks on day one.",
    ],
    after:
      "Monthly support covers monitoring, updates and restore tests, and new sites join the same pipeline as the group grows.",
    stack: ["GitHub Actions", "Docker", "AWS eu-north-1", "Cloudflare", "Terraform", "Uptime monitoring"],
  },
  {
    slug: "approval-workflow",
    seo: {
      title: "Purchase Approval Workflow Software: A Playbook",
      description:
        "How we replace email approvals and spreadsheets with one purchase approval system: rules finance can change, a full history and accounting sync, in seven weeks.",
      keywords: [
        "purchase approval workflow software",
        "approval workflow automation",
        "accounting software integration",
        "procurement software development",
        "custom workflow software",
      ],
    },
    photo: {
      src: "https://images.unsplash.com/photo-1762427354051-a9bdb181ae3b?auto=format&fit=crop&w=2000&q=80",
      alt: "Office desk with finance paperwork, printed charts, binders and a calculator",
      credit: "Cht Gsml",
      source: "Unsplash",
      href: "https://unsplash.com/photos/desk-with-calculator-charts-and-binders-FVwy7PBiSUo",
    },
    concept: true,
    sector: "Internal tool",
    client: "A wholesale distributor, about 60 staff across two warehouses",
    title: "Purchase approvals, out of email",
    summary: "One simple web app for requests and approvals, replacing an inbox and three spreadsheets.",
    offer: "Project Build",
    duration: "7 weeks",
    team: "Founder-led, two engineers",
    art: "software",
    ground: "ink",
    visual: "flow",
    service: "software-development",
    metric: { value: "Same day", label: "Design goal for approvals that used to take three days" },
    outcomes: [
      { value: "Same day", label: "Approval for an urgent request raised in the morning" },
      { value: "0", label: "Orders typed in twice" },
      { value: "100%", label: "Decisions with a named approver and a timestamp" },
    ],
    situation: [
      "Every purchase starts the same way. Someone in the warehouse fills in a spreadsheet and emails it to their manager. The manager forwards it to finance, finance checks the budget in another spreadsheet, and once it is approved someone types the order into the accounting software by hand.",
      "It worked when the company had one warehouse and a short supplier list. With a second site and twice the volume, requests started getting lost in inboxes. Urgent orders were chased by phone, and finance spent the last days of every month reconciling what had actually been ordered.",
    ],
    problem: {
      lead: "The process had not failed. It had outgrown the tools it was built on.",
      points: [
        "No single place to see what is waiting, and on whom",
        "Approval limits live in people's heads, so they are applied unevenly",
        "Finance re-types every approved order",
        "No record of who approved what when a supplier dispute comes up",
      ],
    },
    approach: [
      {
        title: "Map the real workflow first",
        copy: "Two days with the people who raise, approve and pay for orders, mapping every step and every exception before any code is written.",
      },
      {
        title: "Rules as settings, not code",
        copy: "Approval limits by amount, category and site live on a settings screen finance can change themselves, without a developer.",
      },
      {
        title: "Integrate, do not replace",
        copy: "The accounting software stays. The new app feeds it through its API, so nobody has to change how they close the month.",
      },
      {
        title: "Ship the smallest useful loop first",
        copy: "Request, approve and sync for one site by week four. The second site and the reporting follow once the core loop is proven.",
      },
    ],
    build: [
      { title: "One request form", copy: "Supplier, items and amounts, with attachments and a required reason, from desktop or phone." },
      { title: "Approval chain by rule", copy: "Routes by amount, category and site, and delegates automatically when an approver is away." },
      { title: "A complete audit trail", copy: "Every view, comment and decision recorded with a name and a time." },
      { title: "Accounting sync", copy: "Approved orders appear in the accounting software with the original request linked." },
      { title: "A waiting-on dashboard", copy: "What is waiting, for how long, and on whom, for every manager and for finance." },
    ],
    timeline: [
      { when: "Week 1", title: "Discovery and workflow map", copy: "Interviews, the current process on one page, and the exceptions that matter.", payment: "40% deposit" },
      { when: "Week 2", title: "Scope and architecture", copy: "Fixed scope, data model and the integration plan, agreed in writing." },
      { when: "Weeks 3–4", title: "First working loop", copy: "Request, approve and sync for one site, demoed every Friday on staging." },
      { when: "Weeks 5–6", title: "Second site and reporting", copy: "Rules for both sites, delegation, and the waiting-on dashboard.", payment: "40% on milestone" },
      { when: "Week 7", title: "Test, train, launch", copy: "Real orders in parallel for a week, short training sessions, then go live.", payment: "20% at launch" },
    ],
    outcome: [
      "The goal is simple to state and easy to check: an urgent request raised in the morning is approved and on record the same day, and nobody types an order twice.",
      "Just as valuable is what finance gets back: a month-end that starts from a complete record instead of a hunt through inboxes, and an answer to “who approved this?” in seconds.",
    ],
    after:
      "Dedicated Support covers updates, new approval rules as the business changes, and a monthly look at where requests still wait the longest.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Accounting API", "Docker", "AWS eu-north-1"],
  },
];

export function getCaseStudy(slug) {
  return caseStudies.find((c) => c.slug === slug);
}
