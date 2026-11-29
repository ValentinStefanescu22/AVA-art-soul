# Publicarea pe Cloudflare (o singură dată, de făcut de Vali)

Site-ul e un Worker Cloudflare numit `ava-art-soul`, care servește fișierele din `out/`. Pipeline-ul din GitHub (`.github/workflows/ci.yml`) îl publică singur, după ce trec toate testele. Până faci pașii de mai jos, deploy-ul e oprit, iar testele rulează oricum.

Celălalt site din contul tău (Ramona) nu e atins: sunt Workers separați, cu nume diferite.

## 1. Tokenul Cloudflare

Un token e o „cheie” cu drepturi limitate, pe care GitHub o folosește în locul parolei tale.

1. Cloudflare → **My Profile → API Tokens → Create Token → Create Custom Token**.
2. Nume: `github-ava-art-soul-deploy`.
3. Permissions:
   - `Account` · `Workers Scripts` · `Edit`
   - `Account` · `Account Settings` · `Read`
4. Account Resources: `Include` · contul tău. Zone Resources: nu e nevoie.
5. Opțional: TTL / IP filtering, nu.
6. **Create Token**. Copiază tokenul. Se vede o singură dată. Nu-l pune nicăieri altundeva, nici în chat, nici în cod.

> Atenție: drepturile pe Workers sunt la nivel de cont. Tokenul ar putea modifica și Worker-ul Ramonei, dacă ar ajunge în mâini greșite. De aceea stă doar în GitHub Secrets. GitHub îl dă doar deploy-ului de pe `main`, niciodată unui pull request dintr-un fork.

**Account ID**: în dashboard, pe pagina principală a contului (bara din dreapta, „Account ID”), sau în URL: `dash.cloudflare.com/<account-id>/…`.

**Subdomeniul workers.dev**: Workers & Pages → în dreapta apare `<ceva>.workers.dev`. Site-ul va fi la `https://ava-art-soul.<ceva>.workers.dev`.

## 2. GitHub: secretele și variabilele

În repo: **Settings → Environments → New environment → `production`**. Apoi, în environment:

**Environment secrets** (secrete, nu se mai pot citi după ce le salvezi):

| Nume | Valoare |
|---|---|
| `CLOUDFLARE_API_TOKEN` | tokenul de la pasul 1 |
| `CLOUDFLARE_ACCOUNT_ID` | Account ID |

Apoi **Settings → Secrets and variables → Actions → Variables** (publice, nu sunt secrete):

| Nume | Valoare | Ce face |
|---|---|---|
| `DEPLOY_ENABLED` | `true` | pornește deploy-ul |
| `SITE_URL` | `https://avacreative.ro` (din 29 nov 2026; înainte, adresa `workers.dev`) | URL-urile canonice, sitemap-ul și Open Graph |
| `SITE_INDEXABLE` | `false` | **rămâne `false` până la lansare.** La lansare, pe domeniul real, devine `true` și Google poate indexa. |
| `CF_ANALYTICS_TOKEN` | (gol deocamdată) | Cloudflare Web Analytics, la lansare |
| `NEWSLETTER_URL` | (gol deocamdată) | adresa formularului MailerLite, unde trimite abonarea la newsletter |
| `WEB3FORMS_KEY` | (gol deocamdată) | cheia Web3Forms (web3forms.com, gratuit, cu emailul Alessiei): „Cere o ofertă” și Contact trimit pe email. E publică prin natura ei. Cât e goală, formularele spun vizitatorului să scrie pe email. |

## 3. Siguranța repo-ului (Settings → Code security)

Repo-ul e public, așa că pornește:
- **Dependabot alerts** și **Dependabot security updates**;
- **Secret scanning** și **Push protection**: GitHub refuză un push care conține din greșeală un token sau o parolă;
- **Code scanning**: CodeQL rulează deja din `.github/workflows/codeql.yml`.

## 4. Primul deploy

După pașii 1 și 2, orice push pe `main` publică site-ul, dacă testele trec. Ca să-l pornești fără un commit nou: **Actions → CI → Run workflow**.

