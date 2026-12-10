# El Mehdi El Mouate — Interactive Portfolio

A personal portfolio based on the 3D keyboard, section transitions, motion system, and interactive details in [Naresh Khatri’s open-source 3D portfolio](https://github.com/Naresh-Khatri/3d-portfolio). Portfolio content, projects, social links, and contact information have been replaced with El Mehdi’s.

## Requirements

- Node.js 20.9 or newer
- npm

## Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js, normally `http://localhost:3000`.

The contact form sends through Resend to the address in `src/data/config.ts`. To enable delivery, verify a sender domain in Resend, then set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in `.env.local` and in the Vercel project's Environment Variables. Replies to form submissions go to the sender's email. Without those Resend settings, the contact page still offers direct email. Optional realtime visitor features remain off unless `NEXT_PUBLIC_WS_URL` points to a compatible server.

## Deploy on Vercel

The app uses Next.js and deploys with `npm run build`. Set the project Node.js version to 22.x. For contact email delivery, add the two Resend variables above to the Production environment and redeploy.

## Commands

```bash
npm run build
npm start
npm run typecheck
```

## Personalization

- `src/data/config.ts`: name, email, site URL, and profiles.
- `src/data/constants.ts`: interactive keyboard skills and engineering focus cards.
- `src/data/projects.tsx`: project previews, technology stacks, and detail dialogs.
- `public/assets/projects-screenshots/`: portfolio-owned project previews.

The portfolio uses the MIT-licensed source design. Its original copyright and license notice are retained in `LICENSE`.
