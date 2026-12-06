# AVA Art & Soul — site de prezentare

## Despre proiect

Site-ul brandului personal al Alessiei Văideanu: artist ceramist și consilier acreditat în dezvoltare personală. AVA Art & Soul oferă ateliere creative cu lut, ateliere pentru companii, consiliere 1:1, ateliere private 1:1, retreaturi și ateliere pentru școli și copii.

Tagline: **autocunoaștere prin creație**
Valori: conectare, comunitate, apartenență.
Misiune: să ne relaxăm, să ne conectăm și să creăm conștient, împreună.

Tot conținutul site-ului (texte, structură, FAQ-uri, prețuri) e în `docs/continut-site.md`. Folosește textele de acolo exact cum sunt scrise. Ce e între paranteze drepte, [așa], e încă necompletat: păstrează-l ca placeholder vizibil și nu inventa valori. Fișierul vine dintr-un export Google Docs, cu bold pus literă cu literă (`**c**u**riozi**t**a**t**e**`): curăță formatarea, nu cuvintele.

Designul ales și sistemul vizual: `DESIGN.md` (scris pe 12 nov 2026 din paginile alese: Acasă, Despre noi, Ce oferim). Unde descrierea mai veche a direcției din secțiunea „Design” de mai jos îl contrazice, are prioritate `DESIGN.md`.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Export static (`output: 'export'`), găzduire pe **Cloudflare Pages** (gratuit și pentru uz comercial). Domeniul: **avacreative.ro** (cumpărat de Vali pe 29 nov 2026 direct de la ROTLD, pe PFA; Cloudflare Registrar nu vinde .ro). DNS-ul e la Cloudflare; site-ul e legat ca „Custom domain” al Worker-ului din dashboard (nu din `wrangler.jsonc`), `www` trimite la domeniu printr-un Redirect Rule, iar adresa `workers.dev` e oprită (`workers_dev: false`). Pașii: `docs/deploy.md`, 8.
- Fără CMS. Server sau bază de date doar dacă ne ușurează munca (Vali, 15 nov 2026: regula „fără server” nu e obligatorie); preferăm ce e gratuit pe Cloudflare (Workers + D1), lângă Pages. Conținutul care se schimbă des stă în fișiere de date: `src/content/ateliere.ts` (atelierele de grup, cu datele lor), `src/content/testimoniale.ts`, `src/content/galerie.ts`. Le actualizează Vali. Atelierele trecute rămân pe „Ateliere de grup” până la sfârșitul lunii, ca „Sold out”, și dispar singure pe 1 (Vali, 6 dec 2026; `thisMonthOn` în `src/lib/dates.ts`; CI-ul reconstruiește site-ul în fiecare noapte). Pe Acasă, în bandă și în JSON-LD apar doar cele care urmează. Când toate atelierele de pe pagină sunt pline, sub ele apare „Află primul când apare un nou atelier”, care deschide pop-up-ul de newsletter (`NewsletterNudge`).
- Imaginile se optimizează la build (scriptul nostru cu `sharp`, AVIF/WebP pe mai multe lățimi), pentru că exportul static dezactivează optimizarea din `next/image`.
- Fonturile se încarcă local prin `next/font/local`, din `src/fonts/`: fișiere făcute de `npm run fonts` (`scripts/fonts.mjs`) doar cu caracterele folosite pe site (`CHARS`), ca să fie mici. Dacă un text are un caracter nou, `tests/unit/fonts.test.ts` pică și îl numește: îl adaugi în `CHARS` și rulezi `npm run fonts`.

### Servicii externe (toate gratuite)

