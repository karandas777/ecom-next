import Link from "next/link";
import Image from "next/image";
import { FaArrowRight, FaShieldHalved, FaStar, FaTableColumns, FaTruckFast } from "react-icons/fa6";
import { PageShell, ProductCard } from "./components/ui";
import { Badge, ButtonLink, Card } from "./components/primitives";
import { products } from "./lib/data";

export default function Home() {
  return (
    <PageShell>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:px-8">
        <div className="py-6 sm:py-10">
          <Badge className="tracking-[0.2em]">
            <FaStar aria-hidden="true" />
            Spring edit
          </Badge>
          <h1 className="mt-5 max-w-3xl text-5xl font-black leading-[0.95] tracking-tight text-stone-950 sm:text-6xl lg:text-7xl">
            Everyday goods with a boutique edge
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
            Shop considered pieces across wardrobe, home, travel, and work in a storefront that feels refined, fast, and easy to browse.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/products" size="lg"><FaArrowRight aria-hidden="true" />Shop products</ButtonLink>
            <ButtonLink href="/admin" variant="secondary" size="lg"><FaTableColumns aria-hidden="true" />View admin</ButtonLink>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {[
              ["4.8", "avg rating"],
              ["6", "curated lines"],
              ["2k+", "happy buyers"],
            ].map(([value, label]) => (
              <Card key={label} className="p-4">
                <p className="text-2xl font-black text-stone-950">{value}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-stone-500">{label}</p>
              </Card>
            ))}
          </div>
        </div>
        <Card className="relative grid grid-cols-2 gap-3 rounded-[2rem] p-3 sm:gap-4 sm:p-4">
          {products.slice(0, 4).map((product, index) => (
            <div key={product.slug} className={index === 0 ? "col-span-2" : ""}>
              <Card interactive className="overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={900}
                  height={675}
                  priority={index === 0}
                  sizes={index === 0 ? "(min-width: 1024px) 45vw, 100vw" : "(min-width: 1024px) 22vw, 50vw"}
                  className={index === 0 ? "h-72 w-full object-cover sm:h-80" : "h-40 w-full object-cover sm:h-48"}
                />
                {index === 0 ? (
                  <div className="flex items-center justify-between gap-3 p-4">
                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-700">{product.category}</p>
                      <p className="mt-1 text-lg font-black text-stone-950">{product.name}</p>
                    </div>
                    <p className="rounded-full bg-stone-950 px-3 py-1 text-sm font-black text-white dark:bg-white dark:text-stone-950">${product.price}</p>
                  </div>
                ) : null}
              </Card>
            </div>
          ))}
        </Card>
      </section>

      <section className="border-y border-stone-200 bg-white/80 backdrop-blur dark:border-stone-800 dark:bg-stone-900/80">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-5 text-sm font-bold text-stone-700 sm:grid-cols-3 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2"><FaTruckFast className="text-teal-700" aria-hidden="true" />Free shipping over $120</p>
          <p className="inline-flex items-center gap-2"><FaArrowRight className="text-rose-700" aria-hidden="true" />30 day returns</p>
          <p className="inline-flex items-center gap-2"><FaShieldHalved className="text-indigo-700" aria-hidden="true" />Secure checkout flow</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Featured</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-stone-950">Popular picks</h2>
          </div>
          <Link href="/products" className="font-bold text-teal-800 hover:text-teal-950">
            <span className="inline-flex items-center gap-2"><FaArrowRight aria-hidden="true" />Browse all</span>
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
