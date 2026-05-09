import { FaCircleCheck } from "react-icons/fa6";
import { PageShell, SectionHeader } from "../components/ui";
import { Badge, Card } from "../components/primitives";
import { orders } from "../lib/data";

export default function OrdersPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Account" title="Orders" copy="Track order history, shipment status, dates, and totals in a layout that remains scannable on mobile." />
        <Card className="mt-8 overflow-hidden">
          <div className="hidden grid-cols-5 gap-4 border-b border-stone-200 bg-stone-50 p-4 text-sm font-bold text-stone-600 md:grid">
            <span>Order</span><span>Customer</span><span>Date</span><span>Status</span><span className="text-right">Total</span>
          </div>
          {orders.map((order) => (
            <div key={order.id} className="grid gap-3 border-b border-stone-100 p-4 text-sm last:border-b-0 md:grid-cols-5 md:items-center dark:border-stone-800">
              <span className="font-black text-stone-950">{order.id}</span>
              <span>{order.customer}</span>
              <span className="text-stone-600">{order.date}</span>
              <span><Badge tone="emerald"><FaCircleCheck aria-hidden="true" />{order.status}</Badge></span>
              <span className="font-black md:text-right">${order.total}</span>
            </div>
          ))}
        </Card>
      </section>
    </PageShell>
  );
}
