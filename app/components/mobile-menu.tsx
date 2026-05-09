"use client";

import Link from "next/link";
import {
  FaBagShopping,
  FaBars,
  FaHouse,
  FaRightToBracket,
  FaTableColumns,
  FaTags,
  FaTruckFast,
  FaUser,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import { ButtonLink } from "./primitives";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "./sheet";
import { ThemeToggle } from "./theme-toggle";

const links: { label: string; href: string; Icon: IconType }[] = [
  { label: "Home", href: "/", Icon: FaHouse },
  { label: "Products", href: "/products", Icon: FaTags },
  { label: "Orders", href: "/orders", Icon: FaTruckFast },
  { label: "Profile", href: "/profile", Icon: FaUser },
];

export function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          className="btn-lift inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-950 shadow-sm dark:border-stone-700 dark:bg-stone-900 dark:text-stone-50 lg:hidden"
          aria-label="Open menu"
        >
          <FaBars aria-hidden="true" />
        </button>
      </SheetTrigger>

      <SheetContent className="lg:hidden">
        <div className="flex items-center justify-between gap-3 border-b border-stone-200 pb-4 pr-12 dark:border-stone-800">
          <div>
            <SheetTitle className="text-lg font-black text-stone-950 dark:text-stone-50">Mavora</SheetTitle>
            <SheetDescription className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 dark:text-teal-300">
              Commerce
            </SheetDescription>
          </div>
        </div>

        <nav className="mt-5 grid gap-2 text-sm font-bold text-stone-700 dark:text-stone-200">
          {links.map(({ label, href, Icon }) => (
            <SheetClose asChild key={href}>
              <Link
                href={href}
                className="inline-flex items-center gap-3 rounded-2xl border border-stone-200 bg-white/70 px-4 py-3 dark:border-stone-800 dark:bg-stone-900/70"
              >
                <Icon aria-hidden="true" className="text-teal-700 dark:text-teal-300" />
                {label}
              </Link>
            </SheetClose>
          ))}
        </nav>

        <div className="mt-auto grid gap-2 border-t border-stone-200 pt-4 dark:border-stone-800">
          <ThemeToggle />
          <SheetClose asChild>
            <ButtonLink href="/admin" variant="secondary" size="lg"><FaTableColumns aria-hidden="true" />Admin</ButtonLink>
          </SheetClose>
          <SheetClose asChild>
            <ButtonLink href="/login" variant="secondary" size="lg"><FaRightToBracket aria-hidden="true" />Login</ButtonLink>
          </SheetClose>
          <SheetClose asChild>
            <ButtonLink href="/cart" size="lg"><FaBagShopping aria-hidden="true" />Cart - 3</ButtonLink>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
