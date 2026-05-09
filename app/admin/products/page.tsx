import Image from "next/image";
import { FaMagnifyingGlass, FaPen, FaPlus } from "react-icons/fa6";
import { AdminShell } from "../../components/ui";
import { Button, Card, Input } from "../../components/primitives";
import { products } from "../../lib/data";

export default function ProductManagementPage() {
  return (
    <AdminShell title="Product Management">
      <Card className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative">
            <FaMagnifyingGlass aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
            <Input className="pl-10" placeholder="Search products" />
          </label>
          <Button type="button" size="sm"><FaPlus aria-hidden="true" />Add product</Button>
        </div>
        <div className="mt-5 grid gap-3">
          {products.map((product) => (
            <Card key={product.slug} className="grid gap-3 rounded-xl border-stone-100 bg-white/60 p-3 text-sm md:grid-cols-[72px_1fr_120px_100px_100px] md:items-center dark:bg-stone-900/60">
              <Image
                src={product.image}
                alt={product.name}
                width={144}
                height={128}
                sizes="72px"
                className="h-20 w-full rounded-md object-cover md:h-16"
              />
              <div><p className="font-black text-stone-950">{product.name}</p><p className="text-stone-600">{product.category}</p></div>
              <span className="font-bold">${product.price}</span>
              <span>{product.stock} units</span>
              <Button type="button" variant="secondary" size="sm"><FaPen aria-hidden="true" />Edit</Button>
            </Card>
          ))}
        </div>
      </Card>
    </AdminShell>
  );
}