Verificări după deploy:
- `https://ava-art-soul.<ceva>.workers.dev/` te duce la `/ro`;
- în DevTools → Network, răspunsul paginii are `content-security-policy` și `x-robots-tag: noindex`.

## 5. Formularele: Web3Forms („Cere o ofertă”, Contact)

1. Intră pe **web3forms.com** → „Create your Access Key”, cu emailul unde vrea Alessia să primească cererile (ava.events.26@gmail.com). Nu e nevoie de parolă.
2. Cheia vine pe email. E publică prin natura ei (stă în pagină și permite doar trimiterea unui email către voi), deci e o variabilă, nu un secret.
3. GitHub → **Settings → Secrets and variables → Actions → Variables → New repository variable**: `WEB3FORMS_KEY` = cheia.
4. Rulează din nou deploy-ul (**Actions → CI → Run workflow**). Test: trimite o cerere de pe „Pentru companii” și verifică emailul.

## 6. Newsletterul: MailerLite

1. Cont pe **mailerlite.com**, planul gratuit. MailerLite verifică manual conturile noi: completează profilul firmei cu datele PFA și adresa site-ului.
2. **Subscribers → Groups → Create group**: „Site AVA”.
3. **Forms → Embedded forms → Create**: un formular simplu doar cu email, legat de grupul „Site AVA”. Bifează **double opt-in** (abonatul confirmă din email): recomandat, e dovada clară a acordului (GDPR).
4. În formular → **Embed → HTML code**: caută `action="https://assets.mailerlite.com/jsonp/…/subscribe"` și copiază adresa dintre ghilimele.
5. GitHub → Variables: `NEWSLETTER_URL` = adresa copiată. Apoi **Run workflow**.
6. Emailul de bun venit (cu codul de 5%) se face în MailerLite → **Automations**, după ce există codul Stripe (E8).

## 7. Plățile pentru atelierele de grup (E8)

Cum funcționează: fiecare atelier are un link de plată Stripe (card). Lângă el, „Plătesc prin transfer” ține locul 48 de ore. Worker-ul (`worker/index.ts`) ține evidența locurilor în baza de date D1, scade limita linkului Stripe cât timp un loc e ținut pentru transfer și îl eliberează singur după 48 de ore. Alessia marchează transferurile primite pe pagina ei, `/admin`.

### 7.1 Baza de date (Vali, o dată, înainte de primul push cu E8)

1. dash.cloudflare.com → **Storage & databases → D1 SQL database → Create database**. Nume: `ava-bookings`, locație: Europa de Est (sau automat).
2. Copiază **Database ID** în `wrangler.jsonc` (`database_id`). Făcut pe 23 nov 2026.
3. **Tokenul** `github-ava-art-soul-deploy` (My Profile → API Tokens → Edit): adaugă permisiunea **Account → D1 → Edit**. Fără ea, deploy-ul pică la pasul cu baza de date.

La fiecare deploy, CI-ul aplică singur schema (`migrations/`), apoi publică.

### 7.2 Pagina Alessiei: Cloudflare Access (gratuit)

1. dash.cloudflare.com → **Zero Trust** (prima dată alegi un nume de echipă, de ex. `ava-art-soul`, și planul **Free**).
2. **Access → Applications → Add an application → Self-hosted**. Destinație: Subdomain `ava-art-soul`, Domain `ava-art-soul.workers.dev`, Path `admin` (fără Subdomain, aplicația păzește altă adresă și `/admin` nu cere login). Făcut de Vali pe 24 nov 2026.
3. **Policy**: Allow, Include → Emails → emailul Alessiei (și al tău, dacă vrei). Login method: **One-time PIN** (codul vine pe email).
4. Copiază **Application Audience (AUD) Tag** și numele echipei și dă-i-le lui Claude (`ACCESS_AUD`, `ACCESS_TEAM` în `wrangler.jsonc`; nu sunt secrete). Worker-ul verifică și el semnătura Access, deci pagina rămâne închisă chiar dacă aplicația Access ar fi oprită din greșeală.

### 7.3 Stripe (Alessia, când are contul)

