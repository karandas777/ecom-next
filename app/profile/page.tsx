import { FaCreditCard, FaLocationDot, FaPen, FaUserGear } from "react-icons/fa6";
import { PageShell, SectionHeader } from "../components/ui";
import { Button, Card } from "../components/primitives";

export default function ProfilePage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Account" title="Profile" copy="Customer profile controls for contact information, saved addresses, preferences, and recent account activity." />
        <div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr]">
          <Card className="p-5">
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-teal-700 text-2xl font-black text-white">MC</div>
              <div><h2 className="font-black">Maya Chen</h2><p className="text-sm text-stone-600">maya@example.com</p></div>
            </div>
            <div className="mt-6 grid gap-2 text-sm font-semibold text-stone-700">
              <Button type="button" variant="ghost" size="sm" className="justify-start rounded-xl bg-emerald-50 text-emerald-800"><FaUserGear aria-hidden="true" />Profile details</Button>
              <Button type="button" variant="ghost" size="sm" className="justify-start rounded-xl"><FaLocationDot aria-hidden="true" />Addresses</Button>
              <Button type="button" variant="ghost" size="sm" className="justify-start rounded-xl"><FaCreditCard aria-hidden="true" />Payment methods</Button>
            </div>
          </Card>
          <div className="grid gap-5 sm:grid-cols-2">
            {["Contact", "Shipping address", "Preferences", "Security"].map((title) => (
              <Card key={title} interactive className="p-5">
                <h3 className="text-lg font-black text-stone-950">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-stone-600">Manage {title.toLowerCase()} settings, defaults, and saved information for faster shopping.</p>
                <Button type="button" variant="secondary" size="sm" className="mt-5"><FaPen aria-hidden="true" />Edit</Button>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
