import { FaDollarSign, FaUserGear, FaUserShield } from "react-icons/fa6";
import { AdminShell } from "../../components/ui";
import { Button, Card } from "../../components/primitives";
import { users } from "../../lib/data";

export default function UserManagementPage() {
  return (
    <AdminShell title="User Management">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {users.map((user) => (
          <Card key={user.email} interactive className="p-5">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-teal-700 font-black text-white">
                {user.name.split(" ").map((part) => part[0]).join("")}
              </div>
              <div>
                <h2 className="font-black text-stone-950">{user.name}</h2>
                <p className="text-sm text-stone-600">{user.email}</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-md bg-stone-50 p-3"><p className="inline-flex items-center gap-2 text-stone-500"><FaUserShield aria-hidden="true" />Role</p><p className="font-black">{user.role}</p></div>
              <div className="rounded-md bg-stone-50 p-3"><p className="inline-flex items-center gap-2 text-stone-500"><FaDollarSign aria-hidden="true" />Spent</p><p className="font-black">${user.spent}</p></div>
            </div>
            <Button type="button" variant="secondary" size="sm" className="mt-5 w-full"><FaUserGear aria-hidden="true" />Manage</Button>
          </Card>
        ))}
      </div>
    </AdminShell>
  );
}
