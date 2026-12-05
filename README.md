# GuatCloud

Bilingual Next.js site for GuatCloud’s AWS and DevOps consulting practice.

```sh
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` before releasing changes.

## Contact form

Set these server-side environment variables in the hosting environment or in `.env.local` for local testing.

- `RESEND_API_KEY` is the key used to send messages through Resend.
- `CONTACT_FROM_EMAIL` is a sender on a domain verified in Resend, such as `GuatCloud <contact@guatcloud.com>`.

The form sends inquiries to `hello@guatcloud.com`. The visitor’s email is used as the reply-to address. The form reports success after Resend accepts the message. If sending is unavailable, it displays the direct email address.

`NEXT_PUBLIC_SITE_URL` sets the public origin for metadata and defaults to `https://guatcloud.com`. `NEXT_PUBLIC_GA_ID` enables Google Analytics when set.
