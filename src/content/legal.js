import { company } from "./company";

/**
 * Legal documents, rendered by the shared LegalDoc layout.
 *
 * A section is { h, p: [], list?: [], table?: { head: [], rows: [[]] }, after?: [] }.
 * The one string EMAIL is swapped for a protected email link when rendered,
 * so the address never sits in the HTML for harvesters.
 *
 * Keep these true to what the site does: the form (app/api/contact), consent
 * (lib/consent.js) and the Google tag (lib/analytics.js). When one of them
 * changes, change the text and the date together.
 */

export const EMAIL = "[[email]]";

const UPDATED = { iso: "2026-12-22", text: "22 December 2026" };
const WHO = `${company.name}, registry code ${company.registry}, VAT number ${company.vat}, ${company.address}`;

export const privacyPolicy = {
  updated: UPDATED,
  intro:
    "What personal data we collect, why we need it, who helps us handle it, how long we keep it, and what you can ask us to do with it. Written to be read.",
  summary: [
    ["We collect little", "What you type into the form, what you send us, and the technical records any web server keeps."],
    ["We do not sell data", "Not now, not later, not to anyone. It is used to answer you and to do the work you ask for."],
    ["Tracking is your choice", "Analytics and advertising cookies stay off until you accept them. Rejecting is one click."],
    ["You are in control", "Ask us to show, correct or delete your data at any time. We answer within one month."],
  ],
  sections: [
    {
      h: "Who is responsible for your data",
      p: [
        `The controller is ${WHO}. In this policy, "we" and "us" mean this company.`,
        `For anything about privacy, write to ${EMAIL}. We have not appointed a data protection officer, because the law does not require one for a company of our kind. Your message goes straight to the management.`,
      ],
    },
    {
      h: "What this policy covers",
      p: [
        "It covers this website, the messages and calls you have with us, and the business relationship if you become a client or supplier.",
        "When we build or run software for a client and handle personal data on that client's behalf, the client is the controller and we are the processor. That work is governed by a data processing agreement with the client, and the client's own privacy policy applies to the people using the product.",
      ],
    },
    {
      h: "What we collect, why, and on what basis",
      p: ["The table shows each situation, the data involved, what we use it for, and the legal basis under Article 6(1) of the GDPR."],
      table: {
        head: ["Situation", "Data", "Purpose", "Legal basis"],
        rows: [
          ["You send the contact form", "Name, email, company if given, chosen service, your message, and the page you sent it from", "To answer you and prepare a proposal", "Steps before a contract (b), or our legitimate interest in answering enquiries (f)"],
          ["You email us", "Your address, your message and any attachments", "To answer you and keep a record of what was agreed", "Steps before a contract (b), legitimate interest (f)"],
          ["You book a call", "Name, email, chosen time and time zone, and any notes you add in Calendly", "To hold the call and send the invitation", "Steps before a contract (b)"],
          ["You become a client", "Contact details of the people involved, contract, project messages, invoices and payments", "To deliver the work, invoice it and keep accounts", "Contract (b), legal obligation (c)"],
          ["You visit the site", "IP address, browser type, requested page and time, in server logs", "To deliver the page, keep the site secure and find faults", "Legitimate interest in a secure website (f)"],
          ["The form checks for abuse", "IP address and how long the form was open, held briefly in memory", "To stop spam and automated messages", "Legitimate interest in preventing abuse (f)"],
          ["You accept analytics", "Cookie identifier, pages viewed, device and approximate location", "To see which pages are useful", "Consent (a)"],
          ["You accept advertising", "Cookie identifier, the ad that was clicked, and the fact that an enquiry was sent, never its content", "To measure which ads lead to enquiries", "Consent (a)"],
        ],
      },
      after: [
        "You do not have to give us any data. Without a name, an email address and a message, though, we cannot answer a form.",
        "Please do not send us sensitive data, such as health information, passwords or identity documents, through the form or by email.",
      ],
    },
    {
      h: "Who helps us handle it",
      p: ["We use a small number of service providers. They may use the data only to provide their service to us, under a data processing agreement or equivalent terms."],
      table: {
        head: ["Provider", "What it does for us", "Where"],
        rows: [
          ["Google Workspace (Google Ireland Limited)", "Our email, calendar and documents, including the list where form enquiries are recorded", "EU and other countries where Google operates"],
          ["Amazon Web Services (Amazon Web Services EMEA SARL)", "Hosting of this website and its server logs", company.hosting.place],
          ["Cloudflare (Cloudflare, Inc.)", "Delivers the website through its network and protects it from attacks. It processes the IP address of every visit", "The Cloudflare location nearest to you"],
          ["Calendly (Calendly LLC)", "Booking of calls, on its own page", "United States"],
          ["Google Ads and Google tag (Google Ireland Limited)", "Measurement of visits and advertising, with your consent", "EU and other countries where Google operates"],
        ],
      },
      after: [
        "We may also share data with our accountant, legal advisers or bank where the work requires it, and with public authorities when the law obliges us to.",
        "If you become a client, the tools used for your project are listed in your data processing agreement.",
      ],
    },
    {
      h: "Data outside the EU",
      p: [
        ...(company.hosting.inEU
          ? []
          : [`The server behind this website is currently in ${company.hosting.place}. Amazon Web Services includes the Standard Contractual Clauses in its data processing terms, and these cover data processed there.`]),
        "Some of these providers belong to groups based in the United States, so data may be processed outside the European Economic Area. That happens only where the law allows it: on the basis of an adequacy decision, such as the EU-US Data Privacy Framework for certified companies, or the European Commission's Standard Contractual Clauses.",
        "For data covered by UK law, we rely on UK adequacy regulations, the UK Extension to the Data Privacy Framework, or the UK Addendum to the Standard Contractual Clauses. You can ask us for a copy of the safeguards that apply.",
      ],
    },
    {
      h: "How long we keep it",
      p: ["No longer than we need it. These are our standard periods."],
      table: {
        head: ["Data", "Kept for"],
        rows: [
          ["Enquiries that do not become a project", "24 months after the last contact"],
          ["Client contracts, project messages and files", "The length of the project and 3 years after it, matching the general limitation period in Estonia"],
          ["Invoices and accounting records", "7 years from the end of the financial year, as the Estonian Accounting Act requires"],
          ["Server logs", "Up to 90 days, or longer if needed to investigate an incident"],
          ["IP address in the form's abuse check", "In memory only, for about ten minutes"],
          ["Analytics and advertising cookies", "See the Cookie Policy, or until you withdraw consent"],
        ],
      },
    },
    {
      h: "Your rights",
      p: ["Under the EU GDPR and the UK GDPR you have the right to:"],
      list: [
        "know whether we hold data about you, and receive a copy",
        "have wrong or incomplete data corrected",
        "have data deleted when there is no longer a reason to keep it",
        "have its use restricted while a question is being settled",
        "object to use that is based on our legitimate interest",
        "receive data you gave us in a common, machine-readable format",
        "withdraw consent at any time, without affecting what happened before",
      ],
      after: [
        `Write to ${EMAIL}. It is free, and we answer within one month. We may ask you to confirm who you are, so that we do not hand your data to someone else.`,
        "We do not make decisions about you by automated means, and we do not build profiles that have legal or similar effects.",
      ],
    },
    {
      h: "If you are not satisfied",
      p: [
        "Please tell us first, because most things can be put right quickly. You also have the right to complain to a supervisory authority at any time.",
        "In Estonia this is the Data Protection Inspectorate (Andmekaitse Inspektsioon), Tatari 39, 10134 Tallinn, www.aki.ee. In the United Kingdom it is the Information Commissioner's Office, ico.org.uk. Elsewhere in the EU you can go to the authority where you live or work.",
      ],
    },
    {
      h: "How we protect data",
      p: [
        "The site runs over an encrypted connection. Access to mailboxes, servers and documents is limited to the people who need it. Software is kept up to date and secrets are stored outside the code.",
        "No system is perfectly secure. If a breach is likely to put you at risk, we will tell you and the authority as the law requires.",
      ],
    },
    {
      h: "Cookies and fonts",
      p: [
        "The site needs two small items of browser storage to remember your theme and your cookie choice. Everything else waits for your consent. The full list is in our Cookie Policy.",
        "Before you choose, or if you reject, the Google tag runs in a restricted mode: it sets no cookies and sends only cookieless signals, such as the time and page of a visit, which Google uses for aggregated estimates.",
        "Fonts are served from our own server, so opening a page does not send your address to a font provider.",
      ],
    },
    {
      h: "Children",
      p: ["This website is for businesses. We do not knowingly collect data from anyone under 16. If you believe a child has sent us data, tell us and we will delete it."],
    },
    {
      h: "Changes to this policy",
      p: [
        "We update this page when the site or the law changes, and put the new date at the top. If a change affects how we use data you have already given us, we will tell you directly where we can.",
      ],
    },
  ],
};

