import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-lg w-full bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
        <div className="text-2xl font-bold">CRM לסוכני ביטוח</div>
        <div className="text-sm text-zinc-600 mt-2">
          זה שלד מערכת מקצועית: התחברות, לקוחות, משימות.  
          עכשיו צריך לחבר ל-Supabase (URL + KEY) ואז להיכנס.
        </div>
        <div className="mt-6 flex gap-3">
          <Link className="rounded-xl px-4 py-2 text-sm font-medium bg-zinc-900 text-white" href="/login">
            כניסה
          </Link>
          <Link className="rounded-xl px-4 py-2 text-sm font-medium border border-zinc-300" href="/dashboard">
            דשבורד
          </Link>
        </div>
      </div>
    </main>
  );
}
