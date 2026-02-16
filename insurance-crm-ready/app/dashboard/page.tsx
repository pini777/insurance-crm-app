"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Topbar } from "@/components/Topbar";
import { Badge, Card, CardBody, CardHeader } from "@/components/ui";
import { supabase } from "@/lib/supabaseClient";

export default function DashboardHome() {
  const [counts, setCounts] = useState({ clients: 0, tasksOpen: 0 });

  useEffect(() => {
    (async () => {
      const { count: clients } = await supabase.from("clients").select("*", { count: "exact", head: true });
      const { count: tasksOpen } = await supabase
        .from("tasks")
        .select("*", { count: "exact", head: true })
        .eq("status", "open");
      setCounts({ clients: clients ?? 0, tasksOpen: tasksOpen ?? 0 });
    })();
  }, []);

  return (
    <div className="space-y-6">
      <Topbar title="דשבורד" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader title="לקוחות" subtitle="סיכום מהיר" />
          <CardBody className="flex items-center justify-between">
            <Badge>{counts.clients} לקוחות</Badge>
            <Link className="text-sm underline" href="/dashboard/clients">פתח לקוחות</Link>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="משימות פתוחות" subtitle="מה נשאר לטפל" />
          <CardBody className="flex items-center justify-between">
            <Badge>{counts.tasksOpen} פתוחות</Badge>
            <Link className="text-sm underline" href="/dashboard/tasks">פתח משימות</Link>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader title="מה יש במערכת כרגע" subtitle="גרסה 0.1" />
        <CardBody className="text-sm text-zinc-700 space-y-2">
          <div>• התחברות (Supabase Auth)</div>
          <div>• לקוחות: רשימה + הוספה</div>
          <div>• משימות: רשימה + הוספה</div>
          <div className="text-xs text-zinc-500 mt-2">
            בהמשך: כרטיס לקוח, פוליסות, מסמכים, חידושים 30/60/90.
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
