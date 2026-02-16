# CRM לסוכני ביטוח (גרסה 0.1)

## מה יש כאן
- התחברות (Supabase Auth)
- דשבורד בסיסי
- מסך לקוחות: רשימה + הוספת לקוח
- מסך משימות: רשימה + הוספת משימה

## הגדרה מקומית
1. התקנה:
   npm install
2. צור קובץ .env.local לפי .env.example והדבק:
   NEXT_PUBLIC_SUPABASE_URL
   NEXT_PUBLIC_SUPABASE_ANON_KEY
3. הרצה:
   npm run dev

## פריסה ל-Vercel
- העלה לריפו ב-GitHub
- Import ב-Vercel
- הוסף Environment Variables:
  - NEXT_PUBLIC_SUPABASE_URL
  - NEXT_PUBLIC_SUPABASE_ANON_KEY
- Deploy

> הערה: אם הפעלת RLS בטבלאות, צריך Policies שמאפשרים insert/select למשתמש המחובר.
