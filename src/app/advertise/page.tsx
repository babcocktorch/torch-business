import type { Metadata } from "next";
import MailForm, { type Field } from "@/components/mail-form";
import { Page, PageIntro, SectionHeading } from "@/components/ui";
import { NEWSROOM_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Advertise",
  description:
    "Reach the Babcock University community through The Babcock Torch: sponsored posts and display advertising.",
};

const PRODUCTS = [
  {
    id: "sponsored-posts",
    name: "Sponsored posts",
    body: [
      "An article produced for your organisation and published at babcocktorch.com/sponsored/. It is labelled “Paid Post by” your name above the headline and set in its own template.",
      "Sponsored posts are kept out of the homepage news, the section pages and Most Read. When we share them on social media they are prefaced “From Our Advertiser:”.",
      "We can write the piece for you, or publish one you supply once it meets our specifications below.",
    ],
  },
  {
    id: "display-advertising",
    name: "Display advertising",
    body: [
      "A banner in the advertising slot on the newsroom's article pages, marked ADVERTISEMENT and linked to your site.",
      "No article, no byline and no listing anywhere on the site. It suits groups that want visibility without a sponsored post: events, launches, sign-ups.",
    ],
  },
];

const SPECS = [
  {
    product: "Sponsored posts",
    rows: [
      ["Length", "600 to 1,200 words, supplied as a Word or Google document"],
      ["Headline", "Up to 90 characters, in sentence case"],
      ["Sponsor name", "Exactly as it should appear after “Paid Post by”"],
      ["Lead image", "Landscape, at least 1600 px wide, JPG or PNG, with a credit line"],
      ["Links", "Up to three in the body, to pages you control"],
      ["Review", "One round of changes before publication"],
    ],
  },
  {
    product: "Display advertising",
    rows: [
      ["Artwork width", "1456 px (shown at 728 px on desktop, full width on phones)"],
      ["Height", "Your choice of ratio; landscape works best"],
      ["Format", "JPG, PNG or WebP, under 500 KB, no animation"],
      ["Destination", "One link, opened in a new tab"],
      ["Alt text", "A sentence describing the artwork, for screen readers"],
      ["Run", "Agreed start and end dates; the slot is shared"],
    ],
  },
];

const ENQUIRY_FIELDS: Field[] = [
  { name: "name", label: "Your name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "organisation", label: "Organisation", required: true },
  { name: "phone", label: "Phone (optional)", type: "tel" },
  {
    name: "product",
    label: "What are you interested in?",
    type: "select",
    required: true,
    options: ["Sponsored post", "Display advertising", "Both", "Not sure yet"],
  },
  { name: "timing", label: "When would you like it to run?", placeholder: "e.g. the week of 12 March" },
  {
    name: "message",
    label: "What would you like to promote?",
    type: "textarea",
    required: true,
    hint: "A few lines is plenty. We will reply with rates and availability.",
  },
];

const AdvertisePage = () => (
  <Page>
    <PageIntro kicker="Advertise" title="Reach the Babcock community.">
      <p>
        The Torch is Babcock University&apos;s student-run newspaper. Advertising is
        handled by the Business Board, apart from the newsroom.
      </p>
    </PageIntro>

    <section className="flex flex-col gap-8">
      <SectionHeading>What we offer</SectionHeading>
      <div className="grid gap-10 md:grid-cols-2 md:divide-x divide-rule">
        {PRODUCTS.map((product) => (
          <article
            key={product.id}
            id={product.id}
            className="flex flex-col gap-3 md:px-8 md:first:pl-0 scroll-mt-8"
          >
            <h3 className="font-serif text-3xl font-semibold">{product.name}</h3>
            {product.body.map((paragraph) => (
              <p key={paragraph} className="text-ink-soft leading-relaxed">
                {paragraph}
              </p>
            ))}
          </article>
        ))}
      </div>
    </section>

    <section
      aria-labelledby="firewall"
      className="border-l-4 border-gold bg-white px-7 py-8 flex flex-col gap-3"
    >
      <h2 id="firewall" className="text-xs font-bold uppercase tracking-[0.22em]">
        Our firewall
      </h2>
      <p className="font-serif text-2xl leading-snug max-w-3xl">
        Our news and opinion teams are not involved in producing paid content, and
        advertisers have no say over our coverage.
      </p>
      <p className="text-ink-soft leading-relaxed max-w-3xl">
        Buying a sponsored post or a banner buys that placement and nothing else. It
        does not buy, block or shape reporting about you, and the newsroom is under
        no obligation to cover your organisation. Every paid item on{" "}
        <a href={NEWSROOM_URL} className="text-ink underline decoration-gold underline-offset-4">
          babcocktorch.com
        </a>{" "}
        is labelled as paid.
      </p>
    </section>

    <section className="flex flex-col gap-8">
      <SectionHeading>Formatting specifications</SectionHeading>
      <div className="grid gap-10 md:grid-cols-2">
        {SPECS.map((spec) => (
          <div key={spec.product} className="flex flex-col gap-3">
            <h3 className="font-serif text-xl font-semibold">{spec.product}</h3>
            <dl className="divide-y divide-rule border-y border-rule">
              {spec.rows.map(([term, detail]) => (
                <div key={term} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3 text-sm">
                  <dt className="font-semibold">{term}</dt>
                  <dd className="text-ink-soft">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <p className="text-sm text-ink-soft max-w-3xl">
        We reserve the right to decline any advertisement or sponsored post, including
        anything misleading, unlawful or out of keeping with Babcock University&apos;s
        policies.
      </p>
    </section>

    <section id="enquire" className="grid gap-10 lg:grid-cols-[1fr_2fr] scroll-mt-8">
      <div className="flex flex-col gap-4">
        <SectionHeading>Rates and enquiries</SectionHeading>
        <p className="text-ink-soft leading-relaxed">
          Our rate card is available on request. Tell us who you are, what you would
          like to promote and when, and we will reply with rates and availability.
        </p>
      </div>
      <div className="lg:pt-9">
        <MailForm subject="Advertising enquiry" fields={ENQUIRY_FIELDS} submitLabel="Send enquiry" />
      </div>
    </section>
  </Page>
);

export default AdvertisePage;
