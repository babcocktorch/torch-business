import Link from "next/link";
import { NAV, NEWSROOM_URL } from "@/lib/site";
import NavLinks from "./nav-links";

/**
 * "The Babcock Torch / BUSINESS BOARD". An ink band rather than the
 * newsroom's white masthead, so the two sites read as relatives, not twins.
 */
const Header = () => (
  <header className="bg-ink text-paper border-b-4 border-gold">
    <div className="mx-auto max-w-6xl px-6">
      <div className="flex items-center justify-between gap-6 py-5">
        <Link
          href="/"
          className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3 leading-none"
          aria-label="The Babcock Torch Business Board, home"
        >
          <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight">
            The Babcock Torch
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-gold text-3xl font-light">
            /
          </span>
          <span className="text-gold text-xs sm:text-sm font-semibold tracking-[0.28em]">
            BUSINESS BOARD
          </span>
        </Link>
        <a
          href={NEWSROOM_URL}
          className="hidden md:inline text-xs uppercase tracking-[0.18em] text-paper/70 hover:text-gold transition-colors"
        >
          Read The Torch ↗
        </a>
      </div>
      <NavLinks items={NAV} />
    </div>
  </header>
);

export default Header;