export const termsAndConditions = {
  updated: UPDATED,
  intro:
    "Two things in one document: the rules for using this website, and the standard terms our projects start from. Your signed contract always comes first.",
  summary: [
    ["The contract comes first", "If your signed agreement says something different from this page, the agreement applies."],
    ["One fixed price", "Agreed in writing before work begins. Changes are quoted before they are built."],
    ["You own the result", "Everything made for you becomes yours once it is paid for."],
    ["Estonian law", "A company in the EU, under EU rules, with a fair way to settle disagreements."],
  ],
  sections: [
    {
      h: "Who we are",
      p: [
        `This website is operated by ${WHO}. You can reach us at ${EMAIL}.`,
        `Our main activity is computer programming (EMTAK ${company.activity}). The company is entered in the Estonian Commercial Register, which anyone can consult in the e-Business Register.`,
      ],
    },
    {
      h: "What these terms cover",
      p: [
        "Sections 3 to 7 apply to everyone who uses this website. Sections 8 to 17 describe the standard terms for our services. They become part of a contract only when a proposal or agreement we both accept refers to them.",
        "We work with businesses. If you order from us as a consumer, the mandatory consumer rights of your country apply and nothing here limits them.",
      ],
    },
    {
      h: "Using this website",
      p: ["You are welcome to read, link to and share this website. Please do not:"],
      list: [
        "try to gain access to parts of it that are not public, or test its security without our written permission",
        "disrupt it, overload it or send automated messages through its forms",
        "use it to send unlawful, misleading or harmful content",
        "copy whole pages, designs or illustrations and present them as your own",
      ],
    },
    {
      h: "Information on this website",
      p: [
        "We take care to keep the content correct and current, but it is general information, not advice for your particular case. Prices, timelines and descriptions here are not a binding offer until they are confirmed in a proposal.",
        "Pages under Playbooks describe typical projects and how we would approach them. They are marked as concepts, the companies in them are invented, and the figures in them are design goals, not results achieved for a client.",
      ],
    },
    {
      h: "Our content and brand",
      p: [
        "The text, design, illustrations, code and logo on this website belong to us or to those who licensed them to us. You may quote short passages with a link to the source. For anything more, ask us first.",
      ],
    },
    {
      h: "Links to other websites",
      p: ["Some links lead to services we do not run, such as Calendly. Their owners are responsible for their content and their handling of your data."],
    },
    {
      h: "Availability",
      p: ["We aim to keep the website available at all times but cannot promise it. We may change or remove parts of it when needed."],
    },
    {
      h: "Proposals and contracts",
      p: [
        "A project begins when both sides have accepted a written proposal or agreement. It sets out the scope, the price, the milestones and what counts as finished. Sending a form or having a call does not commit either of us to anything.",
        "A proposal is valid for 30 days unless it says otherwise. Acceptance by email or by digital signature is enough.",
      ],
    },
    {
      h: "Working together",
      p: [
        "We work with professional care, show progress every week and tell you early when something is at risk. To keep the plan, we need content, access and decisions from you at the agreed times. If these arrive late, dates move by at least the same amount.",
        "You confirm that you have the right to use the material you give us, such as text, photographs, logos and data.",
      ],
    },
    {
      h: "Changes in scope",
      p: ["Ideas improve along the way. When a change goes beyond the agreed scope, we describe it in writing with its effect on price and dates, and begin only after you agree."],
    },
    {
      h: "Prices and payment",
      p: [
        "Prices are in euros unless agreed otherwise and do not include VAT, which is added where the law requires it. For VAT-registered businesses in other EU countries the reverse charge normally applies.",
        "Smaller projects are paid 50% in advance and 50% on completion. Larger ones are split into milestones, usually 40%, 40% and 20%. Monthly support is paid in advance. Invoices are due within 14 days.",
        "For late payment we may charge statutory interest under the Estonian Law of Obligations Act, and pause work after a written reminder.",
        "Costs of third-party services, such as hosting, domains, app store accounts, stock images or licences, are yours and are agreed with you beforehand.",
      ],
    },
    {
      h: "Delivery and acceptance",
      p: [
        "When a milestone is ready we give you access to test it. You have 10 working days to accept it or to tell us in writing what does not match the agreed scope. We correct that at our own cost. If we hear nothing in that time, or you begin using the work in production, the milestone counts as accepted.",
      ],
    },
    {
      h: "Who owns the work",
      p: [
        "Once you have paid for it in full, everything made specifically for you is yours: source code, design files and content. We transfer the economic rights and, for moral rights that cannot be transferred, give you a permanent, exclusive licence to use and change the work.",
        "General tools and components we bring with us stay ours, and you receive a permanent, free, worldwide licence to use them as part of your product. Open-source and third-party software keeps its own licence, and we tell you about any that would limit your use.",
        "We may name you as a client and show public parts of the work only if you agree in writing.",
      ],
    },
    {
      h: "Warranty and support",
      p: [
        "For 30 days after acceptance we correct faults in our work free of charge. A fault is a difference from the agreed scope. It does not include changes made by others, new requirements, or failures of third-party services.",
        "After that, support is available on a monthly plan.",
        "We build websites to current technical standards for search engines, but no one controls their results, so we do not guarantee positions, traffic or sales.",
      ],
    },
    {
      h: "Confidentiality and personal data",
      p: [
        "Each side keeps the other's confidential information secret, uses it only for the project, and continues to do so for three years after it ends. We are glad to sign a separate NDA.",
        "If the work involves personal data for which you are responsible, we sign a data processing agreement under Article 28 of the GDPR before we start. How we handle data for our own purposes is described in the Privacy Policy.",
      ],
    },
    {
      h: "Liability",
      p: [
        "Neither side is liable for loss of profit or indirect loss. Our total liability for a project is limited to the amount you paid for it in the 12 months before the claim.",
        "These limits do not apply to damage caused intentionally or through gross negligence, to injury or death, or wherever the law does not allow liability to be limited.",
        "Neither side is responsible for delay caused by events beyond its reasonable control, for as long as they last.",
      ],
    },
    {
      h: "Ending a project",
      p: [
        "Either side may end a project with 30 days' written notice, or at once if the other seriously breaches the agreement and does not put it right within 14 days of being told.",
        "You then pay for the work done up to that point and receive it, in whatever state it is in. Money paid in advance for work not yet done is returned.",
      ],
    },
    {
      h: "Law and disputes",
      p: [
        "These terms are governed by the law of Estonia. If something goes wrong, we first try to settle it by talking. If that does not work within 30 days, the dispute goes to Harju County Court in Tallinn, unless mandatory law gives you another court.",
        "If one part of these terms turns out to be invalid, the rest stays in force.",
      ],
    },
    {
      h: "Changes to these terms",
      p: ["We may update this page. The date at the top shows the current version. A signed project keeps the terms it was signed with."],
    },
  ],
};

