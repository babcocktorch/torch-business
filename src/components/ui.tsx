import Link from "next/link";
import type { ReactNode } from "react";

/** Small gold label above a page title. */
export const Kicker = ({ children }: { children: ReactNode }) => (
  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-deep">{children}</p>
);

/** Section heading: small caps label over a thin ink rule. */
export const SectionHeading = ({ children, id }: { children: ReactNode; id?: string }) => (
  <h2
    id={id}
    className="text-xs font-bold uppercase tracking-[0.22em] text-ink border-b border-ink pb-2"
  >
    {children}
  </h2>
);

/** The page's opening block. */
export const PageIntro = ({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: ReactNode;
  children?: ReactNode;
}) => (
  <header className="flex flex-col gap-5 pb-10 border-b border-rule">
    <Kicker>{kicker}</Kicker>
    <h1 className="font-serif font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight max-w-4xl">
      {title}
    </h1>
    {children && (
      <div className="text-lg text-ink-soft leading-relaxed max-w-2xl flex flex-col gap-4">
        {children}
      </div>
    )}
  </header>
);

const buttonClass = {
  solid: "bg-gold text-ink hover:bg-gold-deep hover:text-paper",
  outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
};

/** A link styled as a button. External and mailto hrefs render a plain <a>. */
export const ButtonLink = ({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof buttonClass;
}) => {
  const className = `inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide transition-colors ${buttonClass[variant]}`;
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
};

/** Page container. */
export const Page = ({ children }: { children: ReactNode }) => (
  <main id="main" className="mx-auto max-w-6xl px-6 pt-12 lg:pt-16 flex flex-col gap-16">
    {children}
  </main>
);