| Nevoie | Serviciu | Cum |
|---|---|---|
| Plată ateliere de grup | Stripe Payment Links + Cloudflare Worker + D1 | Un link per atelier, în `src/content/ateliere.ts` (`paymentLink`). Limită de plăți = nr. de locuri. Opțiune și de transfer bancar (în contul ING): locul se rezervă 48 h, Alessia îl marchează plătit pe o pagină doar a ei, altfel se eliberează singur. Worker-ul ține evidența locurilor (webhook Stripe + rezervări prin transfer), scade limita linkului Stripe la fiecare transfer și dă site-ului locurile rămase live („Sold out” la plin). Checkout-ul cere telefon, adresa de facturare, acord foto (câmp custom) și acord termeni. Facturile le emite Alessia în Oblio, din pagina ei sau din tabelul pentru Excel (Vali, 26 nov 2026); site-ul nu face facturi. Cod de reducere 5% acceptat. Banii ajung în contul ING Business al PFA. |
| Programări + plată consiliere și ateliere 1:1 | Cal.com (plan gratuit) + Stripe | Doar cu cardul, în Cal.com, înainte ca programarea să se facă (Vali, 27 nov 2026; fără transfer bancar la ședințe): aplicația Stripe din Cal.com, un tip de ședință pentru fiecare preț. O oră rezervată dispare pentru toți (testat). Sincronizat cu Google Calendar-ul ava.events.26@gmail.com, pe care Alessia îl vede pe iPhone. Încorporat pe paginile de servicii. |
| Formulare (contact, ofertă companii) | Web3Forms | Trimite pe email, fără backend. Honeypot anti-spam. |
| Newsletter + pop-up | MailerLite (gratuit) | Pop-up-ul e al nostru (în stilul site-ului) și trimite în MailerLite. Emailul de bun venit conține codul Stripe de 5%. |
| Analytics | Cloudflare Web Analytics | Fără cookies, deci fără banner de cookies. |

Facturarea (e-Factura) rămâne la contabilă / SmartBill / Oblio, nu în site. Alessia își creează singură contul Stripe (verificare de identitate).

## Bilingv (RO/EN)

- Rute: `/ro/...` și `/en/...` (`app/[lang]/...` cu `generateStaticParams`); rădăcina `/` redirecționează spre `/ro` (regulă `_redirects` în Cloudflare).
- Slug-urile rămân în română în ambele limbi (ex. `/en/ce-oferim/ateliere-de-grup`).
- Fără librărie de i18n: câte un dicționar / fișier de conținut per limbă. Engleza o traduce Claude, o verifică Alessia. Paginile legale au și versiune EN, cu mențiunea că varianta în română e cea obligatorie.
- Cum e făcut (E7, 23 nov 2026): textele stau în `src/content/ro/**` și, cu aceleași fișiere și exporturi, în `src/content/en/**`. Paginile le iau cu `content(lang)` din `src/content/index.ts`, care verifică la `tsc` că engleza are exact forma românei. Componentele client primesc textele ca props (testul `tests/unit/i18n-content.test.ts`). În fișierele de date (`ateliere.ts`, `galerie.ts`, `testimoniale.ts`) partea `en` e opțională: dacă lipsește, pe /en apare textul în română (decizia lui Vali). Butonul RO / EN: `src/components/layout/LangSwitch.tsx` (în header, în meniul de pe telefon, în footer). Emailurile trimise din formulare rămân în română (le citește Alessia).

## Pagini

Meniu: Acasă · Despre noi · Ce oferim · Galerie · Contact

Subpagini „Ce oferim”: Ateliere de grup · Pentru companii · Consiliere 1:1 · Dezvoltare prin artă (fost „Atelier privat 1:1”, redenumit de Vali pe 27 nov 2026; slug-ul rămâne `atelier-privat`) · Retreaturi · Pentru școli și copii

Footer: FAQ · Înscrieri, plată și anulare · Termeni și condiții · Politica de confidențialitate · Cookies · link ANPC · datele PFA · Instagram

Paginile de servicii folosesc același șablon: pentru cine e, ce se întâmplă concret, ce primești, cine facilitează, durată / preț / locație, întrebări frecvente, buton de înscriere sau contact.

Fiecare pagină are la final o secțiune „Întrebări frecvente” (acordeon), cu întrebările din documentul de conținut.

Evenimente: pagina a fost scoasă (Vali, 6 dec 2026, „nu va mai fi nevoie”). Adresa veche, `/ro|en/evenimente`, duce la Ateliere de grup (301, `public/_redirects`).

## Locație

Pe biletele atelierelor apare adresa exactă unde o știm (Vali, 25 nov 2026: „Strada Sfântul Elefterie 31, Cotroceni, sector 5”), altfel zona sau locația parteneră (ex. „KINK coffee, sector 3”). Afacerea în sine (JSON-LD, Google Business Profile) rămâne „București”, fără adresă, și nicăieri sediul PFA în afara footerului. Adresa se trimite și în mesajul de confirmare după plată.

