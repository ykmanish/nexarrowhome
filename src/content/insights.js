/**
 * Insight articles. `art` names the cover render in /public/pictures and `ground`
 * its court colour; `photo` and `hero` are only read by the older draft routes.
 * `seoTitle` is the shorter, search-worded title for results and share cards;
 * `keywords` the searches the article answers.
 */

export const insights = [
  {
    slug: "choosing-a-web-development-company-in-europe",
    seoTitle: "How to Choose a Web Development Company in Europe",
    keywords: ["choose web development company", "web development company Europe", "questions to ask web agency", "hire web developers Estonia"],
    art: "web",
    ground: "orange",
    tag: "Guide",
    date: "Dec 2026",
    read: "6 min",
    title: "How to choose a web development company in Europe.",
    excerpt:
      "Nine questions that separate a dependable web team from a nice-looking proposal, whether you are hiring in Tallinn, Berlin or Lisbon.",
    accent: "lime",
    hero: "grid",
    content: [
      {
        h: "Start with the company, not the portfolio",
        p: [
          "A portfolio shows taste. It does not show who you will be dealing with when something breaks. Before anything else, look the company up in its national business register. In Estonia that is the e-Business Register, and it takes about a minute.",
          "You are checking simple things: that it exists, that it is active, that the name on the proposal is the name on the contract, and that its VAT number is valid. A serious company will put these details on its website without being asked.",
        ],
      },
      {
        h: "Ask who owns the result",
        p: [
          "This is the question that saves the most trouble later. Ask where the code will live, whose name the domain and hosting are in, and what happens to all of it if you part ways.",
          "The answer you want is short. The code is in your repository, the accounts are yours, and there is no licence fee. If the answer involves a proprietary system only they can edit, you are renting your website rather than buying it.",
        ],
      },
      {
        h: "Read the quote for what it leaves out",
        p: [
          "Two quotes for the same website can differ by a factor of three and both be honest. The difference is usually in what is missing: copywriting, translations, redirects from the old site, cookie consent, accessibility, training, and what happens in the first month after launch.",
          "Ask every company to answer the same list. The cheapest quote is often the one with the longest silence.",
          "A fixed price for a written scope protects you more than an hourly rate with an estimate. With a fixed price, a mistake in planning is the supplier's problem. With an estimate, it is yours.",
        ],
      },
      {
        h: "Look for proof you can check today",
        p: [
          "Open three sites they have built on your own phone, on mobile data. Do they appear quickly? Can you read them without zooming? Put one through Google PageSpeed Insights, which is free, and look at the real-user figures rather than the score.",
          "Then ask to see work in progress. A team that shows a working version every week has nothing to hide. A team that goes quiet for two months will also be quiet when it is late.",
        ],
      },
      {
        h: "Check the European details",
        p: [
          "For a site that serves people in the EU, some things are not optional. Tracking needs consent before it starts, not after. Personal data needs a legal basis and a data processing agreement with whoever handles it. Since June 2025 many consumer services and online stores also have to meet accessibility requirements.",
          "Ask how each of these is handled. A confident, specific answer in plain language is a good sign. A promise that a plugin takes care of it is not.",
        ],
      },
      {
        h: "Trust the first conversation",
        p: [
          "Notice whether they ask about your customers before they talk about technology, and whether they are willing to say no. A company that tells you a smaller project would do, or that you do not need them at all, is one you can believe when it says something is worth doing.",
        ],
      },
    ],
  },
  {
    slug: "website-web-app-or-mobile-app",
    seoTitle: "Website, Web App or Mobile App: Which Do You Need?",
    keywords: ["website vs web app", "web app vs mobile app", "do I need an app", "progressive web app"],
    art: "mobile",
    ground: "green",
    tag: "Guide",
    date: "Dec 2026",
    read: "5 min",
    title: "Website, web app or mobile app, and how to tell which you need.",
    excerpt:
      "They cost different amounts, reach people differently and age differently. A plain guide to choosing the right one first.",
    accent: "lime",
    hero: "grid",
    content: [
      {
        h: "Three things that sound alike",
        p: [
          "A website informs. People arrive from a search or a link, read, and perhaps get in touch. A web app lets them do something: sign in, book, pay, track, manage. It runs in the browser, so there is nothing to install. A mobile app does the same from an icon on the phone, through the App Store or Google Play.",
          "Most companies need the first. Many benefit from the second. Fewer than you would think need the third.",
        ],
      },
      {
        h: "Choose a website when people need to find and trust you",
        p: [
          "If your problem is that people do not know you exist, or do not understand what you do, an app will not help. Nobody searches the app store for a company they have not heard of. A fast, clear website that ranks for what your customers search is the better first investment.",
        ],
      },
      {
        h: "Choose a web app when people come back to do something",
        p: [
          "The sign is repetition. If customers call every week to ask the same thing, book the same thing or request the same document, they would rather do it themselves. A web app gives them that on any device, and gives you one version to maintain.",
          "It can also be installed to the home screen and work with a poor connection. For many businesses that is everything they wanted from an app, at a much lower cost.",
        ],
      },
      {
        h: "Choose a mobile app when the phone itself matters",
        p: [
          "An app earns its cost when it is used often, used in motion, or depends on the device: reliable notifications, the camera, location in the background, use without a connection, payments with a touch.",
          "Remember the running costs. Apple and Google each release a new system version every year, and an app that is not updated slowly stops working. Plan for care, not only for launch.",
        ],
      },
      {
        h: "You can grow from one to the next",
        p: [
          "The choice is not final. A web app built with a clean API can later serve a mobile app without being rebuilt. A good order for many companies is website, then web app, then mobile app, each one paid for by what the previous one proved.",
        ],
      },
    ],
  },
  {
    slug: "technical-seo-checklist-for-a-new-website",
    seoTitle: "Technical SEO Checklist for a New Website",
    keywords: ["technical SEO checklist", "SEO for new website", "Core Web Vitals", "hreflang", "website launch checklist"],
    art: "webapp",
    ground: "blue",
    tag: "SEO",
    date: "Dec 2026",
    read: "7 min",
    title: "The technical SEO checklist we use before a website goes live.",
    excerpt:
      "No tricks and no promises of first place. Just the things that quietly hold a new website back when nobody checks them.",
    accent: "lime",
    hero: "grid",
    content: [
      {
        h: "What technical SEO can and cannot do",
        p: [
          "Technical SEO does not make a page interesting. It makes sure that a page which deserves to rank is not held back by something silly: a blocked crawler, a missing title, a page that takes six seconds to appear.",
          "Nobody can guarantee a position on Google, and Google itself says so. What can be guaranteed is that nothing on your side is in the way.",
        ],
      },
      {
        h: "Can search engines reach it",
        p: [
          "Check that robots.txt does not block pages you want found. It happens more often than anyone admits, usually because a test site was copied to production. Submit an XML sitemap in Google Search Console and Bing Webmaster Tools, and make sure it lists only real, final addresses.",
          "Every page needs one canonical address. With and without www, with and without a trailing slash, should all lead to the same place with a permanent redirect.",
        ],
      },
      {
        h: "Does every page say what it is",
        p: [
          "One clear title per page, written for the person searching, with the important words first. One description that gives a reason to click. One main heading. Pages with the same title compete with each other, and all of them lose.",
          "Structured data helps machines understand the rest: who the company is, what a product costs, how pages relate. Only describe what is visible on the page.",
        ],
      },
      {
        h: "Is it fast for real people",
        p: [
          "Google measures speed with real visits, through three figures called Core Web Vitals: how quickly the main content appears, how quickly the page responds to a tap, and how much it jumps around while loading. Good means under 2.5 seconds, under 200 milliseconds, and under 0.1.",
          "The usual causes of a bad result are oversized images, too many third-party scripts and fonts loaded from somewhere else. All three are fixable before launch.",
        ],
      },
      {
        h: "Does it work in every language",
        p: [
          "If you serve several countries, give each language its own address and connect them with hreflang tags that point both ways. Do not switch language automatically based on location: search engines mostly visit from one country and will only ever see one version.",
        ],
      },
      {
        h: "What happens to the old addresses",
        p: [
          "For a redesign this is the most important step of all. List every old address that receives visits or links, and send each one to its closest new page with a permanent redirect. Not all of them to the home page, which search engines treat as a missing page.",
          "Then watch Search Console every few days for the first month. Small mistakes are easy to repair in the first weeks and expensive after a year.",
        ],
      },
    ],
  },
  {
    slug: "custom-software-vs-forced-tools",
    seoTitle: "Custom Software vs Off-the-Shelf: When to Build",
    keywords: ["custom software vs off-the-shelf", "when to build custom software", "replacing spreadsheets with software", "custom software ROI"],
    art: "software",
    ground: "ink",
    photo: {
      src: "https://images.unsplash.com/photo-1783115259399-3a5a3e0e4592?auto=format&fit=crop&w=2000&q=80",
      alt: "Hands typing on a laptop showing an inventory spreadsheet at an office desk",
      credit: "Gorilla ROI Data Connector",
      source: "Unsplash",
      href: "https://unsplash.com/photos/hands-typing-on-a-laptop-displaying-a-data-spreadsheet-9fZuqBYlV1w",
    },
    tag: "Insight",
    date: "May 2026",
    read: "6 min",
    title: "When custom software is a better investment than forcing tools to fit.",
    excerpt:
      "A practical look at the moment when spreadsheets, disconnected SaaS tools, and manual workarounds begin costing more than building the right internal system.",
    accent: "lime",
    hero: "grid",
    content: [
      {
        h: "The problem usually starts as operational friction",
        p: [
          "Many businesses do not decide to build software because they want software. They decide to build because existing tools no longer fit the way work actually happens.",
          "The friction often appears quietly at first: duplicated entries, repeated approvals, broken handoffs, scattered reporting, and growing dependence on manual coordination.",
          "At a certain point, the cost is no longer the monthly tool subscription. The cost becomes delay, inconsistency, and lost visibility."
        ],
      },
      {
        h: "A patchwork stack hides the real cost",
        p: [
          "Teams often keep adding tools as each new problem appears. One system handles records, another handles support, another manages approvals, and a spreadsheet bridges the gaps.",
          "That stack can look affordable on paper, but the hidden cost appears in workarounds, training complexity, fragmented data, and manager time spent reconciling information.",
          "Custom software becomes a rational option when those hidden costs start affecting revenue, service quality, or execution speed."
        ],
      },
      {
        h: "Good custom software is workflow-specific",
        p: [
          "The best internal software is not a generic dashboard with labels changed. It is designed around the exact sequence of decisions, users, exceptions, and dependencies inside the business.",
          "That means the value is not just in having a prettier interface. The value comes from removing repeated effort, reducing ambiguity, and creating a clearer operational system.",
          "When built well, custom software becomes infrastructure for how the business runs."
        ],
      },
    ],
  },
  {
    slug: "ai-features-connected-to-operations",
    seoTitle: "Why AI Features Only Pay Off in Real Operations",
    keywords: ["AI in business operations", "practical AI automation", "AI workflow integration", "LLM features in products"],
    art: "ai",
    ground: "ink",
    photo: {
      src: "https://images.pexels.com/photos/4483942/pexels-photo-4483942.jpeg?auto=compress&cs=tinysrgb&w=2000",
      alt: "Warehouse worker scanning stock with a handheld barcode scanner",
      credit: "Tiger Lily",
      source: "Pexels",
      href: "https://www.pexels.com/photo/photo-of-a-man-scanning-products-in-a-warehouse-4483942/",
    },
    tag: "AI",
    date: "Apr 2026",
    read: "5 min",
    title: "How AI features become valuable only when connected to actual operations.",
    excerpt:
      "Why AI is most useful when it is embedded into business workflows, context, approvals, and action paths instead of staying as an isolated demo feature.",
    accent: "mist",
    hero: "orbits",
    content: [
      {
        h: "Novelty is easy, usefulness is harder",
        p: [
          "It is relatively easy to add an AI box to a product. It is much harder to make that AI useful inside the real work people are trying to complete.",
          "A generic chatbot may look impressive in a demo, but if it does not connect to documents, records, systems, and actions, it remains separate from operations.",
          "The strongest AI features shorten work, improve context, and help users move to the next action with less friction."
        ],
      },
      {
        h: "Context is the difference",
        p: [
          "An AI feature becomes more valuable when it understands the user’s environment: relevant documents, role permissions, workflow state, customer history, or product data.",
          "That context does not appear automatically. It has to be designed through retrieval, system integration, careful prompts, and boundaries around what the model should do.",
          "Without that work, the AI may answer fluently but remain operationally weak."
        ],
      },
      {
        h: "Integration matters more than theatrics",
        p: [
          "Useful AI is often quiet. It drafts, summarises, recommends, routes, or retrieves in ways that save time without demanding attention.",
          "The best implementations reduce repetitive effort while still preserving review, control, and accountability where needed.",
          "That is why AI should be treated as part of product design and systems architecture, not only as a surface-level feature."
        ],
      },
    ],
  },
  {
    slug: "infrastructure-decisions-reduce-friction",
    seoTitle: "Cloud Infrastructure Decisions That Save You Later",
    keywords: ["cloud infrastructure decisions", "DevOps best practices", "CI/CD for startups", "infrastructure for SaaS"],
    art: "cloud",
    ground: "blue",
    photo: {
      src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2000&q=80",
      alt: "Data centre server rack with neatly bundled network cables",
      credit: "Taylor Vick",
      source: "Unsplash",
      href: "https://unsplash.com/photos/cable-network-M5tzZtFCOfs",
    },
    tag: "Cloud",
    date: "Mar 2026",
    read: "7 min",
    title: "Infrastructure decisions that reduce friction later in the product lifecycle.",
    excerpt:
      "Deployment, observability, environment structure, and release discipline often decide whether a growing product becomes easier or harder to operate.",
    accent: "sand",
    hero: "steps",
    content: [
      {
        h: "Infrastructure is part of product quality",
        p: [
          "Teams sometimes treat infrastructure as a later-stage concern, but release confidence, debugging speed, uptime visibility, and environment clarity all shape product quality from the start.",
          "When those systems are weak, even strong application code becomes harder to trust and harder to maintain.",
          "A product that cannot be released cleanly or monitored properly will eventually slow down its own roadmap."
        ],
      },
      {
        h: "Operational clarity compounds over time",
        p: [
          "A clear deployment pipeline, reliable staging environment, structured logs, and visible runtime alerts save time every week, not just during incidents.",
          "They also reduce the mental load on developers because the path from code change to production result becomes easier to understand.",
          "That operational clarity tends to compound as products grow in complexity."
        ],
      },
      {
        h: "Good infrastructure lowers business risk",
        p: [
          "Better infrastructure is not only a technical preference. It lowers delivery risk, shortens issue resolution time, and improves trust in the product.",
          "Businesses feel that impact in missed deadlines, incident handling, and customer experience.",
          "That is why cloud and DevOps choices should be made as part of product planning, not treated as maintenance tasks alone."
        ],
      },
    ],
  },
  {
    slug: "building-saas-for-maintainability",
    seoTitle: "Building Maintainable SaaS as Features Grow",
    keywords: ["maintainable SaaS architecture", "SaaS codebase scalability", "multi-tenant SaaS design", "technical debt in SaaS"],
    art: "saas",
    ground: "lime",
    photo: {
      src: "https://images.unsplash.com/photo-1623479322729-28b25c16b011?auto=format&fit=crop&w=2000&q=80",
      alt: "Developer at a desk writing code, the editor visible on the monitor",
      credit: "Mohammad Rahmani",
      source: "Unsplash",
      href: "https://unsplash.com/photos/man-in-black-long-sleeve-shirt-using-computer-_Fx34KeqIEw",
    },
    tag: "SaaS",
    date: "Feb 2026",
    read: "5 min",
    title: "Building SaaS products that stay maintainable after feature growth.",
    excerpt:
      "A strong SaaS foundation depends on product structure, consistent interface systems, and architecture that remains understandable as the roadmap expands.",
    accent: "sky",
    hero: "columns",
    content: [
      {
        h: "Growth reveals structural weaknesses",
        p: [
          "Many SaaS products feel manageable in their first version because the number of users, modules, and exceptions is still small.",
          "As billing cases, tenant complexity, permissions, reporting needs, and support tools increase, weak structure becomes harder to ignore.",
          "What seemed fast at the beginning can become expensive to evolve later."
        ],
      },
      {
        h: "System thinking matters early",
        p: [
          "Maintainability comes from choices made before the product is crowded with edge cases: component discipline, route structure, data modelling, permissions, and clear feature boundaries.",
          "That does not mean over-engineering. It means creating enough order so the product can absorb growth without becoming confusing to build or operate.",
          "A well-structured SaaS system makes future features easier, not riskier."
        ],
      },
      {
        h: "Consistency supports scale",
        p: [
          "Consistent UI patterns, reusable states, predictable navigation, and aligned backend conventions all reduce product entropy.",
          "This helps users learn the product faster and helps teams ship improvements with less hesitation.",
          "The result is not only cleaner code. It is a more durable product organisation."
        ],
      },
    ],
  },
  {
    slug: "internal-tools-deserve-better-engineering",
    seoTitle: "Why Internal Tools Deserve Better Engineering",
    keywords: ["internal tools development", "admin panel engineering", "back-office software", "internal software quality"],
    art: "design",
    ground: "lime",
    photo: {
      src: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=2000&q=80",
      alt: "Office team at their desks working on computers",
      credit: "Tim van der Kuip",
      source: "Unsplash",
      href: "https://unsplash.com/photos/man-sitting-on-chair-wearing-gray-crew-neck-long-sleeved-shirt-using-apple-magic-keyboard-CPs2X8JYmS8",
    },
    tag: "Product",
    date: "Jan 2026",
    read: "4 min",
    title: "Why internal tools often deserve better engineering than they receive.",
    excerpt:
      "Internal systems influence speed, accuracy, approvals, reporting, and coordination more directly than many businesses realise.",
    accent: "ice",
    hero: "nodes",
    content: [
      {
        h: "Internal tools shape daily work",
        p: [
          "A customer-facing product may get most of the attention, but many businesses rely every day on internal systems for approvals, operations, support, finance, and coordination.",
          "If those systems are difficult to use or poorly connected, the organisation loses time repeatedly in places that rarely appear in public roadmaps.",
          "The effect is operational drag."
        ],
      },
      {
        h: "Underbuilt systems create hidden waste",
        p: [
          "Teams often tolerate weak internal tooling because it feels less urgent than external product work. Over time that creates repeated context switching, duplicate tasks, and avoidable ambiguity.",
          "The waste is hidden because it is spread across teams and routine actions rather than one visible outage.",
          "That is exactly why the impact is easy to underestimate."
        ],
      },
      {
        h: "Better internal software improves leverage",
        p: [
          "Good internal tools increase control, consistency, and throughput. They also improve reporting quality because the underlying workflow becomes more structured.",
          "For many companies, this creates more leverage than another surface-level feature in the customer product.",
          "Internal software is often where operational efficiency becomes visible."
        ],
      },
    ],
  },
  {
    slug: "shipping-features-vs-improving-process",
    seoTitle: "Shipping Features vs Improving Business Processes",
    keywords: ["business process improvement software", "product development strategy", "workflow automation", "feature delivery vs outcomes"],
    art: "care",
    ground: "mist",
    photo: {
      src: "https://images.unsplash.com/photo-1677506050775-18ac86b9c2c0?auto=format&fit=crop&w=2000&q=80",
      alt: "Two colleagues mapping a plan with sticky notes on a whiteboard",
      credit: "Paymo",
      source: "Unsplash",
      href: "https://unsplash.com/photos/two-women-standing-in-front-of-a-white-board-cD6KxGylYo4",
    },
    tag: "Engineering",
    date: "Dec 2025",
    read: "8 min",
    title: "The difference between shipping features and improving a business process.",
    excerpt:
      "Feature output is not the same as operational improvement. Strong product work connects delivery to changed behaviour, reduced friction, or better decisions.",
    accent: "slate",
    hero: "flow",
    content: [
      {
        h: "Output can hide weak outcomes",
        p: [
          "Teams often measure movement through shipped features, but features alone do not prove that the workflow or decision process actually improved.",
          "A new screen, report, or integration can still leave the underlying business problem unresolved.",
          "That is why product delivery should begin with the process being changed, not just the interface being added."
        ],
      },
      {
        h: "A process lens changes scoping",
        p: [
          "When teams focus on process improvement, requirements become clearer. The discussion shifts toward bottlenecks, handoffs, data clarity, approvals, and who needs to act next.",
          "That leads to more precise software because the product is being shaped around operational movement rather than a feature wishlist.",
          "It also makes prioritisation easier because the value is tied to a specific business effect."
        ],
      },
      {
        h: "Software should support the work",
        p: [
          "Well-scoped software changes how work happens. It reduces delay, lowers repetition, creates better visibility, or enables better decisions with less effort.",
          "That kind of product work often looks simpler from the outside because it is solving the right thing.",
          "Shipping less but improving more is often the better outcome."
        ],
      },
    ],
  },
];

export function getInsight(slug) {
  return insights.find((a) => a.slug === slug);
}
