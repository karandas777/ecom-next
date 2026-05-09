import Link from "next/link";
import Image from "next/image";
import {
  FaBagShopping,
  FaBoxOpen,
  FaChartLine,
  FaChevronRight,
  FaHouse,
  FaRightToBracket,
  FaTableColumns,
  FaTags,
  FaTruckFast,
  FaUser,
  FaUsers,
  FaWandSparkles,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import { products } from "../lib/data";
import { MobileMenu } from "./mobile-menu";
import { Badge, ButtonLink, Card } from "./primitives";
import { ThemeToggle } from "./theme-toggle";

export function StoreHeader() {
  const links: { label: string; href: string; Icon: IconType }[] = [
    { label: "Home", href: "/", Icon: FaHouse },
    { label: "Products", href: "/products", Icon: FaTags },
    { label: "Orders", href: "/orders", Icon: FaTruckFast },
    { label: "Profile", href: "/profile", Icon: FaUser },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-[#f7f5ef]/90 shadow-sm shadow-stone-950/5 backdrop-blur-xl dark:border-stone-800 dark:bg-stone-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <Link href="/" className="group inline-flex min-w-0 items-center gap-3 text-lg font-black tracking-tight text-stone-950 sm:text-xl dark:text-stone-50">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-stone-950 text-sm text-white shadow-lg shadow-stone-950/20 transition group-hover:rotate-3 sm:h-10 sm:w-10 dark:bg-white dark:text-stone-950">
              M
            </span>
            <span className="min-w-0">
              Mavora
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-teal-700 sm:text-[11px] sm:tracking-[0.24em] dark:text-teal-300">Commerce</span>
            </span>
          </Link>
        </div>
        <nav className="hidden gap-1 overflow-x-auto rounded-full border border-stone-200 bg-white/70 p-1 text-sm font-bold text-stone-600 shadow-sm lg:flex lg:w-auto dark:border-stone-800 dark:bg-stone-900/70 dark:text-stone-300">
          {links.map(({ label, href, Icon }) => (
            <Link key={href} href={href} className="inline-flex min-w-max flex-1 justify-center whitespace-nowrap rounded-full px-3 py-2 transition hover:bg-stone-950 hover:text-white sm:flex-none dark:hover:bg-white dark:hover:text-stone-950">
              <span className="inline-flex items-center gap-2">
                <Icon aria-hidden="true" />
                {label}
              </span>
            </Link>
          ))}
        </nav>
        <div className="hidden w-auto flex-wrap items-center gap-2 lg:flex">
          <ThemeToggle />
          <ButtonLink href="/admin" variant="secondary" size="sm"><FaTableColumns aria-hidden="true" />Admin</ButtonLink>
          <ButtonLink href="/login" variant="secondary" size="sm"><FaRightToBracket aria-hidden="true" />Login</ButtonLink>
          <ButtonLink href="/cart" size="md"><FaBagShopping aria-hidden="true" />Cart - 3</ButtonLink>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}

export function StoreFooter() {
  return (
    <footer className="border-t border-stone-800 bg-stone-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-sm sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="inline-flex items-center gap-2 text-lg font-black"><FaWandSparkles aria-hidden="true" className="text-teal-300" />Mavora</p>
          <p className="mt-3 text-stone-300">Modern essentials for considered homes, travel, and everyday wardrobes.</p>
        </div>
        {["Shop", "Account", "Admin"].map((title) => (
          <div key={title}>
            <p className="font-semibold">{title}</p>
            <div className="mt-3 grid gap-2 text-stone-300">
              <Link href="/products" className="inline-flex items-center gap-2"><FaTags aria-hidden="true" />Catalog</Link>
              <Link href="/orders" className="inline-flex items-center gap-2"><FaTruckFast aria-hidden="true" />Orders</Link>
              <Link href="/admin" className="inline-flex items-center gap-2"><FaTableColumns aria-hidden="true" />Dashboard</Link>
            </div>
          </div>
        ))}
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <StoreHeader />
      <main className="flex-1">{children}</main>
      <StoreFooter />
    </>
  );
}

export function SectionHeader({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <div className="max-w-3xl">
      <Badge className="tracking-[0.2em]">
        <FaWandSparkles aria-hidden="true" />
        {eyebrow}
      </Badge>
      <h1 className="mt-3 text-4xl font-black tracking-tight text-stone-950 sm:text-5xl">{title}</h1>
      <p className="mt-4 text-base leading-7 text-stone-600 sm:text-lg">{copy}</p>
    </div>
  );
}

export function ProductCard({ product = products[0] }: { product?: (typeof products)[number] }) {
  return (
    <Link href={`/products/${product.slug}`} className="premium-card group block overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-900">
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
        <Image
          src={product.image}
          alt={product.name}
          width={900}
          height={675}
          sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <Badge tone="stone" className="absolute left-3 top-3 shadow-sm backdrop-blur">{product.rating}/5</Badge>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">{product.category}</p>
            <h3 className="mt-2 text-lg font-bold text-stone-950">{product.name}</h3>
          </div>
          <p className="font-black text-stone-950">${product.price}</p>
        </div>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-stone-600">{product.description}</p>
        <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4 text-xs font-bold uppercase tracking-[0.14em] text-stone-500 dark:border-stone-800">
          <span className="inline-flex items-center gap-2"><FaBoxOpen aria-hidden="true" />{product.stock} in stock</span>
          <span className="inline-flex items-center gap-2 text-teal-800 dark:text-teal-300">View<FaChevronRight aria-hidden="true" /></span>
        </div>
      </div>
    </Link>
  );
}

export function AdminShell({ title, children }: { title: string; children: React.ReactNode }) {
  const links: { label: string; href: string; Icon: IconType }[] = [
    { label: "Dashboard", href: "/admin", Icon: FaChartLine },
    { label: "Products", href: "/admin/products", Icon: FaTags },
    { label: "Orders", href: "/admin/orders", Icon: FaTruckFast },
    { label: "Users", href: "/admin/users", Icon: FaUsers },
  ];

  return (
    <PageShell>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[240px_1fr] lg:px-8">
        <Card className="p-3 lg:sticky lg:top-28 lg:h-fit">
          <p className="px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-stone-500">Admin</p>
          <nav className="grid gap-1">
            {links.map(({ label, href, Icon }) => (
              <Link key={href} href={href} className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-stone-700 hover:bg-emerald-50 hover:text-emerald-800">
                <Icon aria-hidden="true" />
                {label}
              </Link>
            ))}
          </nav>
        </Card>
        <div>
          <h1 className="text-3xl font-black tracking-tight text-stone-950">{title}</h1>
          <div className="mt-6">{children}</div>
        </div>
      </section>
    </PageShell>
  );
}
