/**
 * The Our Work portfolio: published sponsored articles.
 *
 * The articles themselves live on the newsroom at
 * babcocktorch.com/sponsored/<slug>; this list only links to them. To add
 * one, copy the example below into WORK (newest first) and redeploy.
 *
 *   {
 *     slug: "the-article-slug",          // the part after /sponsored/
 *     title: "Headline as published",
 *     client: "Sponsor or client name",
 *     producedBy: "client",               // "board" if the Business Board wrote it
 *     date: "2027-01-15",                 // publication date, YYYY-MM-DD
 *     summary: "One or two sentences on the piece.",
 *     image: "https://...",               // optional: lead image URL
 *   },
 */

export type WorkItem = {
  slug: string;
  title: string;
  client: string;
  /** Who produced the piece: the Business Board, or the client themselves. */
  producedBy: "board" | "client";
  /** Publication date, YYYY-MM-DD. */
  date: string;
  summary?: string;
  /** Optional lead image URL (any host; rendered with a plain <img>). */
  image?: string;
};

export const WORK: WorkItem[] = [];
