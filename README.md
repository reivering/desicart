# The DesiCart

Website and request inbox for The DesiCart. Next.js, Tailwind and Payload CMS in one app, with an SQLite database.

## Run it

```sh
pnpm install
cp .env.example .env   # then set PAYLOAD_SECRET
pnpm dev               # http://localhost:3000
```

Open `/admin` and create the first account. **Do this straight after the first deployment, because whoever opens it first becomes the owner.**

`pnpm test` checks the form rules and the shipping sums. `pnpm typecheck` checks the types.

## What the team edits in /admin

- **Requests**: every inquiry, with its pictures, status and private notes.
- **Service pages**: text, questions, photos and galleries.
- **Client reviews**: hidden until "The client agreed to this being published" is ticked.
- **Contact details and announcement**: WhatsApp number, email, top line, homepage photos.
- **Shipping calculator**: courier rates and exchange rates.
- **Policies**.

## Before launch

1. Add the WhatsApp number. Until then every chat button opens Instagram messages.
2. Replace the sample shipping and exchange rates, then tick "These are our real courier rates".
3. Replace the stock photos with The DesiCart's own.
4. Add real reviews.
5. Finish the policies, then tick "These policies are final".
6. Fill in the SMTP and `TEAM_EMAIL` settings in `.env`. Without them requests are saved but nobody is emailed.

## Deploy

It needs a Node server with a disk that survives restarts (a VPS, for example). Serverless hosts such as Vercel lose the database and the pictures.

```sh
pnpm install && pnpm build && pnpm start
```

- Set `SITE_URL` to the public address and run behind an HTTPS proxy that sets `X-Forwarded-For`.
- The proxy must allow request bodies of about 100 MB (`client_max_body_size 105m` in nginx).
- **Back up the `data/` folder.** It holds the database, website photos and customers' pictures.
- After changing `src/collections.ts`, run `pnpm payload migrate:create` and commit the result. Production applies it on start.

## Stock photos

All from [Pexels](https://www.pexels.com/license/), free for commercial use. They stand in until the client's photos arrive, and must not be presented as client work.

- `hero-bride`: https://www.pexels.com/photo/14847768/
- `hero-groom`: https://www.pexels.com/photo/11748430/
- `bridal`: https://www.pexels.com/photo/12791959/
- `bridal-hands`: https://www.pexels.com/photo/28210873/
- `bridal-red`: https://www.pexels.com/photo/12792004/
- `bridal-pastel`: https://www.pexels.com/photo/40195823/
- `groom`: https://www.pexels.com/photo/28292993/
- `groom-turban`: https://www.pexels.com/photo/12999441/
- `groom-khussa`: https://www.pexels.com/photo/27164016/
- `personal`: https://www.pexels.com/photo/20690516/
- `personal-blue`: https://www.pexels.com/photo/20777203/
- `personal-mint`: https://www.pexels.com/photo/25184999/
- `personal-gold`: https://www.pexels.com/photo/25730395/
- `personal-burgundy`: https://www.pexels.com/photo/34933702/
- `personal-dupatta`: https://www.pexels.com/photo/25288453/
- `fabrics`: https://www.pexels.com/photo/19191099/
- `merchant`: https://www.pexels.com/photo/40841168/
- `tailor`: https://www.pexels.com/photo/30902518/
- `gift`: https://www.pexels.com/photo/5486829/
- `gift-flowers`: https://www.pexels.com/photo/36431075/
- `gift-parcel`: https://www.pexels.com/photo/6831673/
- `gift-bouquet`: https://www.pexels.com/photo/40553643/
- `events`: https://www.pexels.com/photo/39820645/
- `events-table`: https://www.pexels.com/photo/27221336/
- `events-dinner`: https://www.pexels.com/photo/38542623/
- `decor-mehndi`: https://www.pexels.com/photo/34303528/
- `decor-marigold`: https://www.pexels.com/photo/37331172/
- `decor-rug`: https://www.pexels.com/photo/34887543/
- `decor-lantern`: https://www.pexels.com/photo/31854095/
- `stay`: https://www.pexels.com/photo/35108391/
- `stay-lahore`: https://www.pexels.com/photo/12912453/
- `stay-room`: https://www.pexels.com/photo/33197278/
- `yacht`: https://www.pexels.com/photo/18681299/
- `yacht-side`: https://www.pexels.com/photo/18681297/
- `yacht-deck`: https://www.pexels.com/photo/6752176/
