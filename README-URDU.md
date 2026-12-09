# Veloria Watches — Website Project

Yeh Next.js + Supabase starter online store hai. Is mein:
- Premium Veloria Watches storefront
- Men / Women product filters
- Add to Bag aur Cash on Delivery checkout
- Supabase mein customer orders save hote hain
- `/admin` par admin login, orders dekhna, status update karna, products add/edit/delete

## Zaroori setup (ek dafa)

### 1. Supabase account aur database
1. https://supabase.com par free account banayein.
2. New project create karein.
3. Project ke andar **SQL Editor** kholein.
4. `supabase-schema.sql` file ka poora code copy/paste karein.
5. SQL mein `YOUR_ADMIN_EMAIL` ko apne admin email se replace karein.
6. Run button press karein.
7. Supabase > Authentication > Users mein apne admin email/password se user create karein (ya invite karein).

### 2. Project keys
Supabase > Project Settings > API se:
- Project URL
- anon / publishable key

Project folder mein `.env.example` ki copy bana kar uska naam `.env.local` rakhein. Dono values paste karein:
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...

**Service role key website mein kabhi paste na karein.**

### 3. Local test (computer required)
Terminal mein project folder open karke:
```bash
npm install
npm run dev
```
Browser mein `http://localhost:3000` open karein.
Admin: `http://localhost:3000/admin`

### 4. GitHub aur Vercel par publish
1. GitHub par new repository banayein.
2. Is folder ki files upload karein. `.env.local` upload na karein.
3. Vercel par Add New > Project > GitHub repository import karein.
4. Environment Variables mein Supabase URL aur anon key add karein.
5. Deploy press karein.
6. Admin page: `your-domain.vercel.app/admin`

## Zaroori notes
- Abhi product names, photos aur prices demo hain. Admin dashboard se apne original products/prices add ya update karein.
- Checkout filhal Cash on Delivery hai; online card/bank payment gateway included nahi.
- Admin orders aur products tabhi across devices save/show honge jab Supabase setup complete ho.
- Customer-facing page mein product stock display hai, lekin automatic stock deduction abhi enabled nahi.
- Live store se pehle mobile par test order zaroor karein.
