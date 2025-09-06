# Cousins Drone Studio – web (Next.js)

Minimal Next.js projekt se serverless API pro odesílání e‑mailů přes Gmail OAuth2 (Google Workspace).

## Nasazení rychle
1. Vytvoř repo na GitHubu a nahraj obsah této složky.
2. Importuj repo do Vercelu (New Project → Import).
3. Ve Vercelu nastav ENV (Production i Preview):

```
GOOGLE_CLIENT_ID=xxxxxxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=xxxxxxxx
GOOGLE_REFRESH_TOKEN=xxxxxxxx
OAUTH_USER=kontakt@cousinsdrone.cz
MAIL_FROM="Cousins Drone Studio <kontakt@cousinsdrone.cz>"
MAIL_TO=kontakt@cousinsdrone.cz
```

4. Přidej doménu ve Vercelu (Project → Settings → Domains): `cousinsdrone.cz` a `www.cousinsdrone.cz`.
5. DNS u registrátora:
   - `@` (A) → `76.76.21.21`
   - `www` (CNAME) → `cname.vercel-dns.com`
6. Hotovo. Otestuj formulář na `/`.

## Google Workspace – OAuth2
1. Google Cloud Console → projekt → enable „Gmail API“.
2. OAuth consent screen → External → přidej scope `https://mail.google.com/`, test user: `kontakt@cousinsdrone.cz`.
3. Credentials → OAuth Client ID (Web App). Přidej redirect URI `https://developers.google.com/oauthplayground`.
4. OAuth Playground → Use your own credentials → získej Refresh Token pro `https://mail.google.com/`.

---

Pozn.: Žádné tajné hodnoty necommituj do repozitáře, patří jen do Vercel Environment Variables.
