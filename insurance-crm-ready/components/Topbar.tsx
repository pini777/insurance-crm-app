"use client";

import { Button } from "@/components/ui";
import { signOut } from "@/lib/auth";

export function Topbar({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <div className="text-xl font-semibold">{title}</div>
      </div>
      <Button variant="ghost" onClick={() => signOut()}>
        התנתק
      </Button>
    </div>
  );
}
