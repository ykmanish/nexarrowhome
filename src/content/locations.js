import { company } from "./company";

/**
 * Two pages for two real questions: "who builds websites and apps in
 * Tallinn?" and "can one team serve us across Europe?". Each says things that
 * are only true for that market, so neither is a copy of the services page
 * with a city name pasted in. Do not add a page per city: thin location pages
 * hurt rankings.
 */

export const locations = [
  {
    slug: "web-development-tallinn",
    seo: {
      title: "Web and App Development in Tallinn, Estonia",
      description:
        "Tallinn-registered web and app development company. Websites, web apps, mobile apps and online stores for Estonian businesses, with local payments and languages.",
      og: "Tallinn, Estonia",
      ogTitle: "Web and app development in Tallinn.",
      keywords: [
        "web development Tallinn",
        "web development company Tallinn",
        "app development Tallinn",
        "software development company Tallinn",
        "website development Estonia",
        "web design Tallinn",
        "mobile app development Estonia",
        "e-commerce development Estonia",
        "IT company Tallinn",
      ],
    },
    area: { "@type": "City", name: "Tallinn", containedInPlace: { "@type": "Country", name: "Estonia" } },
    crumb: "Tallinn",
    label: "Tallinn, Estonia",
    ground: "blue",
    sprite: "pin",
    lead: "Web and app development",
    tail: "in Tallinn, Estonia.",
    intro: `${company.short} is a Tallinn-registered company that designs and builds websites, web apps, mobile apps and online stores for Estonian businesses, and for international companies with a base here.`,
    statement: {
      lead: "In a country where people file their taxes in minutes, nobody waits for a slow website.",
      tail: "Estonian customers are used to good digital services. We build ones that feel at home here.",
    },
    needs: {
      label: "What local projects need",
      lead: "Built for how",
      tail: "Estonia works.",
      intro: "Some details matter on an Estonian site that a foreign template never thinks of. These are the ones we ask about first.",
      items: [
        { title: "Estonian, English and more", copy: "Separate, indexable pages in Estonian, English, Russian or Finnish, with correct hreflang, so each audience finds the right one. You or your translator provide the texts." },
        { title: "Payments people expect", copy: "Bank links, cards, Apple Pay and Google Pay, through the local or international provider you choose." },
        { title: "Parcel lockers at checkout", copy: "Locker selection from the networks people already use across Estonia and the Baltics, right inside the checkout." },
        { title: "Secure sign-in", copy: "Smart-ID, Mobile-ID and ID-card login through a certified provider, when your service needs to know exactly who someone is." },
        { title: "Found in local search", copy: "A Google Business Profile, local structured data and pages that answer what people in Tallinn, Tartu or Pärnu actually search for." },
        { title: "EU rules handled", copy: "GDPR, cookie consent and accessibility are part of the build, with hosting in Stockholm or Frankfurt, close to Estonian visitors." },
      ],
    },
    why: {
      label: "Why a local company",
      lead: "An Estonian contract,",
      tail: "from start to finish.",
      points: [
        ["A company you can look up", `${company.name}, registry code ${company.registry}, is in the public e-Business Register. You can check it in a minute.`],
        ["Simple invoicing", `Invoices in euros from an Estonian VAT-registered company, VAT number ${company.vat}.`],
        ["The same working day", "We are on Tallinn time. Calls in the morning, answers the same day."],
        ["Remote by default", "We work online, which keeps the price down and the pace up. Our registered office is at Tornimäe 5 in the city centre."],
      ],
    },
    services: ["web-development", "web-app-development", "mobile-app-development", "ecommerce-development", "ui-ux-design", "software-development"],
    faqs: [
      ["Do you have an office in Tallinn?", `Our registered office is at ${company.address}. The team works remotely, so meetings are online by default.`],
      ["Which language do you work in?", "We work in English. The websites and apps we build can be in Estonian, English, Russian, Finnish or any other language you need."],
      ["Do you work with companies outside Tallinn?", "Yes, with companies anywhere in Estonia, and across the European Union, the UK and the US."],
      ["How much does a website cost in Estonia?", "It depends on the number of pages, languages and integrations. After a free call you receive one fixed price in euros, with VAT shown separately."],
      ["Can you help us with an e-Residency company?", "Yes. Many e-resident founders run their company entirely online, and so do we. Contracts are signed digitally."],
    ],
  },
  {
    slug: "web-development-europe",
    seo: {
      title: "Web Development Company for All of Europe",
      description:
        "EU-registered web and app development company working across Europe: multilingual websites, web apps and stores, GDPR and accessibility built in, invoiced in euros.",
      og: "Across Europe",
      ogTitle: "One web and app team for all of Europe.",
      keywords: [
        "web development company Europe",
        "web development agency Europe",
        "app development company Europe",
        "software development company EU",
        "nearshore web development",
        "multilingual website development",
        "GDPR compliant web development",
        "European Accessibility Act website",
        "EU software company",
      ],
    },
    area: { "@type": "Place", name: "Europe" },
    crumb: "Europe",
    label: "Across Europe",
    ground: "green",
    sprite: "globe",
    lead: "One web and app team",
    tail: "for all of Europe.",
    intro: `${company.short} is an EU-registered company building websites, web apps, mobile apps and online stores for businesses from Helsinki to Lisbon, with European rules and languages handled from the first day.`,
    statement: {
      lead: "Europe is not one market. It is one set of rules, two dozen languages and a lot of habits.",
      tail: "We build products that respect all three.",
    },
    needs: {
      label: "Built for Europe",
      lead: "The parts that",
      tail: "usually go wrong.",
      intro: "Selling or serving across borders inside Europe has its own checklist. We work through it at the beginning, when it is still easy.",
      items: [
        { title: "Languages that rank", copy: "One address per language and country, correct hreflang and translated metadata, so the French page shows up in France." },
        { title: "GDPR by design", copy: "Only the data you need, consent before tracking, EU hosting, and a data processing agreement with us." },
        { title: "European Accessibility Act", copy: "In force since June 2025 for many consumer services and online stores. We build to WCAG 2.2 AA and check it with a keyboard and a screen reader." },
        { title: "Payments by country", copy: "Cards everywhere, and the local favourites where they matter: iDEAL, Bancontact, Klarna, bank links and SEPA." },
        { title: "Currencies and VAT", copy: "Prices shown correctly per country, the right VAT rate at checkout, and exports your accountant can use." },
        { title: "Fast in every city", copy: "Content served from a network close to the visitor, so it opens as quickly in Porto as in Stockholm." },
      ],
    },
    why: {
      label: "Why one EU team",
      lead: "European law,",
      tail: "one simple contract.",
      points: [
        ["An EU company", `You contract with ${company.name}, registered in Tallinn. Same legal framework, same data protection rules.`],
        ["Easy VAT", "For VAT-registered businesses in other EU countries, invoices normally use the reverse charge. Your accountant will know the drill."],
        ["Overlapping hours", "Tallinn is one hour ahead of central Europe, so your whole working day is ours too."],
        ["No agency layers", "You speak to the person who runs your project, not to an account manager in between."],
      ],
    },
    services: ["web-development", "web-app-development", "ecommerce-development", "mobile-app-development", "saas-platforms", "ai-solutions"],
    faqs: [
      ["Which countries do you work with?", "Any country in the European Union, plus the UK, Norway, Switzerland, the US and India. Everything runs online."],
      ["Do you translate the content?", "We build the structure for every language and import the texts. Translations come from you or a professional translator, because machine text costs trust and rankings."],
      ["Where will our website be hosted?", "In the EU by default, usually Stockholm or Frankfurt, in accounts you own."],
      ["Does the European Accessibility Act apply to us?", "It covers many consumer-facing services, including e-commerce, with exemptions for some very small companies. Your lawyer can confirm whether you are covered. We build to the standard either way."],
      ["In which currency do you invoice?", "In euros, pounds or dollars, by bank transfer, against agreed milestones."],
    ],
  },
];

export const getLocation = (slug) => locations.find((l) => l.slug === slug);
