# The Negotiator

An Angular starter for a client side negotiation and representation service. The first screen includes a responsive services site with a scrollable service carousel, a savings fee estimator, and a consultation enquiry form.

## Run locally

```sh
npm install
npm start
```

Open the local URL printed by Angular CLI (normally `http://localhost:4200`).

## Enquiry email delivery

The contact form posts to `api/contact.js`, a Vercel Function. The function validates the fields and emails the enquiry through Resend; it does not store submissions in a database.

1. Create a Resend account and verify a domain you can send from.
2. Add the values shown in `.env.example` to **Vercel → Project Settings → Environment Variables**. Use a real destination address for `LEADS_TO_EMAIL` and a sender address on the verified domain for `RESEND_FROM_EMAIL`.
3. Add `RESEND_API_KEY` as a server-only environment variable. Never add it to Angular code or a `VITE_`/`NG_APP_` variable.
4. Redeploy the Vercel project after setting the variables.

To run the Vercel Function locally, link the project with the Vercel CLI, add the variables to the local Vercel environment, then run `npx vercel dev`. Angular's `ng serve` alone does not run the `/api` function.

The form currently emails enquiries but does not keep a durable database record or send an automatic acknowledgement to the visitor. Add storage, retention rules, and appropriate spam/rate limiting before using it for sensitive or high-volume enquiries.

## Current prototype behavior

- The estimator uses a sample 20% fee against the difference between the starting and negotiated prices. This is illustrative and should be configured to match each agreed engagement.
- Service descriptions and footer language are starter copy, not legal or regulatory review.