export const cookiePolicy = {
  updated: UPDATED,
  intro:
    "Everything this website can store in your browser, listed by name. Two small items keep the site working. The rest waits until you say yes.",
  settings: true,
  sections: [
    {
      h: "What cookies are",
      p: [
        "A cookie is a small text file a website stores in your browser. Local storage does a similar job but stays in your browser and is not sent with every request. This page covers both.",
      ],
    },
    {
      h: "Always on, because the site needs them",
      p: ["These keep the site working and safe, are not used to follow you around, and need no consent."],
      table: {
        head: ["Name", "Type", "What it does", "How long"],
        rows: [
          ["nexarrow-theme", "Local storage", "Remembers whether you chose the light or the dark theme", "Until you clear it"],
          ["nexarrow-consent", "Local storage", "Remembers your cookie choice and when you made it", "Until you clear it or we ask again"],
          ["__cf_bm, cf_clearance", "Cookie, set by Cloudflare", "Only if its security checks need to tell a person from a bot", "30 minutes, or up to 1 year for a passed check"],
        ],
      },
    },
    {
      h: "Analytics, only if you accept",
      p: ["Set by Google to count visits and show which pages are useful. You will only find them in your browser after you have accepted analytics."],
      table: {
        head: ["Name", "Type", "What it does", "How long"],
        rows: [
          ["_ga", "Cookie, set by Google", "Tells one visitor from another with a random number", "Up to 2 years"],
          ["_ga_ followed by an ID", "Cookie, set by Google", "Keeps track of a single visit", "Up to 2 years"],
        ],
      },
    },
    {
      h: "Advertising, only if you accept",
      p: ["Set by Google Ads so that we can see which ads bring enquiries. What you write in the form is never shared with Google Ads."],
      table: {
        head: ["Name", "Type", "What it does", "How long"],
        rows: [
          ["_gcl_au", "Cookie, set by Google", "Links a visit to an enquiry for measurement", "90 days"],
          ["_gcl_aw", "Cookie, set by Google", "Remembers that you arrived through one of our ads", "90 days"],
        ],
      },
    },
    {
      h: "Before you choose, and if you reject",
      p: [
        "The Google tag loads in a restricted mode called Consent Mode. It sets no cookies and reads none. It sends cookieless signals, such as the time, the page and the type of browser, which Google uses for estimates about groups of visits.",
        "Rejecting is as easy as accepting, and every page works the same either way.",
      ],
    },
    {
      h: "Changing your mind",
      p: [
        "Open Cookie settings at the bottom of any page, or with the button on this page, and choose again. When you withdraw consent, the site deletes the cookies listed above from your browser. You can also delete them yourself in your browser settings.",
      ],
    },
    {
      h: "Booking a call",
      p: ["The booking link opens Calendly on its own website, which has its own cookies and its own choices. We do not embed it here, so nothing from Calendly loads until you go there."],
    },
    {
      h: "Questions",
      p: [`Write to ${EMAIL}. How we handle personal data in general is described in the Privacy Policy.`],
    },
  ],
};
