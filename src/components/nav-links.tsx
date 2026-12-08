"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { readonly href: string; readonly label: string };

/** Primary navigation; scrolls sideways on narrow screens instead of wrapping. */
const NavLinks = ({ items }: { items: readonly Item[] }) => {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="-mx-6 px-6 overflow-x-auto">
      <ul className="flex gap-5 sm:gap-7 whitespace-nowrap text-sm font-medium">
        {items.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-block py-3 border-b-2 transition-colors ${
                  active
                    ? "border-gold text-paper"
                    : "border-transparent text-paper/70 hover:text-paper"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default NavLinks;
