import type { Metadata } from "next";
import { ButtonLink, Page, PageIntro } from "@/components/ui";
import { NEWSROOM_URL, sponsoredUrl } from "@/lib/site";
import { WORK } from "@/lib/work";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Sponsored articles produced with and for our partners, published on The Babcock Torch.",
};

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

const OurWorkPage = () => {
  const work = [...WORK].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <Page>
      <PageIntro kicker="Our Work" title="Sponsored work, published on The Torch.">
        <p>
          Articles produced with and for our partners. Each one lives on the
          newsroom&apos;s site, labelled as paid, and opens there.
        </p>
      </PageIntro>

      {work.length === 0 ? (
        <section className="border border-dashed border-rule bg-white px-8 py-14 flex flex-col items-start gap-4 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
            Coming soon
          </p>
          <h2 className="font-serif text-3xl font-semibold leading-tight">
            Our first sponsored pieces are on the way.
          </h2>
          <p className="text-ink-soft leading-relaxed">
            Published work will be collected here as it goes live. If you would like
            your organisation to be among the first, we would like to hear from you.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href="/advertise#enquire">Start an enquiry</ButtonLink>
            <ButtonLink href={`${NEWSROOM_URL}/sponsored`} variant="outline">
              Sponsored content on The Torch ↗
            </ButtonLink>
          </div>
        </section>
      ) : (
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {work.map((item) => (
            <li key={item.slug} className="flex flex-col gap-3">
              {item.image && (
                <div className="aspect-[3/2] bg-rule overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt="" className="w-full h-full object-cover" loading="lazy" />
                </div>
              )}
              <div className="flex flex-col gap-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em]">Sponsored</p>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-deep">
                  {item.producedBy === "board" ? "The Torch Business Board" : item.client}
                </p>
              </div>
              <h2 className="font-serif text-xl font-semibold leading-snug">{item.title}</h2>
              {item.summary && <p className="text-sm text-ink-soft leading-relaxed">{item.summary}</p>}
              <p className="text-xs text-ink-soft">
                {item.producedBy === "board" ? `For ${item.client} · ` : ""}
                <time dateTime={item.date}>{formatDate(item.date)}</time>
              </p>
              <a
                href={sponsoredUrl(item.slug)}
                className="self-start text-sm font-semibold border-b-2 border-gold pb-0.5 hover:text-gold-deep transition-colors"
              >
                Read now ↗
              </a>
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
};

export default OurWorkPage;