1. Alessia își face contul (stripe.com, cu verificarea identității) și leagă contul ING Business al PFA-ului.
2. **Pentru fiecare atelier, un Payment Link** (Product catalog → produs cu prețul în RON, apoi Payment Links → New):
   - **Limit the number of payments** = numărul de locuri;
   - **Collect customers' addresses** → **Billing addresses only** (adresa pentru factura din Oblio; apare pe pagina Alessiei și în tabelul pentru Excel);
   - **Collect customers' phone numbers** pornit; **Require customers to accept your terms of service** pornit (link spre pagina „Înscriere, plată și anulare”);
   - **Add custom field** → Dropdown, cheia `acordfoto`, etichetă „Accept să apar în fotografiile de la atelier”, opțiuni `da` / `nu`;
   - **Allow promotion codes** pornit (codul de 5% din emailul de bun venit);
   - **After payment** → Don't show confirmation page → Redirect → `https://<site>/ro/multumim?atelier=<id-ul atelierului>`.
   Apoi dă-i lui Claude (sau scrie în `src/content/ateliere.ts`, la `stripe`) adresa linkului (`https://buy.stripe.com/…`) și ID-ul lui (`plink_…`).
3. **Webhook** (Developers → Webhooks → Add endpoint): URL `https://<site>/api/stripe/webhook`, evenimente `checkout.session.completed` și `checkout.session.async_payment_succeeded`. Copiază **Signing secret** (`whsec_…`).
4. **Cheie restricționată** (Developers → API keys → **Create secret key** → permisiuni restricționate; Stripe a unificat cheile în 2026): totul pe None, doar **Payment Links: Write**. Copiaz-o (poate începe cu `sk_` sau `rk_`; contează permisiunile). Nu pune pe site cheia „Secret key” cu Full access.
5. Cele două chei merg **doar** în Cloudflare, nu în GitHub și nu în cod: Workers & Pages → `ava-art-soul` → Settings → Variables and Secrets → Add → tip **Secret**: `STRIPE_WEBHOOK_SECRET` și `STRIPE_SECRET_KEY`. Claude nu le vede. Neapărat **Secret**, nu „Variable”: fiecare publicare din CI înlocuiește variabilele cu cele din `wrangler.jsonc` și ar șterge cheia (așa s-a pierdut prima dată `STRIPE_SECRET_KEY`, 24 nov 2026, apoi `STRIPE_WEBHOOK_SECRET`, 26 nov 2026: în Stripe, la Event deliveries, plățile apăreau cu `400` și nu ajungeau pe pagina Alessiei; după ce a fost pus ca Secret, „Resend” le-a adus). Semn că merge: după o rezervare prin transfer, în Stripe → Developers → Logs apare `POST /v1/payment_links/plink_…` cu 200, iar limita linkului scade.

Testat în sandbox pe 25 nov 2026: plata cu cardul (webhook, locul scade, Mulțumim), transferul (locul ținut, limita linkului scade), Plătit / Anulează pe `/admin`.

Testează întâi în modul Test al Stripe (aceiași pași, cu cheile `…_test_…` și cardul 4242 4242 4242 4242), apoi refă pașii 2–5 în modul Live.

### 7.4 Programări: Cal.com (făcut de Vali, 24 nov 2026)

Cont `cal.com/ava-art-soul`, conectat la Google Calendar-ul ava.events.26@gmail.com. Tipurile, cu slug-urile din `src/content/*/servicii/consiliere.ts` (`cal`) și `src/lib/cal.ts` (`partySlug`): `discutie-de-cunoastere` (15 min, gratuită), `sedinta-de-consiliere-60` (180 lei), `sedinta-de-consiliere-90` (270 lei) și, pentru „Dezvoltare prin artă” (90 min, 1–3 persoane, adult 250 lei, copil / adolescent 220 lei; Vali, 27 nov 2026), câte un tip pentru fiecare amestec:

| Slug | Preț |
|---|---|
| `dezvoltare-prin-arta-1-adult` | 250 |
| `dezvoltare-prin-arta-1-copil` | 220 |
| `dezvoltare-prin-arta-2-adulti` | 500 |
| `dezvoltare-prin-arta-1-adult-1-copil` | 470 |
| `dezvoltare-prin-arta-2-copii` | 440 |
| `dezvoltare-prin-arta-3-adulti` | 750 |
| `dezvoltare-prin-arta-2-adulti-1-copil` | 720 |
| `dezvoltare-prin-arta-1-adult-2-copii` | 690 |
| `dezvoltare-prin-arta-3-copii` | 660 |

