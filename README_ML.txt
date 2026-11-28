ROHINI TOWER RENT MANAGER — SETUP

ഈ ZIP starter project ആണ്; ഇപ്പോൾ live website അല്ല.
1. config.js തുറന്ന് Supabase Project URL, Publishable key ചേർക്കുക. Secret/service_role key ഒരിക്കലും ചേർക്കരുത്.
2. schema.sql ഇതിനകം Supabase SQL Editor-ൽ Run ചെയ്തിട്ടുണ്ടെങ്കിൽ വീണ്ടും Run ചെയ്യേണ്ടതില്ല.
3. Supabase Authentication > Users-ൽ സൃഷ്ടിച്ച Email/Password ഉപയോഗിച്ച് website-ൽ Login ചെയ്യാം.
4. GitHub repository-ലേക്ക് ഈ folder upload ചെയ്ത് Vercel-ൽ import ചെയ്ത് deploy ചെയ്യാം.
5. മൂന്ന് ഉപകരണങ്ങളിലും ഒരേ deployed website തുറന്ന് ഒരേ login ഉപയോഗിക്കുക.

ശ്രദ്ധിക്കുക: Authenticated users-ന് tables-ൽ full access നൽകുന്ന RLS policies ആണ് schema-യിൽ. Login വിവരങ്ങൾ പങ്കിടുന്നവർ വിശ്വസ്തരായിരിക്കണം. ഇത് starter build ആണ്; production-നു മുൻപ് backup/export, password reset, payment correction/audit, validation എന്നിവ ചേർത്ത് പരിശോധിക്കുക.
