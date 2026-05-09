import { FaChartLine, FaDownload, FaDollarSign, FaTags, FaTruckFast, FaUsers } from "react-icons/fa6";
import type { IconType } from "react-icons";
import { AdminShell } from "../components/ui";
import { Button, Card } from "../components/primitives";
import { orders, products, users } from "../lib/data";

export default function AdminDashboardPage() {
  const stats: { label: string; value: string; detail: string; Icon: IconType }[] = [
    { label: "Revenue", value: "$24.8k", detail: "+12.4%", Icon: FaDollarSign },
    { label: "Orders", value: String(orders.length * 38), detail: "+8.2%", Icon: FaTruckFast },
    { label: "Products", value: String(products.length), detail: "6 low stock", Icon: FaTags },
    { label: "Customers", value: String(users.length * 482), detail: "+16.1%", Icon: FaUsers },
  ];

  return (
    <AdminShell title="Dashboard">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, detail, Icon }) => (
          <Card key={label} interactive className="p-5">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-stone-500"><Icon aria-hidden="true" />{label}</p>
            <p className="mt-3 text-3xl font-black text-stone-950">{value}</p>
            <p className="mt-2 text-sm font-bold text-teal-800">{detail}</p>
          </Card>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card className="p-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-black">Recent orders</h2>
            <Button type="button" variant="secondary" size="sm"><FaDownload aria-hidden="true" />Export</Button>
          </div>
          <div className="mt-4 grid gap-3">
            {orders.map((order) => (
              <Card key={order.id} className="grid gap-2 rounded-xl border-stone-100 bg-white/60 p-3 text-sm md:grid-cols-4 md:items-center dark:bg-stone-900/60">
                <span className="font-black">{order.id}</span>
                <span>{order.customer}</span>
                <span className="text-stone-600">{order.status}</span>
                <span className="font-black md:text-right">${order.total}</span>
              </Card>
            ))}
          </div>
        </Card>
        <div className="rounded-2xl border border-stone-800 bg-stone-950 p-5 text-white shadow-xl shadow-stone-950/20">
          <h2 className="inline-flex items-center gap-2 text-xl font-black"><FaChartLine aria-hidden="true" />Inventory health</h2>
          <div className="mt-5 grid gap-4">
            {products.slice(0, 4).map((product) => (
              <div key={product.slug}>
                <div className="flex justify-between text-sm">
                  <span>{product.name}</span>
                  <span>{product.stock} units</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-white/15">
                  <div className="h-2 rounded-full bg-teal-400" style={{ width: `${Math.min(product.stock, 80)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
