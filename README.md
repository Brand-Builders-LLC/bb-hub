# Brand Builders Hub

The Brand Builders CRM. Static front end on Vercel, data and sign-in on Supabase (project `kkbdneocxikgilizbtbo`).

- `/` – the app (team sign-in)
- `/form` – website contact form; posts to the `lead` edge function
- Supabase edge functions: `claim` (invite code → set password), `lead` (form → new lead + email alert)
