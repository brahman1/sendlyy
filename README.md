# Sendlyy

Send files between two devices straight from the browser: phone to computer, computer to phone, or computer to computer. No app to install, no account, no upload to a cloud.

**Try it: [sendlyy.net](https://sendlyy.net)**

![Sendlyy home page showing a QR code to connect a second device](docs/screenshot-home.jpg)

## How it works

1. Open [sendlyy.net](https://sendlyy.net) on the first device. It shows a QR code and a 6-digit code.
2. Scan the QR code with the second device, or open the site there and type the code.
3. Pick files on either device. They travel directly between the two browsers over WebRTC.

The server only introduces the two browsers to each other (signalling). File contents never pass through it and are never stored.

## Features

- **Two-way**: once connected, either device can send files or text to the other.
- **Large files**: files of 32 MB and more are written to disk as they arrive instead of being held in memory.
- **Batches**: dozens of photos at once, with a "download all" ZIP up to 300 MB.
- **Text and clipboard**: type or paste a link, a note or a screenshot to send it.
- **Approval for typed codes**: a device that scans the QR code connects at once; a device that only typed the 6-digit code must be approved on the first device.
- **9 languages**: French, English, Spanish, German, Portuguese, Italian, Chinese, Japanese, Arabic (right-to-left).
- **Installable** as a web app on phones and computers.

## Limits

- **No relay server.** Sendlyy uses STUN only, on purpose: nothing is ever routed through a third party. If the two devices cannot reach each other directly (some guest Wi-Fi, VPNs, mobile data), the transfer cannot start and the page explains what to try.
- **Sessions last 15 minutes**, then a new code is issued.
- **Both pages must stay open** until the transfer ends. An interrupted file is sent again from the start.
- Tested mainly on Chrome and Chromium browsers.

## Privacy

- Files and text go from one browser to the other, encrypted in transit by WebRTC (DTLS).
- No account, no advertising cookies.
- To find a direct route, each browser asks a public STUN server (Google's) for its own network address. That request carries no file data.
- The server keeps anonymous daily counters (sessions created, transfers succeeded or failed, by language). No IP address, file name or file size is recorded. The site also loads Cloudflare Web Analytics.

## Architecture

| Part | Role |
|---|---|
| `worker/index.js` | Cloudflare Worker: routes, security headers, rate limits, and two Durable Objects (`Room` for signalling, `Stats` for counters) |
| `public/app.html` | The page that shows the QR code and receives |
| `public/sender.html` | The page opened by the second device |
| `public/send-engine.js`, `public/receive-engine.js` | File transfer over a WebRTC data channel (chunking, back-pressure, acknowledgements) |
| `seo-pages.js`, `seo-guides/` | Guides and static pages, pre-rendered in 9 languages at build time |
| `server.js` | Local Node/Express mirror of the Worker, for development and tests |
| `mobile/` | Capacitor app for iOS and Android (see [docs/mobile-app.md](docs/mobile-app.md)) |

Production runs entirely on the Cloudflare Workers free plan: static assets plus Durable Objects.

## Run it locally

```bash
npm install
node server.js
# open http://localhost:3000
```

To run the real Worker locally:

```bash
npm run dev:cloudflare
```

## Tests

```bash
npm test
```

This checks the guide content and SEO signals, builds the site, exercises the Worker (routes, WebSocket relay, rate limits), and drives a real browser through a two-way transfer, comparing SHA-256 hashes on arrival. The transfer test needs Chrome or Edge installed and is skipped otherwise.

## Deploy your own

```bash
npx wrangler login
npm run deploy:cloudflare
```

Change the domain in `wrangler.jsonc` first. Details: [docs/cloudflare-deployment.md](docs/cloudflare-deployment.md) (in French).

## Contributing

Issues and pull requests are welcome, in English or French. Please run `npm test` before opening a pull request.

## License

[MIT](LICENSE). The bundled Inter font is under the SIL Open Font License (`public/fonts/OFL.txt`).
