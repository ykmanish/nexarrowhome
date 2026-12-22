/**
 * Company-wide content. Pages and sections stay layout-only; every sentence a
 * visitor reads lives in src/content so copy changes never touch markup.
 */

export const company = {
  name: "Nexarrow OÜ",
  short: "Nexarrow",
  email: "hello@nexarrow.eu",
  registry: "17521430",
  vat: "EE102992676",
  city: "Tallinn, Estonia",
  region: "European Union",
  address: "Tornimäe tn 5, 10145 Tallinn, Estonia",
  activity: "62101 Computer programming activities",
  /**
   * Where this website's own server runs. The privacy policy states it, so
   * change both values together when the server moves (e.g. "Stockholm,
   * Sweden" and true).
   */
  hosting: { place: "Sydney, Australia", inEU: false },
  url: "https://nexarrow.eu",
  /** The company's public entry, so anyone can check it is real. */
  registerUrl: "https://ariregister.rik.ee/eng/company/17521430",
  /** How fast every enquiry gets an answer. */
  reply: "within 24 hours",

  /* ── Fill these in. Empty values are simply left off the site. ── */
  /** The intro-call booking page; "Book a call" opens it in a new tab. */
  booking: "https://calendly.com/manish-nexarrow/intro-call-with-nexarrow",
  /** Company page, e.g. "https://www.linkedin.com/company/nexarrow". */
  linkedin: "",
  /** e.g. "https://github.com/nexarrow". */
  github: "",
  /** A UK number in international format, e.g. "+44 20 1234 5678". */
  phone: "",
  /** Review profiles; each shows under "Verify us" once it has a link. */
  profiles: {
    clutch: "",
    goodfirms: "",
    trustpilot: "",
  },
};

/**
 * Where every "Book a call" goes: the calendar when one is set, otherwise the
 * booking block on the contact page.
 */
export const bookingHref = company.booking || "/contact#book";

/**
 * The founder, if named: added to the structured data search engines read,
 * and the LinkedIn profile to "Verify us" in the footer. Empty values are
 * left off.
 */
export const founder = {
  name: "",
  /** e.g. "https://www.linkedin.com/in/your-name". */
  linkedin: "",
};

/**
 * Real proof only. Each list stays empty, and its section stays off the site,
 * until there is something true to show.
 *
 * testimonials: { quote, name, role, company, href? }. Use the client's own
 *   words with their written permission; never write or edit a quote for them.
 * certifications: { name, detail, href }, e.g. { name: "Cyber Essentials",
 *   detail: "Certificate no. …", href: "<IASME verification link>" }.
 */
export const testimonials = [];
export const certifications = [];

/**
 * "Why Nexarrow" on the home page: what working with us is like, each a
 * commitment rather than a boast.
 */
export const valueProps = [
  {
    icon: "price",
    title: "Fixed price, no surprises",
    copy: "Scope, milestones and price agreed in writing before work starts. Changes are quoted before they are built.",
  },
  {
    icon: "demo",
    title: "Weekly demos you can click",
    copy: "Every week you open a working version on a private link, not a status report or a slide.",
  },
  {
    icon: "code",
    title: "You own 100% of the code",
    copy: "Work lands in your own repository from day one. No lock-in, no licence fees, no hostage hosting.",
  },
  {
    icon: "gdpr",
    title: "EU contract, GDPR built in",
    copy: "You contract with an EU-registered company. A data processing agreement is signed before we touch personal data.",
  },
  {
    icon: "clock",
    title: "Your time zone, your hours",
    copy: "Calls and demos booked in UK, EU or US business hours, and messages answered within a day.",
  },
  {
    icon: "person",
    title: "One person accountable",
    copy: "The founder runs every engagement directly: the same person from the first call to handover.",
  },
];

/** Figures under "Why Nexarrow": each one a commitment, not a claim. */
export const valueStats = [
  { value: 24, suffix: "h", pad: 2, label: "Longest wait for a reply to any message" },
  { value: 100, suffix: "%", pad: 1, label: "Of the code is yours once it is paid for" },
  { value: 1, suffix: "", pad: 2, label: "Week between demos of working software" },
  { value: 3, suffix: "", pad: 2, label: "Currencies we quote and invoice in: EUR, GBP, USD" },
];

