"use client";

import Link from "next/link";
import { LayoutDashboard, FileText, PlusCircle, Settings, LogOut } from "lucide-react";
import { usePathname } from "next/navigation";

const menu = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Complaints", href: "/complaints", icon: FileText },
  { name: "New Complaint", href: "/complaints/new", icon: PlusCircle },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r bg-white">
      <div className="border-b p-6">
        <h1 className="text-2xl font-bold">SupportIQ</h1>
        <p className="text-sm text-slate-500">
          AI Complaint Analyzer
        </p>
      </div>

      <nav className="p-4 space-y-2">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                pathname === item.href
                  ? "bg-slate-900 text-white"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Icon size={18} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-5 w-64 px-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-slate-700 hover:bg-slate-100">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}