`lut-si-joaca-adult`, `lut-si-joaca-copil` și `stagiu-modelaj` se pot șterge după ce merg tipurile noi. Fără **Requires confirmation** (scos de Vali pe 27 nov 2026): oamenii se programează direct, iar dacă Alessia nu poate, le scrie ea. Dacă schimbi slug-ul unui tip în Cal.com, schimbă-l și în cod.

Mai rămân: programul real al Alessiei (Availability) și, la domeniul nou, nimic de schimbat aici (calendarul se încarcă pe orice adresă).

### 7.4.1 Plata ședințelor: Stripe în Cal.com (Vali, 27 nov 2026)

Doar cu cardul, înainte ca programarea să se facă; fără transfer bancar la ședințe. Cal.com are un singur preț pe tip, de aceea un tip pentru fiecare preț (lista de mai sus).

1. Cal.com → **Apps** → **Stripe** → Install, apoi conectezi contul Stripe al Alessiei (Live).
2. La fiecare tip plătit: **Apps** → Stripe → pornit, prețul în **RON**. Fără „Requires confirmation”.
3. Testează o dată cu cardul tău: alegi ora, plătești în calendar, primești emailul de confirmare, iar ora dispare pentru ceilalți; apoi refund în Stripe și anulezi programarea în Cal.com.

Pe site, la o ședință plătită omul rămâne în calendar cât plătește (pagina de plată e a lui Cal.com). După plată, Cal.com își arată propria confirmare în calendar (testat de Vali pe 27 nov 2026), nu „Programarea e făcută”; e în regulă, emailul de confirmare vine de la Cal.com.

### 7.5 Ce mai trebuie completat

- ~~IBAN-ul~~: trecut pe 24 nov 2026 (`LEGAL.bank.iban` în `src/content/ro/layout.ts`), vizibil pe ecranul de după rezervarea prin transfer.
- Regula de 48 de ore e propusă: trebuie aprobată și trecută în „Înscriere, plată și anulare”.

## 8. Domeniul avacreative.ro (29 nov 2026)

1. Cumpărat de la **ROTLD** (rotld.ro), pe VAIDEANU ALESSIA-ALEXANDRA PFA, cu sediul PFA-ului ca adresă (ROMARG nu găsea încă CUI-ul, PFA-ul fiind nou). Se reînnoiește anual. Titularul se poate schimba mai târziu (de ex. pe un SRL), prin ROTLD.
2. Cloudflare → **Add a domain** → `avacreative.ro`, planul Free; la ROTLD, name serverele Cloudflare (`ezra` și `kenia.ns.cloudflare.com`).
3. Workers & Pages → `ava-art-soul` → Settings → Domains & Routes → **Custom domain** `avacreative.ro` (Cloudflare face singur DNS-ul și certificatul).
4. `www`: Rules → Redirect Rules → modelul „Redirect from WWW to root” (301, cu query string) + o înregistrare DNS `AAAA www 100::`, Proxied. SSL/TLS → Edge Certificates → **Always Use HTTPS**.
5. GitHub → Variables: `SITE_URL` = `https://avacreative.ro`.
6. Access: în aplicația pentru `/admin`, destinația `avacreative.ro` / `admin`.
7. Stripe: la Payment Links, „After payment” → `https://avacreative.ro/ro/multumim?atelier=<id>`; webhook-ul existent editat la `https://avacreative.ro/api/stripe/webhook` (aceeași cheie `whsec_`).
8. `workers_dev: false` în `wrangler.jsonc`: adresa veche nu mai servește site-ul. Destinația `workers.dev` din Access trebuie ștearsă: după codul primit pe email, Access te trimite la prima destinație din listă, iar adresa veche nu mai există (pagina „There is nothing here yet”, 29 nov 2026).

La lansare: `SITE_INDEXABLE` = `true`, Google Search Console (proprietate de domeniu, verificată prin DNS în Cloudflare) și sitemap-ul `https://avacreative.ro/sitemap.xml`.