## Design

- Identitate vizuală (din PDF-urile „Identitate AVA”):
  - Culori: Lut ars `#3A2A20` (text, logo) · Nisip `#E6D5BD` (fundal principal) · Nisip deschis `#F4EDE4` (fundal secundar) · Teracotă `#B4583A` (accent) · Argilă `#C07A4E` (accent secundar) · Salvie `#6F7B5C` (natură, calm)
  - Fonturi alese de Vali (5 nov 2026): **Bodoni Moda** (titluri, greutate 400, `font-variation-settings: 'opsz' 20`, altfel liniile subțiri dispar pe ecran) + **Literata** (texte; aleasă de Vali pe 13 nov 2026 din comparația de pe canvas, „Fonturi pentru text”, în locul lui Hanken Grotesk). Respinse: Gloock + Commissioner („arată a AI slop”), Newsreader + Host Grotesk (alternativa rămasă în Tweaks). În PDF-ul de identitate erau Fraunces + Jost. **Pinyon Script** rămâne accentul decorativ, doar pentru „Art & Soul” și momente rare, niciodată text lung. Orice font folosit trebuie să aibă ș/ț cu virgulă (subsetul latin-ext).
  - Element grafic: „inelele de lut” (trei linii ondulate: două închise, una teracotă)
  - Logo: vasul de lut + „AVA” + „ART & SOUL” + tagline. Momentan redesenat în SVG; înlocuiește cu fișierul original dacă îl primim.
- Contrast: Teracotă `#B4583A` pe fundal deschis trece doar pentru text mare (≥24px). Pentru text mic / butoane folosește `#9C472C` sau Lut ars. Text secundar: `#6B5444`. Salvie ca text: `#4F5A43`.
- Atmosferă: elegant, calm, bogat; lumină difuză care trece din bej în maro deschis.
- „Woodsprites”: luminițe mici, calde, care plutesc și urmăresc cursorul (pe mobil plutesc singure). Se opresc complet la `prefers-reduced-motion`.
- Mobile-first: majoritatea vizitatorilor vin de pe Instagram, de pe telefon.
- Imagini sursă în `assets/images/` (le optimizează `scripts/images.mjs` în `public/_img/`, folosite prin `<Picture image="…">`): `atelier-hero.(webp|jpg)` (atelierul din octombrie), `alessia.webp` (portretul Alessiei trimis de Vali pe 29 nov 2026, decupat cu masca de subiect din macOS Vision, `VNGenerateForegroundInstanceMaskRequest`, frunzele rămase scoase și marginea strânsă cu 1px; 3:4, de la păr până la mâini), `alessia-stamp.webp` (pătrat, cap și umeri: avatarele rotunde din story, de lângă calendar și din cardul Pentru companii), `alessia-foto.webp` (aceeași fotografie, cu fundalul ei, încadrată 4:5 fără trecătorul din dreapta: Despre noi și imaginea de previzualizare a paginii; Vali, 29 nov 2026). Pozele de la ateliere sunt în `assets/images/galerie/<album>/` (redimensionate la 2000px; albumele și descrierile în `src/content/galerie.ts`, cel mai nou atelier primul). Logo în `assets/brand/` (favicon-urile se refac cu `node scripts/icons.mjs`).
- Direcția aleasă (Runda 2 din canvas): hero „Ștampila în lut” (ștampila brandului imprimată în lut generat procedural cu filtre SVG; lumina-woodsprite urmărește cursorul cu arcuri critic amortizate și mută umbrele imprimării; text în dreapta, „AVA” deasupra „Art & Soul”), secțiunea-ștampilă din C pentru „Despre”, cardul de eveniment din A. Sursa de adevăr de portat: `.aidesigner/canvas/project/Acasa.dc.html` (sursele canvas-ului; `python3 .aidesigner/dc2html.py <artboard> <out.html>` le face pagini vizibile local, ex. `.aidesigner/acasa.html` (imaginile canvas-ului, `/_blob/<id>`, sunt copiate în `.aidesigner/_blob/`) pe serverul „design-preview” din `.claude/launch.json`). `.aidesigner/stampila.html` și `HeroStampila` sunt versiuni mai vechi. Fundalul hero-ului e o fotografie de lut sculptat în valuri, teracotă (`assets/images/hero-lut.webp|jpg`, 2880px; mărită de Vali cu un upscaler AI la 2960px, apoi redusă la 2880 și cu o granulație fină de lut adăugată ca suprafețele să nu pară ceruite). Peste ea, un voal închis `rgba(42,20,12,…)` mai slab peste ștampilă și ~52% sub text (orizontal pe desktop, vertical pe mobil), ca textul crem să treacă de 4.5:1. Text crem (`#F4EDE4`, lede `#EFE3D3`, „Art & Soul” `#F2C79C`), meniu și butoane deschise pe fundal închis. Lumina-woodsprite are în jur un halou cald difuz (`.glow`, radial-gradient cu `mix-blend-mode: screen`, poziție în `--lx/--ly`). Ștampila NU folosește feDiffuseLighting (Chrome îl desenează la rezoluția viewBox-ului, deci neclar la zoom / Retina): e din straturi vectoriale cu `<mask>` (fundul canalului mai închis; umbră clară = forma minus forma mutată departe de lumină; perete umbrit moale = aceeași diferență pe 3–6 unități, cu blur, tăiată în forma clară; perete luminat și buză luminoasă de partea opusă), deplasate din JS după poziția luminii; apăsarea la încărcare e un `scale` din JS, nu o animație CSS. Să nu pară „corporatist”; hero-ul închis e cald (lut ars), nu greu, iar restul paginii rămâne deschis.
- Context de produs pentru skill-urile de design: `PRODUCT.md`.