/**
 * Ways to work with us, from the smallest first step to ongoing work. Every
 * term here matches the payment terms in `safeguards` and the FAQ.
 */
export const engagements = [
  {
    name: "Audit or pilot",
    tag: "Start small",
    copy: "A short, paid first step: a website or product audit, or a pilot that proves the direction before a bigger build.",
    points: ["Clear findings and a plan in writing", "Credited in full if you continue", "Typically one to two weeks"],
    cta: "Ask about an audit",
  },
  {
    name: "Fixed-scope project",
    tag: "Best for a new build",
    copy: "A website, web app, SaaS product or AI feature, built to an agreed scope at a fixed price.",
    points: ["Fixed price, agreed before work starts", "Paid by milestone: 40/40/20", "Weekly demos on a staging link"],
    cta: "Get a fixed quote",
    featured: true,
  },
  {
    name: "Ongoing support",
    tag: "After launch",
    copy: "Fixes, monitoring, hosting, SEO and new features, month by month, once your site or product is live.",
    points: ["A monthly plan, paid in advance", "Response times agreed up front", "All code and access stay yours"],
    cta: "Plan ongoing support",
  },
];

/** The trust strip under the home hero: facts a buyer can check or hold us to. */
export const trustPoints = [
  { label: "EU company", value: `Reg. ${company.registry}`, href: company.registerUrl },
  { label: "VAT", value: company.vat },
  { label: "Ownership", value: "You own 100% of the code" },
  { label: "Progress", value: "Weekly demos" },
  { label: "Payment", value: "Milestone payments" },
  { label: "Response", value: `Reply ${company.reply}` },
];

/**
 * Working with UK and EU clients as a remote team behind an EU company: the
 * questions a cautious buyer asks, answered as commitments. Keep every line
 * true; change it here if how you work changes.
 */
export const crossBorder = [
  {
    title: "EU and UK GDPR",
    copy: "We work under EU GDPR, and under UK GDPR for UK clients. A data processing agreement is signed before we handle personal data, and any transfer outside the EU or UK is covered by Standard Contractual Clauses or the UK Addendum.",
  },
  {
    title: "Data where it must stay",
    copy: "Hosting in the region your data needs: Stockholm or Frankfurt for EU data, London for UK data.",
  },
  {
    title: "Your working day",
    copy: "Calls and demos are booked in your business hours, and what you raise in your morning is usually picked up the same day.",
  },
  {
    title: "One point of contact",
    copy: "The founder runs every engagement directly. Scope, progress and questions go to the same person, from the first call to handover.",
  },
  {
    title: "Euros, pounds or dollars",
    copy: "Quotes and invoices in EUR, GBP or USD from our EU company, paid by bank transfer against agreed milestones.",
  },
];

/** "How we keep you safe": one doubt each, removed before it comes up. */
export const safeguards = [
  {
    title: "A written contract",
    copy: "Scope, milestones and price agreed in writing before any work starts, signed digitally.",
  },
  {
    title: "NDA when you need it",
    copy: "We sign your NDA before you share anything sensitive, usually the same day.",
  },
  {
    title: "Deposit and milestones",
    copy: "50% upfront on small projects, 40/40/20 on larger ones. You pay as working software arrives.",
  },
  {
    title: "Code in your repository",
    copy: "Work lands in your own GitHub from day one, and you own 100% of the code once it is paid for.",
  },
  {
    title: "Weekly demos",
    copy: "Every week you open a working version on a private link, not a status report.",
  },
  {
    title: `Replies ${company.reply}`,
    copy: "Every message answered within a day, and a short written summary after every call.",
  },
];

/** The tools we ship with most — running along the bottom of the home hero. */
export const toolbelt = [
  "React",
  "Next.js",
  "TypeScript",
  "React Native",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Shopify",
  "Stripe",
  "Figma",
  "GSAP",
  "AWS",
  "Cloudflare",
  "Docker",
];

