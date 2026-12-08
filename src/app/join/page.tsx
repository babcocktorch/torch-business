import type { Metadata } from "next";
import MailForm, { type Field } from "@/components/mail-form";
import { Page, PageIntro, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Join the Board",
  description:
    "Join the Business Board of The Babcock Torch: sales, partnerships, brand content, design and finance.",
};

const ROLES = [
  {
    name: "Sales and partnerships",
    body: "Find advertisers, pitch to them, and look after the relationship from first email to published campaign.",
  },
  {
    name: "Brand content",
    body: "Write and edit the sponsored posts we produce for clients. Kept entirely apart from the newsroom's reporting.",
  },
  {
    name: "Design",
    body: "Make display ads, pitch decks and social graphics, and keep the board's own materials looking sharp.",
  },
  {
    name: "Finance and operations",
    body: "Invoices, budgets and records: the unglamorous work that lets an independent paper pay its way.",
  },
];

const WHAT_YOU_GET = [
  "Real clients, real deadlines and work you can point to in an interview",
  "Training from older members, with no experience expected on day one",
  "A seat in the team that funds an independent student newspaper",
];

const APPLY_FIELDS: Field[] = [
  { name: "name", label: "Full name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "department", label: "Department and level", required: true, placeholder: "e.g. Accounting, 200L" },
  { name: "phone", label: "Phone (optional)", type: "tel" },
  {
    name: "role",
    label: "Which role interests you most?",
    type: "select",
    required: true,
    options: [...ROLES.map((role) => role.name), "Not sure yet"],
  },
  {
    name: "why",
    label: "Why do you want to join?",
    type: "textarea",
    required: true,
    hint: "A short paragraph is fine. Mention anything you have done before, but none of it is required.",
  },
];

const JoinPage = () => (
  <Page>
    <PageIntro kicker="Join the Board" title="Learn the business of media by running one.">
      <p>
        The Business Board is the team that keeps The Torch financially independent.
        We are recruiting students from every department and every level. If you can
        be reliable and curious, we can teach you the rest.
      </p>
    </PageIntro>

    <section className="flex flex-col gap-8">
      <SectionHeading>Where you could fit</SectionHeading>
      <div className="grid gap-px bg-rule border border-rule sm:grid-cols-2">
        {ROLES.map((role) => (
          <article key={role.name} className="bg-paper p-7 flex flex-col gap-2">
            <h3 className="font-serif text-2xl font-semibold">{role.name}</h3>
            <p className="text-ink-soft leading-relaxed">{role.body}</p>
          </article>
        ))}
      </div>
    </section>

    <section className="grid gap-10 lg:grid-cols-[1fr_2fr] items-start">
      <SectionHeading>What you get</SectionHeading>
      <ul className="flex flex-col gap-4 lg:pt-9">
        {WHAT_YOU_GET.map((item) => (
          <li key={item} className="flex gap-4 font-serif text-xl leading-snug">
            <span aria-hidden="true" className="text-gold pt-0.5">
              ◆
            </span>
            {item}
          </li>
        ))}
      </ul>
    </section>

    <section id="apply" className="grid gap-10 lg:grid-cols-[1fr_2fr] scroll-mt-8">
      <div className="flex flex-col gap-4">
        <SectionHeading>Apply</SectionHeading>
        <p className="text-ink-soft leading-relaxed">
          Applications are open all year. We read every one and will reply by email
          with next steps.
        </p>
        <p className="text-sm text-ink-soft leading-relaxed">
          Want to report or write for the news pages instead? That is the newsroom, a
          separate team: apply through babcocktorch.com.
        </p>
      </div>
      <div className="lg:pt-9">
        <MailForm subject="Business Board application" fields={APPLY_FIELDS} submitLabel="Send application" />
      </div>
    </section>
  </Page>
);

export default JoinPage;
