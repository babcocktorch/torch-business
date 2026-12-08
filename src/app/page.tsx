import MailForm, { type Field } from "@/components/mail-form";
import Motif from "@/components/motif";
import { ButtonLink, Kicker, Page, SectionHeading } from "@/components/ui";
import { NEWSROOM_URL } from "@/lib/site";

const LINES = [
  {
    name: "Sponsored posts",
    body: "Articles produced for an organisation and published on babcocktorch.com under a clear sponsor label, in their own template and outside the news pages.",
    href: "/advertise#sponsored-posts",
    cta: "How sponsored posts work",
  },
  {
    name: "Display advertising",
    body: "Banners in the marked advertising slot on the newsroom's article pages, for groups that want to be seen by the Babcock community without an article.",
    href: "/advertise#display-advertising",
    cta: "Display specifications",
  },
  {
    name: "Reader support",
    body: "Donations from readers, alumni and friends of the paper go straight to the cost of reporting. Every naira keeps The Torch free to read.",
    href: `${NEWSROOM_URL}/donate`,
    cta: "Donate to The Torch ↗",
  },
];

const CONTACT_FIELDS: Field[] = [
  { name: "name", label: "Your name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "organisation", label: "Organisation (if any)" },
  {
    name: "topic",
    label: "What is it about?",
    type: "select",
    required: true,
    options: ["Advertising", "Sponsored post", "Joining the board", "Something else"],
  },
  { name: "message", label: "Message", type: "textarea", required: true },
];

const Home = () => (
  <>
    <section className="relative overflow-hidden border-b border-rule">
      <Motif className="w-[360px] sm:w-[520px] -right-24 sm:-right-16 -top-10 rotate-[10deg] opacity-[0.10]" />
      <div className="relative mx-auto max-w-6xl px-6 py-16 lg:py-24 flex flex-col gap-6">
        <Kicker>The Business Board</Kicker>
        <h1 className="font-serif font-semibold text-4xl sm:text-5xl lg:text-7xl leading-[1.02] tracking-tight max-w-4xl">
          The team that keeps an independent student paper running.
        </h1>
        <p className="text-lg lg:text-xl text-ink-soft leading-relaxed max-w-2xl">
          The Babcock Torch is entirely student-run and financially independent.
          The Business Board is its commercial arm: we sell the advertising,
          produce sponsored content and raise the money that pays for the
          reporting, so the newsroom never has to ask anyone&apos;s permission to
          publish.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <ButtonLink href="/advertise">Advertise with us</ButtonLink>
          <ButtonLink href="/join" variant="outline">
            Join the board
          </ButtonLink>
        </div>
      </div>
    </section>

    <Page>
      <section className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-col gap-4">
          <SectionHeading>Separate by design</SectionHeading>
          <p className="font-serif text-2xl leading-snug">
            Advertisers buy space, not coverage.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-ink-soft leading-relaxed lg:pt-9">
          <p>
            The Business Board and the newsroom are separate arms of The Torch,
            with separate staff and, deliberately, separate websites. Reporters
            and editors take no part in selling or producing paid content, and
            nobody who pays us has any say over what the newsroom covers or how.
          </p>
          <p>
            Paid content is always labelled as paid, and it never appears in the
            news pages, section pages or Most Read on{" "}
            <a href={NEWSROOM_URL} className="text-ink underline decoration-gold underline-offset-4 hover:text-gold-deep">
              babcocktorch.com
            </a>
            .
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <SectionHeading>What we do</SectionHeading>
        <div className="grid gap-px bg-rule border border-rule md:grid-cols-3">
          {LINES.map((line) => (
            <article key={line.name} className="bg-paper p-7 flex flex-col gap-3">
              <h3 className="font-serif text-2xl font-semibold">{line.name}</h3>
              <p className="text-ink-soft leading-relaxed flex-1">{line.body}</p>
              <a
                href={line.href}
                className="text-sm font-semibold text-gold-deep hover:text-ink transition-colors"
              >
                {line.cta}
                {line.href.startsWith("/") && " →"}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink text-paper px-8 py-12 lg:px-14 lg:py-16 grid gap-6 lg:grid-cols-[2fr_1fr] lg:items-end">
        <Motif className="w-[300px] -right-10 -bottom-24 -rotate-12 opacity-[0.12]" />
        <div className="relative flex flex-col gap-4">
          <p className="text-gold text-xs font-semibold tracking-[0.28em]">WE&apos;RE RECRUITING</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-semibold leading-tight">
            Learn the business of media by running one.
          </h2>
          <p className="text-paper/75 leading-relaxed max-w-xl">
            Sales, partnerships, brand content, design and finance. No
            experience needed: any Babcock student, any department.
          </p>
        </div>
        <div className="relative">
          <ButtonLink href="/join">See open roles</ButtonLink>
        </div>
      </section>

      <section id="contact" className="grid gap-10 lg:grid-cols-[1fr_2fr] scroll-mt-8">
        <div className="flex flex-col gap-4">
          <SectionHeading>Get in touch</SectionHeading>
          <p className="text-ink-soft leading-relaxed">
            Advertising, a sponsored post, joining the board or anything else:
            tell us a little and we will reply by email.
          </p>
        </div>
        <div className="lg:pt-9">
          <MailForm
            subject="Business Board enquiry"
            fields={CONTACT_FIELDS}
            submitLabel="Send message"
          />
        </div>
      </section>
    </Page>
  </>
);

export default Home;
