import Link from "next/link";
import { CONTACT_EMAIL, NAV, NEWSROOM_URL, mailto } from "@/lib/site";
import Motif from "./motif";

const Footer = () => (
  <footer className="relative overflow-hidden bg-ink text-paper/80 mt-24">
    <Motif className="w-[420px] -left-24 -bottom-40 -rotate-12 opacity-[0.07]" />
    <div className="relative mx-auto max-w-6xl px-6 py-14 grid gap-10 md:grid-cols-3">
      <div className="flex flex-col gap-3">
        <p className="font-serif text-xl text-paper font-semibold">The Babcock Torch</p>
        <p className="text-gold text-xs font-semibold tracking-[0.28em]">BUSINESS BOARD</p>
        <p className="text-sm leading-relaxed max-w-xs">
          The commercial arm of The Babcock Torch. It is run separately from the
          newsroom and has no say over its coverage.
        </p>
      </div>

      <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
        <p className="text-xs uppercase tracking-[0.2em] text-paper/50 mb-1">Pages</p>
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className="hover:text-gold transition-colors">
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex flex-col gap-2 text-sm">
        <p className="text-xs uppercase tracking-[0.2em] text-paper/50 mb-1">Contact</p>
        <a href={mailto("Business Board enquiry")} className="hover:text-gold transition-colors break-all">
          {CONTACT_EMAIL}
        </a>
        <a href={NEWSROOM_URL} className="hover:text-gold transition-colors">
          The newsroom: babcocktorch.com ↗
        </a>
      </div>
    </div>
    <div className="relative border-t border-paper/10">
      <p className="mx-auto max-w-6xl px-6 py-5 text-xs text-paper/50">
        © {new Date().getFullYear()} The Babcock Torch Business Board. Student-run and
        financially independent.
      </p>
    </div>
  </footer>
);

export default Footer;
