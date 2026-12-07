# VZZ Logistics — Next.js

Next.js 16 App Router, React 19, and TypeScript. The website preserves the supplied navy/gold branding and bilingual truck request flow, with real photography throughout. The original user-supplied logo is retained.

## Develop and build

```sh
npm ci
npm run dev
npm run typecheck
npm run build
npm start
```

Development and the production preview use http://localhost:4174. `next build` creates the static export in `out/`, which can be deployed on any static host. `.openai/hosting.json` retains the existing private Sites identity.

## Structure

- `app/`: App Router pages (`/` and `/fr/`), metadata and styles.
- `components/`: server-rendered layout plus client islands (header, form, materials).
- `lib/`: translations, contact config, and photo credits.
- `public/`: local photographs, original logo and font.

## Contact setup

The mockup email `contact@vzzlogistics.cm` is used at the user's request. WhatsApp is the primary contact path and uses the placeholder `+237 000 0000` in `lib/contact.ts`, which opens `https://wa.me/2370000000`. Replace that value when a real number is available.

The form validates required fields, phone formatting, and date, then prepares a reviewable email. Visitors must send the email from their own email app. No message is sent or stored on a server. Copying the request is available as an alternative. Availability is confirmed by the team.

Update email and WhatsApp in `lib/contact.ts`.

## Assets

All material, earthworks and truck images are real photographs. The hero uses a close-up of white HOWO trucks. The fleet image shows a white HOWO TX dump truck. These are reference photographs, not representations of VZZ-owned vehicles. Credits and license links are available from the website footer and in `PHOTO_CREDITS.md`.

The supplied logo is displayed through a CSS viewport. The footer displays the complete white mark cleanly on navy using CSS contrast and screen blending. No AI image generation was used for this update.

Inter is bundled under the SIL Open Font License; see `public/fonts/Inter-OFL.txt`. Images and fonts are served locally.

## Hosting

`.openai/hosting.json` identifies the existing private Sites project and serves `out` as static assets. The export can also be deployed on any static host supporting the Next.js static export format.