## Animații

- Un singur moment orchestrat la încărcare (hero), apoi mișcare discretă. La scroll (cerut de Vali, 11 nov 2026): blocurile de conținut apar o singură dată, opacitate + ridicare de 16px, 800ms ease-out, decalaj de 80ms între frați; nimic ascuns fără JS sau cu `prefers-reduced-motion` (vezi `REVEAL` în `.aidesigner/acasa_combine.py`).
- Animații întreruptibile (lerp / spring din poziția curentă), fără să blocheze input-ul. Easing ease-out, sub ~300ms pentru interacțiuni.
- Tot ce se mișcă respectă `prefers-reduced-motion`.
- Textul sau imaginea care poate fi LCP (cel mai mare lucru de pe primul ecran, pe telefon) nu apare cu fade (opacitate de la 0): Chrome îl numără abia când devine vizibil. Doar se ridică (`translate`). Pe CI, Evenimente și Programare făcută au avut LCP 3,1–3,4 s din cauza asta (E5).

## Detalii UX de aplicat (din lista celor 20)

Se aplică: prerendering cu Speculation Rules (`moderate`, link-uri interne), placeholder blur pentru imagini (generat la build), View Transitions între pagini (sub 300ms), animații întreruptibile, ținte de atins ≥44px, safe-area insets (`viewport-fit=cover`), `tabular-nums` la prețuri / date / ore, `text-wrap: balance` pe titluri și `pretty` pe paragrafe, `corner-shape: squircle` lângă `border-radius`, safe triangle pe submeniul „Ce oferim”, butoane dezactivate cât timp se trimite un formular, bottom sheet cu swipe pentru meniul de mobil (cu buton de închidere).

Nu se aplică (site static de prezentare): skeleton loaders, optimistic updates, command menu, scurtături de tastatură, undo toasts, stale-while-revalidate, predictive back (Android nativ), one-time-code, idempotency keys (le gestionează Stripe).

La final, raportează toate cele 20: Built / Already done / Skipped, cu fișierele și cum se verifică.

## Reguli de conținut (importante)

