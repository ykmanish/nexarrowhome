/** Words for the cookie banner. Keep them true to what the site actually sets. */

export const consentCopy = {
  title: "Cookies on this site",
  body: "We use cookies to see which of our Google ads bring enquiries, and to understand how the site is used. They stay off unless you accept. You can change your mind any time under Cookie settings in the footer.",
  accept: "Accept all",
  reject: "Reject all",
  customise: "Choose",
  save: "Save choices",
  policy: "Privacy policy",
  categories: [
    {
      key: "necessary",
      name: "Strictly necessary",
      copy: "Keeps the site working and remembers your theme and this choice. Always on.",
      locked: true,
    },
    {
      key: "analytics",
      name: "Analytics",
      copy: "Counts visits and how pages are used, so we can improve the site.",
    },
    {
      key: "ads",
      name: "Advertising",
      copy: "Lets Google Ads measure which ads lead to an enquiry. Sets Google cookies and shares that measurement with Google.",
    },
  ],
};
