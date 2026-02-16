"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

const links = [
  { href: "/dashboard", label: "דשבורד" },
  { href: "/dashboard/clients", label: "לקוחות" },
  { href: "/dashboard/tasks", label: "משימות" },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-64 shrink-0 border-l border-zinc-200 bg-white">
      <div className="p-5">
        <div className="text-lg font-bold">CRM ביטוח</div>
        <div className="text-xs text-zinc-500 mt-1">מערכת פנימית לסוכנים</div>
      </div>
      <nav className="px-2 pb-5">
        {links.map((l) => {
          const active = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              className={clsx(
                "flex items-center rounded-xl px-3 py-2 text-sm mb-1",
                active ? "bg-zinc-900 text-white" : "text-zinc-700 hover:bg-zinc-100"
              )}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
      <div className="px-5 pb-5 text-xs text-zinc-500">
        גרסה 0.1 — לקוחות/משימות
      </div>
    </aside>
  );
}