- Limba principală: română, cu diacritice corecte (ș, ț cu virgulă dedesubt).
- Vocea e la persoana I, a Alessiei („Sunt Alessia…”, „Te ghidez…”), caldă și simplă, nu corporatistă.
- Colaboratoarele apar în secțiunea „Comunitatea AVA” ca colaboratoare, NU ca echipă, co-fondatoare sau co-organizatoare.
- Alessia NU este psiholog sau psihoterapeut înregistrat. Nicăieri pe site nu apar cuvintele „psiholog”, „psihoterapeut” sau „terapie” / „art-terapie” ca serviciu oferit. Serviciile se numesc „consiliere în dezvoltare personală” și „autocunoaștere prin artă”. Poate scrie că studiază terapii experiențiale și artterapie.
- Pagina de consiliere păstrează delimitarea dintre consiliere și psihoterapie, exact cum e în document.
- La atelierele pentru copii rămâne precizarea că nu înlocuiesc logopedia, terapia ocupațională sau kinetoterapia.

## Înscrieri și plăți

- Plata e la lansare, online (Stripe) sau prin transfer bancar (decizia lui Vali, 15 nov 2026): Stripe Payment Links + Worker pentru ateliere de grup, Cal.com + Stripe pentru consiliere și ateliere 1:1 (acolo doar cardul, înainte de programare; Vali, 27 nov 2026). Regula de expirare a rezervării prin transfer (48 h) e propusă, de aprobat și de trecut în „Înscriere, plată și anulare”.
- Locul se confirmă după plata integrală.
- Politica de anulare: banii nu se returnează, dar anunțul cu cel puțin 48 de ore înainte îți păstrează locul la următorul atelier („Dezvoltare prin artă”: reprogramare); la consiliere, reprogramare cu cel puțin 24 de ore înainte (Vali, 27 nov 2026; în Cal.com, aceeași regulă în descrierea fiecărui tip).
- De verificat cu contabila: excepția de la dreptul de retragere (OUG 34/2014) pentru ședințele de consiliere.

## Legal (România)

- Footer cu datele PFA: VAIDEANU ALESSIA-ALEXANDRA PFA, CUI 55380756, Reg. Com. F2026038934007, email ava.events.26@gmail.com. Sediul (de la Vali, 23 nov 2026): Str. Dezrobirii nr. 98, bl. DR8, et. 1, ap. 5, Constanța, jud. Constanța (în `LEGAL.office`, `src/content/ro/layout.ts`).
- Politica de confidențialitate (GDPR) și bifă de acord în fiecare formular; la înscriere și acord foto separat.
- Date colectate: nume întreg, vârstă, email, detalii firmă dacă e cazul, adresă de facturare; email de promo doar opțional.
- Fără banner de cookies cât timp analytics-ul e fără cookies. Pagina de cookies spune asta.
- Link ANPC (SAL) în footer.
- Textele paginilor legale (Înscriere, plată și anulare · Termeni și condiții · Politica de confidențialitate · Cookies): ciornă în `docs/texte-legale.md` (12 nov 2026), de verificat de contabilă / jurist înainte de lansare.
- Contact: ava.events.26@gmail.com · 0730301996 · Instagram @ava.art.soul

## SEO și calitate

- Titluri și descrieri meta pentru fiecare pagină, în ambele limbi; `hreflang` + canonical; Open Graph (imagine per pagină); `sitemap.xml` cu alternativele de limbă; `robots.txt`.
- Date structurate JSON-LD: LocalBusiness / ProfessionalService (zonă deservită: București, fără adresă), Person (Alessia), **Event** pentru fiecare eveniment, BreadcrumbList.
- Core Web Vitals: fonturi locale, imagini optimizate, efectele decorative se încarcă după conținutul principal.
- În afara site-ului (de făcut de Alessia / Vali): Google Search Console + trimis sitemap, Google Business Profile (zonă deservită, fără adresă).
- Imagini cu text alternativ descriptiv în română (și engleză pe /en).
- Accesibilitate: contrast bun, navigare de la tastatură, focus vizibil, butoane clare.

## Cod (din 20 nov 2026)

Planul aprobat: E0 fundația → E1 piese comune → E2 Acasă → E3 Despre / Ce oferim → E4 servicii → E5 restul paginilor → E6 SEO → E7 engleza → E8 plăți. Lucrăm direct pe `main`. Commit și push le face Vali; Claude îi dă la fiecare etapă un mesaj de commit sugerat, pe un singur rând.

