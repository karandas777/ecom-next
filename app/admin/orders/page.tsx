import { FaCircleCheck, FaMagnifyingGlass, FaRotate } from "react-icons/fa6";
import { AdminShell } from "../../components/ui";
import { Badge, Button, Card, Input, Select } from "../../components/primitives";
import { orders } from "../../lib/data";

export default function OrderManagementPage() {
  return (
    <AdminShell title="Order Management">
      <Card className="overflow-hidden">
        <div className="grid gap-3 border-b border-stone-200 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
          <label className="relative">
            <FaMagnifyingGlass aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
            <Input className="pl-10" placeholder="Search by order or customer" />
          </label>
          <Select>
            <option>All statuses</option>
            <option>Processing</option>
            <option>Shipped</option>
          </Select>
        </div>
        {orders.map((order) => (
          <div key={order.id} className="grid gap-3 border-b border-stone-100 p-4 text-sm last:border-b-0 lg:grid-cols-6 lg:items-center dark:border-stone-800">
            <span className="font-black text-stone-950">{order.id}</span>
            <span>{order.customer}</span>
            <span className="text-stone-600">{order.date}</span>
            <span><Badge tone="emerald"><FaCircleCheck aria-hidden="true" />{order.status}</Badge></span>
            <span className="font-black">${order.total}</span>
            <Button type="button" variant="secondary" size="sm"><FaRotate aria-hidden="true" />Update</Button>
          </div>
        ))}
      </Card>
    </AdminShell>
  );
}
