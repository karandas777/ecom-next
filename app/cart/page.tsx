import Image from "next/image";
import { FaCreditCard } from "react-icons/fa6";
import { PageShell, SectionHeader } from "../components/ui";
import { ButtonLink, Card } from "../components/primitives";
import { products } from "../lib/data";

export default function CartPage() {
  const cart = products.slice(0, 3);
  const subtotal = cart.reduce((sum, product) => sum + product.price, 0);

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Bag" title="Cart" copy="Review selected items, quantities, delivery options, and totals before moving to checkout." />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="grid gap-4">
            {cart.map((product, index) => (
              <Card key={product.slug} interactive className="grid gap-4 p-4 sm:grid-cols-[120px_1fr_auto] sm:items-center">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={240}
                  height={224}
                  sizes="(min-width: 640px) 120px, 100vw"
                  className="h-32 w-full rounded-md object-cover sm:h-28"
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">{product.category}</p>
                  <h2 className="mt-2 text-lg font-black text-stone-950">{product.name}</h2>
                  <p className="mt-1 text-sm text-stone-600">Qty {index + 1} - {product.color}</p>
                </div>
                <p className="text-xl font-black text-stone-950">${product.price}</p>
              </Card>
            ))}
          </div>
          <Card className="h-fit p-5">
            <h2 className="text-xl font-black text-stone-950">Order summary</h2>
            <div className="mt-5 grid gap-3 text-sm text-stone-600">
              <div className="flex justify-between"><span>Subtotal</span><span>${subtotal}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>Free</span></div>
              <div className="flex justify-between"><span>Tax estimate</span><span>$28</span></div>
            </div>
            <div className="mt-5 flex justify-between border-t border-stone-200 pt-5 text-lg font-black">
              <span>Total</span><span>${subtotal + 28}</span>
            </div>
            <ButtonLink href="/checkout" className="mt-6 w-full" size="lg"><FaCreditCard aria-hidden="true" />Checkout</ButtonLink>
          </Card>
        </div>
      </section>
    </PageShell>
  );
}