/**
 * "From scattered work to one system" on the home page: where the work lives
 * before, the three things we do with it, and what it runs on after.
 * Illustrative labels, not client results. `before` comes in pairs, one pair
 * per stage.
 */
export const oneSystem = {
  before: [
    "orders_final_v7.xlsx",
    "invoice_0423.pdf",
    "Re: Fwd: who approved this?",
    "Chasing sign-off on chat",
    "Copy-paste between tools",
    "Re-typing into the CRM",
  ],
  stages: ["Capture", "Route", "Automate"],
  after: [
    "Approvals that route themselves",
    "Live numbers, one dashboard",
    "AI clearing the busywork",
    "A self-serve customer portal",
    "Synced with the tools you keep",
  ],
};

export const problems = [
  {
    title: "The website looks fine but brings nothing in",
    note: "Slow pages, a vague message and no clear next step. Visitors leave and nobody knows why.",
  },
  {
    title: "The idea is ready but the product is not",
    note: "You know what customers want. What is missing is a team that turns it into something they can use.",
  },
  {
    title: "The last developer disappeared",
    note: "Nobody knows how it works, where it is hosted, or who has the passwords. It needs a careful new home.",
  },
];

/**
 * The delivery path every engagement follows. `artifact` is what exists at the
 * end of the stage — the thing you can hold us to.
 */
export const deliveryPath = [
  {
    title: "Discovery",
    artifact: "A written brief",
    copy: "A short call, then a closer look: your goals, your users, what exists today and what is worth building first.",
  },
  {
    title: "Scope and price",
    artifact: "Fixed quote and contract",
    copy: "Pages, screens and features listed one by one, with milestones, dates and one fixed price. Nothing starts before you agree.",
  },
  {
    title: "Design",
    artifact: "Clickable prototype",
    copy: "Structure first, then the finished look, for desktop and phone. You click through it before a line of code is written.",
  },
  {
    title: "Build",
    artifact: "Weekly demo link",
    copy: "Working software every week on a private link. You comment on the real thing, and changes stay cheap.",
  },
  {
    title: "Test",
    artifact: "Launch checklist",
    copy: "Speed, search, accessibility, security and every common device. We fix what we find before your customers find it.",
  },
  {
    title: "Launch and care",
    artifact: "Live, and looked after",
    copy: "We go live together, watch the first weeks closely, and keep improving on a monthly plan if you want one.",
  },
];

/**
 * The three kinds of teams most work comes from, each in its own words, with
 * what we do for it and where to read more. Photos are free-licence stock
 * (Unsplash).
 */
export const audiences = [
  {
    label: "Local and growing companies",
    situation: "Our website looks dated and does not bring in enough enquiries.",
    help: "A fast, modern website that says clearly what you do, ranks for what people search, and that your team can edit without calling a developer.",
    link: { href: "/services/web-development", label: "Website development" },
    photo: {
      src: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=80",
      alt: "An office team at their desks working on computers",
    },
  },
  {
    label: "Founders and startups",
    situation: "We have a validated idea and need a product people can sign up to and pay for.",
    help: "A lean first version of your web or mobile app, with accounts, payments and the one workflow that matters, demoed every week.",
    link: { href: "/work/saas-mvp", label: "The SaaS MVP playbook" },
    photo: {
      src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
      alt: "A small startup team working together around laptops at a shared table",
    },
  },
  {
    label: "Brands and online shops",
    situation: "We want to sell online, in more than one country, without a store that fights us.",
    help: "An online store that is quick to buy from and easy to run, with European payments, delivery, languages and VAT set up properly.",
    link: { href: "/services/ecommerce-development", label: "E-commerce development" },
    photo: {
      src: "https://images.unsplash.com/photo-1629904853893-c2c8981a1dc5?auto=format&fit=crop&w=1400&q=80",
      alt: "Two developers working on code at monitors in a bright office",
    },
  },
];

