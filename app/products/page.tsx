import { FaFilter, FaSliders } from "react-icons/fa6";
import { PageShell, ProductCard, SectionHeader } from "../components/ui";
import { Button, Card, Select } from "../components/primitives";
import { products } from "../lib/data";

export default function ProductsPage() {
  const categories = ["All", "Outerwear", "Travel", "Home", "Footwear", "Accessories"];

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Catalog" title="Products" copy="Browse a responsive product grid with filters, sorting controls, and card layouts that adapt cleanly from phones to desktops." />
        <Card className="mt-8 grid gap-4 p-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((category) => (
              <Button key={category} type="button" variant="outline" size="sm">
                <FaFilter aria-hidden="true" />{category}
              </Button>
            ))}
          </div>
          <label className="relative">
            <FaSliders aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
            <Select className="pl-10">
              <option>Sort by featured</option>
              <option>Price: low to high</option>
              <option>Top rated</option>
            </Select>
          </label>
        </Card>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
