import { company } from "./company";

/**
 * The partner network: how freelancers join, what we look for, and what
 * agencies get from white-label work. Shared by the classic and v2 pages.
 */

export const profileMail = `mailto:${company.email}?subject=${encodeURIComponent("Partner network")}&body=${encodeURIComponent(
  "Hi Nexarrow,\n\nLinks (portfolio, GitHub, LinkedIn):\nWhat I do best:\nRate and availability:\n\n",
)}`;

export const STEPS = [
  ["Send your profile", "Portfolio, GitHub or shipped work, what you do best, your rate and availability."],
  ["A short intro call", "Twenty minutes to talk through your work and how you like to collaborate."],
  ["A small paid task", "One well-scoped piece of real work, paid at your rate. Never free samples."],
  ["Matched to projects", "When a project needs your skills, you get a written brief and agreed milestones."],
];

export const LOOK_FOR = [
  "Engineers and designers with work you can show",
  "React, Next.js, Node.js, Python, cloud or AI integration",
  "Clear written English and reliable async communication",
];

export const WHITE_LABEL = [
  "Your brand, your client",
  "NDA by default",
  "Invoiced from our EU company",
  "A small first task to test us",
  "Weekly demos and code in the repository you choose",
];
