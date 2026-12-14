# Cyrell&Co Inc.

A responsive accounting firm website for Davao City, Philippines. It includes six service pages, three printable guides with checklists, FAQs, and a consultation request form.

## Run locally

Use Node.js 24 LTS and npm. Install from the lockfile and run the development server.

```sh
npm ci
npm run dev
```

The default address is [localhost on port 3000](http://localhost:3000). For checks and a production build, run the following commands.

```sh
npm test
npm run check
npm run build
npm start
```

## Publish

Deploy to a Node host with HTTPS and a persistent disk. The Astro Node adapter serves the prebuilt pages and the consultation API together at the domain root. A static host such as GitHub Pages cannot run this API.

- Build with `npm ci && npm run build` and start with `npm start`.
- Set `HOST=0.0.0.0` for a network-facing deployment and use the host's `PORT`.
- Set `INQUIRY_DIR` to a private, writable directory on the persistent disk outside the public web root. It defaults to `./data` relative to the server working directory. Use one server instance for this SQLite setup.
- Set environment variables in the hosting dashboard or shell. Keep secrets and databases out of Git, `public/`, and `dist/client/`.

## Handling consultation requests

The form sends a request for follow-up. The firm and client confirm an appointment by email. Each accepted request gets a reference after being written to SQLite. The site has no public endpoint for reading requests.

Run `npm run inquiries` in a private terminal on the server with the same working directory and `INQUIRY_DIR` to review requests. Times are shown in Philippine time. The command prints personal information, so keep its output private. Records older than 90 days are removed on the next save or review. This cleanup does not cover backups or email.

### Optional email notifications

Set both runtime variables to enable alerts to the contact address in [firm.ts](src/data/firm.ts).

| Variable | Value |
| --- | --- |
| `SMTP_URL` | A TLS SMTP connection URL from your provider, such as `smtps://USER:PASSWORD@smtp.example.org:465`. URL-encode the credentials. |
| `SMTP_FROM` | A sender address verified by your mail provider. |

Without these variables, check the private inbox with `npm run inquiries`. If a notification fails, the server logs the reference and retains the request. Test delivery with a sample request after configuring the sender.

## Content

- Update [firm details and service descriptions](src/data/firm.ts), [guides](src/data/guides.ts), and [homepage copy](src/pages/index.astro) before launch.
- Review the services, privacy notice, retention period, and consultation arrangements against the firm's actual practices.
- The photographs are AI-generated illustrations. Replace them in [public/images](public/images) to show the actual office or team.
- DM Sans and Newsreader are self-hosted via Fontsource. Icons come from Lucide. The site uses no third-party tracking scripts.