export const principles = [
  ["Clear", "Plain language, written scope, one price. You always know what is happening and what comes next."],
  ["Useful", "We build what helps your customers and your business, not what only looks good in a demo."],
  ["Fast", "Pages and apps that open instantly. Speed is part of the design, not a fix at the end."],
  ["Lasting", "Clean code, common technology and documentation, so it is still easy to change in five years."],
  ["Honest", "If you do not need us, or need something smaller, we say so on the first call."],
];

export const manifesto = [
  "Useful comes before impressive.",
  "If a page is slow, it is not finished.",
  "One fixed price is kinder than ten estimates.",
  "Show the work every week, even when it is rough.",
  "The client owns the code. Always.",
  "Accessible to everyone, from the first sketch.",
  "Privacy is a feature, not a banner.",
  "AI should take work off people, and know its limits.",
  "Simple technology ages better than clever technology.",
  "Launch day is the beginning, not the end.",
];

export const capabilities = [
  { area: "Web", what: "Websites, landing pages and online stores", note: "Next.js, Shopify, headless CMS" },
  { area: "Apps", what: "Web apps, portals and mobile apps for iOS and Android", note: "React, React Native, Node.js" },
  { area: "Design", what: "Research, prototypes, interfaces and design systems", note: "Figma, WCAG 2.2 AA" },
  { area: "Software", what: "Custom platforms, APIs and integrations", note: "TypeScript, Python, PostgreSQL" },
  { area: "AI", what: "Assistants, document tools and automation", note: "Retrieval, evaluation, guardrails" },
  { area: "Cloud", what: "Hosting, releases, monitoring and backups", note: "AWS, Cloudflare, Hetzner" },
];

export const companyFacts = [
  { label: "Legal entity", value: company.name, detail: `Registry code ${company.registry}` },
  { label: "Tax", value: "EU VAT registered", detail: `VAT no. ${company.vat}` },
  { label: "Registered office", value: company.city, detail: company.address },
  { label: "Delivery", value: "Remote-first", detail: "Clients in Estonia, the EU, the UK, the US and India" },
  { label: "Activity", value: "Computer programming", detail: `EMTAK ${company.activity}` },
];

export const faqs = [
  ["What does Nexarrow do?", "Nexarrow designs and builds websites, web apps, mobile apps, online stores, SaaS products, custom software and AI tools, and looks after them once they are live. One team covers design, development, launch and support."],
  ["Where is Nexarrow based?", `${company.name} is registered in ${company.city}, in the European Union, and that is the company you contract with and receive invoices from. We work remotely with clients in Estonia, across Europe, in the UK, the US and India.`],
  ["How much does a website or an app cost?", "Every project is quoted as one fixed price after a short call, because the honest answer depends on pages, features and integrations. You can also begin with a small paid audit or pilot, credited in full if you continue."],
  ["How long does it take?", "You get a dated plan with your quote. A focused website is usually a matter of weeks, a first version of an app typically two to three months. You see a working version every week along the way."],
  ["Who owns the code and the design?", "You do. Work lives in your own repository from day one, and code, design files and accounts are 100% yours once they are paid for."],
  ["How do payments work?", "50% upfront on small projects and 40/40/20 milestones on larger ones, by bank transfer, in EUR, GBP or USD. Support is paid monthly in advance."],
  ["Do you help with SEO?", "Yes. Technical SEO is part of every website: structure, metadata, structured data, sitemap, redirects and speed. Nobody can promise a position on Google, and we do not, but a site we build gives you a fair start."],
  ["Do you build mobile apps for both iPhone and Android?", "Yes, usually from one codebase with React Native, published under your own App Store and Google Play accounts."],
  ["How do you handle GDPR?", "We work under EU GDPR, and under UK GDPR for UK clients. A data processing agreement is signed before we handle personal data, and data can be hosted in the EU or the UK when it must stay there."],
  ["Do you make sites accessible?", "Yes. We design and build to WCAG 2.2 level AA, which also helps you meet the European Accessibility Act where it applies to your business."],
  ["How do time zones work?", "Tallinn is one hour ahead of central Europe and two ahead of London. Calls and demos are booked in your business hours, including US mornings."],
  ["Can you take over an existing website or app?", "Yes. We begin with a paid audit so you get a clear written picture of its condition, then agree what to fix, improve or rebuild."],
  ["Can you work with our own team?", "Yes. We can take one feature or one product from start to finish, or work alongside your developers in your repository and process."],
  ["Do you offer support after launch?", "Yes. Monthly plans cover updates, security, monitoring, fixes and new features, with response times agreed in writing."],
  ["How do we start?", `Book a free 30-minute call or send a short brief. We reply ${company.reply} with questions, a direction and a rough price.`],
];