- `npm run dev`: local, cu reîncărcare la salvare (http://localhost:3000/ro).
- `npm run build` apoi `npm run preview`: build-ul real servit ca pe Cloudflare, cu headere și CSP (http://localhost:8788).
- `npm run check`: imagini + lint + typecheck + teste unit (rulează și la `git push`, prin `.githooks/pre-push`).
- `npm run e2e`: Playwright + axe pe build (`npm run build` înainte). Lighthouse: `npx @lhci/cli@0.16.1 autorun`.
- Toate paginile sunt în `src/lib/routes.ts`; titlurile și descrierile pentru Google în `src/content/meta.ts`.
- Paginile de servicii (E4) sunt făcute din piese comune, în `src/components/servicii/`: `ServiceHero`, `HowItWorks`, `Booking` (tipurile de ședință + calendarul Cal.com, din E8), `ComingSoon` (Retreaturi), `band.module.css` (fundalurile secțiunilor). FAQ-ul e `src/components/ui/Faq.tsx`. Textele sunt în `src/content/ro/servicii/`. Formularele trimit pe email prin `src/lib/forms.ts` (Web3Forms).
- Restul paginilor (E5): Întrebări frecvente și cele 4 pagini legale au același șablon cu file, în `src/components/legal/` (textele în `src/content/ro/legal/`, din `docs/texte-legale.md`); Mulțumim, Programare făcută și 404 în `src/components/confirmare/` (Mulțumim citește `?atelier=<id>` din `ateliere.ts`; pagina 404 e `src/app/global-not-found.tsx`); Contact trimite tot prin `src/lib/forms.ts`. Contact și „Cere o ofertă” trimit și o copie în D1 (`/api/cereri`, `worker/requests.ts`), arătată pe `/admin` la „Mesaje din formulare” (cele noi au eticheta „nou” și butonul „Marchează ca văzut”; șterse după 12 luni de cron), ca să nu se piardă o cerere dacă emailul Web3Forms nu ajunge. Header + main + footer stau în `src/components/layout/Document.tsx`, folosit de layout și de 404.
- SEO (E6): imaginea de previzualizare (Open Graph, 1200×630) o face `scripts/images.mjs` din fiecare poză; ce poză are fiecare pagină e în `OG_IMAGE` (`src/content/meta.ts`). `sitemap.xml` vine din `src/app/sitemap.ts` (doar paginile `indexed`). Datele structurate (JSON-LD) sunt în `src/lib/jsonld.ts`: afacerea + Alessia pe Acasă, atelierele ca Event pe Ateliere de grup, BreadcrumbList în `Breadcrumb`.
- Plăți (E8, partea 1, ateliere de grup): Worker-ul e în `worker/` (rulează doar pentru `/api/*` și `/admin`; paginile rămân fișiere statice). Locurile sunt în D1 (`migrations/`, local: `npm run db:local`); logica în `worker/bookings.ts`, Stripe fără librărie în `worker/stripe.ts`, pagina Alessiei în `worker/admin.ts` (Cloudflare Access, verificat și în `worker/access.ts`; acolo marchează transferurile, eliberează locul unei plăți cu card după refund în Stripe și adaugă de mână pe cine s-a înscris în afara site-ului, cash / telefon / Instagram, ca locurile să rămână corecte peste tot; are și lista pentru ziua atelierului, `/admin?lista=<id>`, tabelul pentru Excel, `/admin?export=<id>`, și atelierele trecute). Pe site, `TicketActions` cere `/api/locuri`; butonul „Mă înscriu” al biletului deschide „Plata cu card” (Stripe) și „Plata prin transfer bancar”. Banda de anunț („Următorul atelier”, `src/components/layout/AnnouncementStrip.tsx`) e deasupra header-ului pe toate paginile și duce direct la biletul lui (`#atelier-<id>`, evidențiat cu `:target`). Pașii pentru conturi: `docs/deploy.md`, secțiunea 7.
- Programări (E8, partea 2, 24 nov 2026): contul Cal.com e `ava-art-soul` (făcut de Vali; programările intră în Google Calendar-ul ava.events.26@gmail.com, pe care Alessia îl vede pe iPhone). Fiecare tip de ședință are în `*_BOOKING.types` slug-ul lui Cal.com (`cal`). `CalBooking` încarcă scriptul Cal.com doar când secțiunea „Programează” se apropie de ecran (pe primul ecran nu vine nimic de la Cal.com), iar după programare duce la `/programare-facuta?serviciu=…&start=…&end=…` (redirecționarea lui Cal.com e plătită). CSP-ul permite `app.cal.com` pe toate paginile (`scripts/csp.mjs`): după un click de pe altă pagină, browserul păstrează CSP-ul primei pagini, iar pe 27 nov 2026 calendarul nu apărea până la refresh. Fără „Requires confirmation” (Vali, 27 nov 2026): programarea se face direct, iar dacă Alessia nu poate, revine ea la om. Testat de Vali: discuția gratuită și o ședință plătită ajung în Google Calendar, cu email la ambii, iar ora dispare pentru ceilalți. Plata ședințelor (Vali, 27 nov 2026): doar cu cardul, prin aplicația Stripe din Cal.com, înainte ca programarea să se facă; un tip Cal.com pentru fiecare preț (consiliere 60 min 180 lei, 90 min 270 lei; lut și joacă adult 250, copil 220). „Dezvoltare prin artă” (Vali, 27 nov 2026): 1–3 persoane, oricum amestecate (adulți 250 lei, copii și adolescenți 220 lei); pe pagină omul alege câți adulți și câți copii vin (`Party` în `CalBooking`, cu `PRIV_BOOKING.party`), iar calendarul e tipul Cal.com al acelui amestec, `dezvoltare-prin-arta-2-adulti-1-copil` (`partySlug` / `partyTypes` în `src/lib/cal.ts`; 9 tipuri). La o ședință plătită, Cal.com anunță programarea cu `paymentRequired` înainte de plată, așa că `CalBooking` nu mai duce la „Programarea e făcută” și lasă pasul de plată în calendar. După plată, Cal.com arată confirmarea lui în calendar (testat de Vali, 27 nov 2026). Stagiul de modelaj 1:1 a fost scos (Vali, 27 nov 2026). Pașii în `docs/deploy.md`, 7.4. În teste, Cal.com e înlocuit cu un script fals (`tests/e2e/booking.spec.ts`).
- Regulile de conținut de mai jos sunt și test (`tests/unit/content-rules.test.ts`).
- Headerele de securitate și CSP-ul (cu hash-uri per pagină) le scrie `scripts/csp.mjs` după build, în `out/_headers`.
- Publicarea: `docs/deploy.md`. Subagenți: Haiku pentru muncă mecanică, Sonnet pentru porturi după tipar, Opus pentru piesele grele.

**Lansat pe 29 nov 2026** pe https://avacreative.ro (`SITE_INDEXABLE` = `true` în GitHub: Google poate indexa, `robots.txt` trimite la sitemap; paginile de mulțumire rămân `noindex`).

### Înainte de lansare (lista lui Vali, 20 nov 2026)

Fiecare punct are și o verificare automată unde se poate:
1. CTA vizibil fără scroll;
2. meta title per pagină;
3. meta description per pagină;
4. imagine Open Graph;
5. set de favicon;
6. robots.txt;
7. sitemap.xml;
8. alt text pe fiecare imagine;
9. breakpoint-uri mobile;
10. ~~CTA lipit jos pe mobil~~: renunțat (Vali, 20 nov 2026: nu se potrivește cu eleganța site-ului; variantele sunt în „Arhivă: CTA lipit jos pe mobil”). Rămân butonul principal din hero (punctul 1) și meniul din pastilă;
11. stări de încărcare;
12. stări de eroare la formulare;
13. pagini de mulțumire;
14. banner de cookies doar dacă e nevoie (acum nu e: analytics fără cookies);
15. analytics instalat;
16. conținut real, fără `[placeholder]` (inclusiv sediul PFA; locul atelierelor rămâne fără adresă exactă);
17. imagini comprimate.

## Unelte

- MCP-ul AIDesigner e configurat în `.mcp.json` (trebuie conectat cu `/mcp` într-o sesiune nouă).

## Cum lucrăm

- Dezvoltatorul învață web development prin proiectul ăsta: explică pe scurt și simplu ce faci și de ce, definind termenii noi.
- Fă pașii mici și verificabili; după fiecare pagină, rulează build-ul și spune cum se poate vedea local.
- Nu adăuga librării sau servicii plătite fără să întrebi.
