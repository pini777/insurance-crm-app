"use client";

import { useEffect, useMemo, useState } from "react";
import { Topbar } from "@/components/Topbar";
import { Button, Card, CardBody, CardHeader, Input, Label } from "@/components/ui";
import { supabase } from "@/lib/supabaseClient";

type TaskRow = {
  id: string;
  title: string;
  status: string;
  due_at: string | null;
  created_at: string;
};

export default function TasksPage() {
  const [rows, setRows] = useState<TaskRow[]>([]);
  const [title, setTitle] = useState("");
  const [dueAt, setDueAt] = useState(""); // datetime-local
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const openRows = useMemo(() => rows.filter(r => r.status === "open"), [rows]);

  async function load() {
    const { data, error } = await supabase
      .from("tasks")
      .select("id, title, status, due_at, created_at")
      .order("created_at", { ascending: false });
    if (!error && data) setRows(data as any);
  }

  useEffect(() => { load(); }, []);

  async function addTask() {
    setMsg(null);
    setSaving(true);
    const { data: u } = await supabase.auth.getUser();
    const owner_id = u.user?.id;
    if (!owner_id) {
      setSaving(false);
      setMsg("אין משתמש מחובר.");
      return;
    }
    const due_at = dueAt ? new Date(dueAt).toISOString() : null;
    const { error } = await supabase.from("tasks").insert({
      owner_id,
      title,
      status: "open",
      due_at,
      priority: 2,
    });
    setSaving(false);
    if (error) {
      setMsg("שגיאה בהוספה: " + error.message);
      return;
    }
    setTitle(""); setDueAt("");
    setMsg("נוספה משימה.");
    await load();
  }

  async function markDone(id: string) {
    await supabase.from("tasks").update({ status: "done" }).eq("id", id);
    await load();
  }

  return (
    <div className="space-y-6">
      <Topbar title="משימות" />

      <Card>
        <CardHeader title="הוספת משימה" subtitle="משימות לסוכן המחובר" />
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2">
              <Label>כותרת</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="לדוגמה: לחזור ללקוח" />
            </div>
            <div>
              <Label>תאריך יעד</Label>
              <Input value={dueAt} onChange={(e) => setDueAt(e.target.value)} type="datetime-local" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <Button onClick={addTask} disabled={saving || !title.trim()}>
              {saving ? "שומר..." : "הוסף משימה"}
            </Button>
            {msg ? <div className="text-sm text-zinc-600">{msg}</div> : null}
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader title="משימות פתוחות" subtitle={`סה״כ: ${openRows.length}`} />
        <CardBody>
          <div className="space-y-2">
            {openRows.map((t) => (
              <div key={t.id} className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-3">
                <div>
                  <div className="font-medium">{t.title}</div>
                  <div className="text-xs text-zinc-500">
                    {t.due_at ? `יעד: ${new Date(t.due_at).toLocaleString("he-IL")}` : "ללא יעד"}
                  </div>
                </div>
                <Button variant="ghost" onClick={() => markDone(t.id)}>סמן בוצע</Button>
              </div>
            ))}
            {openRows.length === 0 ? <div className="text-sm text-zinc-500">אין משימות פתוחות.</div> : null}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
