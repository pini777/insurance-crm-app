"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { Button, Card, CardBody, CardHeader, Input, Label } from "@/components/ui";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) router.replace("/dashboard");
    });
  }, [router]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.replace("/dashboard");
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader title="כניסה למערכת" subtitle="התחבר עם המייל והסיסמה שיצרת ב-Supabase" />
        <CardBody>
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <Label>אימייל</Label>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
            </div>
            <div>
              <Label>סיסמה</Label>
              <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
            </div>
            {error ? <div className="text-sm text-red-600">{error}</div> : null}
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "מתחבר..." : "כניסה"}
            </Button>
            <div className="text-xs text-zinc-500">
              אם קיבלת שגיאה על URL/KEY — צריך להגדיר משתני סביבה ב-Vercel.
            </div>
          </form>
        </CardBody>
      </Card>
    </main>
  );
}
