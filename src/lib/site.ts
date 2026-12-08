/**
 * Site-wide constants for the Business Board site.
 *
 * This project is deliberately independent of the newsroom (torch-frontend):
 * no shared components, no CMS. The only connection is outbound links to
 * babcocktorch.com.
 */

/** The Business Board's contact address. Every mailto link and enquiry form uses it. */
export const CONTACT_EMAIL = "business@babcocktorch.com";

export const SITE_URL = "https://business.babcocktorch.com";
export const SITE_NAME = "The Babcock Torch Business Board";

/** The newsroom. The Business Board links to it; it does not host its content. */
export const NEWSROOM_URL = "https://www.babcocktorch.com";

/** Where a published sponsored article lives on the newsroom domain. */
export const sponsoredUrl = (slug: string) =>
  `${NEWSROOM_URL}/sponsored/${encodeURIComponent(slug)}`;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/advertise", label: "Advertise" },
  { href: "/our-work", label: "Our Work" },
  { href: "/join", label: "Join the Board" },
] as const;

export const mailto = (subject: string, body?: string) => {
  const params = new URLSearchParams({ subject });
  if (body) params.set("body", body);
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${CONTACT_EMAIL}?${params.toString().replace(/\+/g, "%20")}`;
};
