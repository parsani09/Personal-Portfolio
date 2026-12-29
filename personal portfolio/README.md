# Irshad Parsani — Developer Portfolio

A responsive portfolio built with Next.js, React, and TypeScript.

## Run locally

Install [Node.js](https://nodejs.org/) 20.9 or newer. Node.js 22 is a good choice for local development and hosting. After installing Node.js, fully restart VS Code so its terminal reloads the updated PATH.

Open the project folder in VS Code, open **Terminal → New Terminal**, and run:

```sh
node --version
npm --version
npm ci
npm run dev
```

Open `http://localhost:3000`. In PowerShell, if the `npm` command is blocked by the script execution policy, use `npm.cmd` instead (for example, `npm.cmd ci`). In Command Prompt, use `npm` as usual.

To verify a deployment build locally:

```sh
npm run build
```

## Deploy

Push the project to a Git repository, then import it into Vercel or Netlify. Set the project root to the repository root and use `npm run build` as the build command. Let the platform detect Next.js; leave the publish/output directory unset.

The contact form sends email through Resend. Configure `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in the hosting provider's environment settings; optionally set `CONTACT_EMAIL` and `NEXT_PUBLIC_SITE_URL` as shown in `.env.example`. Do not commit real secrets or put them in `NEXT_PUBLIC_` variables.

## Project content

Update the portfolio content in `components/portfolio.tsx`. The profile image is in `public/images/irshad.jpeg`. Project cards are examples; add real project links only when available.
