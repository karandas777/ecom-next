import Link from "next/link";
import { FaIdCard, FaRightToBracket, FaUserPlus } from "react-icons/fa6";
import { PageShell } from "../components/ui";
import { Button, Card, Input } from "../components/primitives";

export default function LoginPage() {
  return (
    <PageShell>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">Welcome back</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-stone-950 sm:text-5xl">Login or create your account</h1>
          <p className="mt-4 text-lg leading-8 text-stone-600">Use the same responsive auth screen for returning customers and new shoppers.</p>
        </div>
        <Card className="grid gap-5 p-5">
          <div className="grid grid-cols-2 rounded-full bg-stone-100 p-1 text-sm font-bold">
            <Button type="button" variant="secondary" size="sm" className="shadow-sm"><FaRightToBracket aria-hidden="true" />Login</Button>
            <Button type="button" variant="ghost" size="sm"><FaUserPlus aria-hidden="true" />Register</Button>
          </div>
          <label><span className="text-sm font-semibold">Email</span><Input className="mt-2" placeholder="you@example.com" /></label>
          <label><span className="text-sm font-semibold">Password</span><Input type="password" className="mt-2" placeholder="Password" /></label>
          <Button type="button" size="lg"><FaRightToBracket aria-hidden="true" />Continue</Button>
          <Link href="/profile" className="text-center text-sm font-bold text-teal-800"><span className="inline-flex items-center justify-center gap-2"><FaIdCard aria-hidden="true" />Preview profile</span></Link>
        </Card>
      </section>
    </PageShell>
  );
}
