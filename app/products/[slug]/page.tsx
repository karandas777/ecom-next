import Image from "next/image";
import { FaBagShopping, FaBoxOpen, FaCreditCard, FaPalette, FaStar } from "react-icons/fa6";
import { PageShell, ProductCard } from "../../components/ui";
import { ButtonLink, Card } from "../../components/primitives";
import { products } from "../../lib/data";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug) ?? products[0];

  return (
    <PageShell>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Card interactive className="overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            width={1100}
            height={1200}
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-full min-h-[360px] w-full object-cover"
          />
        </Card>
        <div className="lg:py-6">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">{product.category}</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-stone-950 sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-3xl font-black text-stone-950">${product.price}</p>
          <p className="mt-5 text-lg leading-8 text-stone-600">{product.description}</p>
          <div className="mt-6 grid grid-cols-3 gap-3 text-sm">
            <Card className="p-4">
              <p className="inline-flex items-center gap-2 text-stone-500"><FaStar aria-hidden="true" />Rating</p>
              <p className="mt-1 font-black">{product.rating}/5</p>
            </Card>
            <Card className="p-4">
              <p className="inline-flex items-center gap-2 text-stone-500"><FaPalette aria-hidden="true" />Color</p>
              <p className="mt-1 font-black">{product.color}</p>
            </Card>
            <Card className="p-4">
              <p className="inline-flex items-center gap-2 text-stone-500"><FaBoxOpen aria-hidden="true" />Stock</p>
              <p className="mt-1 font-black">{product.stock}</p>
            </Card>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/cart" size="lg"><FaBagShopping aria-hidden="true" />Add to cart</ButtonLink>
            <ButtonLink href="/checkout" variant="secondary" size="lg"><FaCreditCard aria-hidden="true" />Buy now</ButtonLink>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-black tracking-tight text-stone-950">You may also like</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.filter((item) => item.slug !== product.slug).slice(0, 3).map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
