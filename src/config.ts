/** Edit the identity and contact information here. No social profiles are assumed. */
export const site = {
  name: "by Alexa.",
  person: "Alexa",
  role: "Independent Product & QA Specialist",
  email: "hello.byalexa@gmail.com",
  description:
    "Independent functional QA, product and UX audits, and developer-ready requirements. A fresh perspective on your digital product, with clear next steps.",
  socialLinks: [] as { label: string; url: string }[],
};
export const navigation = [
  { label: "Services", href: "/#services" },
  { label: "Selected work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];
export const emailHref = `mailto:${site.email}?subject=${encodeURIComponent("Let’s talk about my product")}&body=${encodeURIComponent("Hi Alexa,\n\nHere’s what I’m working on:\n\nProduct or website:\nWhat I’d like reviewed:\nGoals and preferred timing:\n\nThanks!")}`;