/** After someone gets in touch: what happens next, in three steps. */
export const nextSteps = [
  ["Share the problem", "A call or a brief: what you are building or fixing, who it affects, and why now."],
  ["Get a direction", `We reply ${company.reply} with questions, a practical direction and a rough price.`],
  ["Start small", "A paid audit or pilot, or a fixed-scope plan with milestones, a contract and a deposit."],
];

/**
 * What clients can hold us to. This fills the space where testimonials go,
 * and gives way to them as soon as `testimonials` above has a real one.
 */
export const promises = [
  { quote: "You get one fixed price in writing, before any work starts. If something changes, it is quoted before it is built.", title: "One price, agreed first", detail: "In every contract" },
  { quote: "Every week there is a link you can open and click. If you do not like what you see, you say so while it is still cheap to change.", title: "A working demo every week", detail: "From the first weeks of build" },
  { quote: "The code sits in your repository from day one. If you ever leave, you take everything with you and it keeps working.", title: "Your code, your accounts", detail: "No lock-in, no licence fees" },
  { quote: "Write to us on any day and you have a reply within 24 hours, from the person who runs your project.", title: "An answer within a day", detail: "Same person, first call to handover" },
  { quote: "If a smaller job, a ready-made product or another company would serve you better, we tell you on the first call.", title: "An honest no", detail: "The call is free either way" },
];

/** Cities on the working-hours chart, with 9 to 18 office hours in each. */
export const officeHours = [
  { city: "Tallinn", zone: "Europe/Tallinn", home: true },
  { city: "Berlin", zone: "Europe/Berlin" },
  { city: "London", zone: "Europe/London" },
  { city: "New York", zone: "America/New_York" },
];

/** How an invoice schedule looks: the same terms as in `safeguards` and the FAQ. */
export const paymentPlans = [
  {
    name: "Larger projects",
    parts: [
      { share: 40, title: "To begin", copy: "Books the team and starts the design." },
      { share: 40, title: "At the middle milestone", copy: "Paid when the agreed part works and you have seen it." },
      { share: 20, title: "At launch", copy: "Paid when it is live and accepted." },
    ],
  },
  {
    name: "Small projects",
    parts: [
      { share: 50, title: "To begin", copy: "Starts the work." },
      { share: 50, title: "At launch", copy: "Paid when it is live and accepted." },
    ],
  },
];

/** What the arrow in the name stands for, on the About page. */
export const arrowMeaning = [
  { title: "It points up.", copy: "Whatever we build has to leave you better off: more enquiries, less routine work, happier customers. If it does not, we should not build it." },
  { title: "It has one direction.", copy: "One plan, one price and one person who answers for the result. You never have to work out who is responsible." },
  { title: "It bends without breaking.", copy: "Projects change on the way, and good plans leave room for that. We adjust in small weekly steps, so a change of mind stays cheap." },
];

/** Questions people have right before they write, for the contact page. */
export const contactFaqs = [
  ["What happens after I send a brief?", `You get a personal answer ${company.reply}: a few questions, a first direction and a rough price range. If it looks right to you, we arrange a call and put the exact scope and price in writing.`],
  ["Is the first call really free?", "Yes. It takes 30 minutes, there is nothing to prepare and nothing to sign. If we are not the right company for the job, we tell you on that call."],
  ["Will you sign an NDA first?", "Yes. Send us yours, or ask for ours, and we usually sign the same day. You can write in general terms until then."],
  ["What should I include in a brief?", "What you want to achieve, who will use it, what exists today, and anything you already know about budget and timing. A few sentences are enough to begin."],
];
