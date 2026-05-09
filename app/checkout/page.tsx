import { FaCreditCard, FaLock, FaTruckFast } from "react-icons/fa6";
import { PageShell, SectionHeader } from "../components/ui";
import { Button, Card, Input, Select } from "../components/primitives";

export default function CheckoutPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Secure" title="Checkout" copy="A two-column checkout layout that becomes a comfortable single-column form on smaller screens." />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
          <Card className="grid gap-5 p-5 sm:grid-cols-2">
            {["Email", "First name", "Last name", "Address", "City", "Postal code"].map((label) => (
              <label key={label} className={label === "Address" ? "sm:col-span-2" : ""}>
                <span className="text-sm font-semibold text-stone-700">{label}</span>
                <Input className="mt-2" placeholder={label} />
              </label>
            ))}
            <label>
              <span className="text-sm font-semibold text-stone-700">Delivery</span>
              <div className="relative mt-2">
                <FaTruckFast aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
                <Select className="pl-10"><option>Standard shipping</option><option>Express shipping</option></Select>
              </div>
            </label>
            <label>
              <span className="text-sm font-semibold text-stone-700">Payment</span>
              <div className="relative mt-2">
                <FaCreditCard aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
                <Input className="pl-10" placeholder="Card number" />
              </div>
            </label>
            <Button type="button" size="lg" className="sm:col-span-2"><FaLock aria-hidden="true" />Place order</Button>
          </Card>
          <aside className="h-fit rounded-2xl border border-stone-800 bg-stone-950 p-5 text-white shadow-xl shadow-stone-950/20">
            <h2 className="text-xl font-black">Checkout total</h2>
            <div className="mt-5 grid gap-3 text-sm text-stone-300">
              <div className="flex justify-between"><span>Items</span><span>$396</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>$0</span></div>
              <div className="flex justify-between"><span>Tax</span><span>$28</span></div>
            </div>
            <div className="mt-5 flex justify-between border-t border-white/15 pt-5 text-2xl font-black">
              <span>Total</span><span>$424</span>
            </div>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
