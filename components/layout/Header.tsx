import { Search, Bell, CircleUserRound } from "lucide-react";
import { logout } from "@/actions/logout";

export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-8">

      <div className="relative w-96">
        <Search
          size={18}
          className="absolute left-3 top-3 text-slate-400"
        />

        <input
          placeholder="Search complaints..."
          className="w-full rounded-lg border py-2 pl-10 pr-4 outline-none focus:border-slate-900"
        />
      </div>

      <div className="flex items-center gap-5">

        <Bell className="cursor-pointer" />

        <CircleUserRound size={32} />

        <form action={logout}>
          <button
            className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
          >
            Logout
          </button>
        </form>

      </div>

    </header>
  );
}