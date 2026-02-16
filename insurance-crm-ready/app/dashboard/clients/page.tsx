"use client";

import { useEffect, useMemo, useState } from "react";
import { Topbar } from "@/components/Topbar";
import { Button, Card, CardBody, CardHeader, Input, Label } from "@/components/ui";
import { supabase } from "@/lib/supabaseClient";

type ClientRow = {
  id: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  lead_source: string | null;
  status: string;
  created_at: string;
};

export default function ClientsPage() {
  const [rows, setRows] = useState<ClientRow[]>([]);
  const [q, setQ] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [leadSource, setLeadSource] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const s = q.trim();
    if (!s) return rows;
    return rows.filter(r =>
      `${r.first_name ?? ""} ${r.last_name ?? ""} ${r.phone ?? ""}`.toLowerCase().includes(s.toLowerCase())
    );
  }, [rows, q]);

  async function load() {
    const { data, error } = await supabase
      .from("clients")
      .select("id, first_name, last_name, phone, lead_source, status, created_at")
      .order("created_at", { ascending: false });
    if (!error && data) setRows(data as any);
  }

  useEffect(() => { load(); }, []);

  async function addClient() {
    setMsg(null);
    setSaving(true);
    const { data: u } = await supabase.auth.getUser();
    const owner_id = u.user?.id;
    if (!owner_id) {
      setSaving(false);
      setMsg("אין משתמש מחובר.");
      return;
    }
    const { error } = await supabase.from("clients").insert({
      owner_id,
      first_name: firstName || null,
      last_name: lastName || null,
      phone: phone || null,
      lead_source: leadSource || null,
      status: "active",
    });
    setSaving(false);
    if (error) {
      setMsg("שגיאה בהוספה: " + error.message);
      return;
    }
    setFirstName(""); setLastName(""); setPhone(""); setLeadSource("");
    setMsg("נוסף לקוח.");
    await load();
  }

  return (
    <div className="space-y-6">
      <Topbar title="לקוחות" />

      <Card>
        <CardHeader title="הוספת לקוח" subtitle="מינימום: שם/טלפון" />
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div>
              <Label>שם פרטי</Label>
              <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
            </div>
            <div>
              <Label>שם משפחה</Label>
              <Input value={lastName} onChange={(e) => setLastName(e.target.value)} />
            </div>
            <div>
              <Label>טלפון</Label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div>
              <Label>מקור הגעה</Label>
              <Input value={leadSource} onChange={(e) => setLeadSource(e.target.value)} />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <Button onClick={addClient} disabled={saving}>
              {saving ? "שומר..." : "הוסף לקוח"}
            </Button>
            {msg ? <div className="text-sm text-zinc-600">{msg}</div> : null}
          </div>
          <div className="text-xs text-zinc-500 mt-3">
            אם מתקבלת שגיאת הרשאות: צריך להחליט אם מפעילים/מכבים RLS או מגדירים Policies מתאימים.
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader title="רשימת לקוחות" subtitle="חיפוש לפי שם או טלפון" />
        <CardBody>
          <div className="mb-4">
            <Input placeholder="חפש..." value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="overflow-auto border border-zinc-200 rounded-xl">
            <table className="w-full text-sm">
              <thead className="bg-zinc-50">
                <tr className="text-right">
                  <th className="p-3 border-b border-zinc-200">שם</th>
                  <th className="p-3 border-b border-zinc-200">טלפון</th>
                  <th className="p-3 border-b border-zinc-200">מקור</th>
                  <th className="p-3 border-b border-zinc-200">סטטוס</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-zinc-50">
                    <td className="p-3 border-b border-zinc-100">{`${r.first_name ?? ""} ${r.last_name ?? ""}`.trim() || "—"}</td>
                    <td className="p-3 border-b border-zinc-100">{r.phone ?? "—"}</td>
                    <td className="p-3 border-b border-zinc-100">{r.lead_source ?? "—"}</td>
                    <td className="p-3 border-b border-zinc-100">{r.status}</td>
                  </tr>
                ))}
                {filtered.length === 0 ? (
                  <tr>
                    <td className="p-4 text-zinc-500" colSpan={4}>אין לקוחות עדיין.</td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
