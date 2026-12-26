# Kyzen Labs website

Next.js site for [kyzenlabs.com](https://www.kyzenlabs.com). It follows the visitor's light or dark setting until they pick one with the switch in the header.
Visitors from Malaysia and Singapore open their local home page; `/?region=global` always shows the global one.

| Page | Address |
| --- | --- |
| Home | `/` |
| Malaysia, Singapore | `/my`, `/sg` |
| Services, and one page for each | `/services`, `/services/online-stores` and so on |
| FAQ | `/faq` |
| Book a call | `/book-a-call` |
| Business systems | `/business-systems` |
| About us | `/about` |
| Request a quote | `/contact` |
| Privacy policy (English and Bahasa Melayu) | `/privacy` |

## Run it

```sh
npm install
npm run dev       # pages only, with live reload
npm run preview   # the whole site as Cloudflare runs it, including the form
```

For the form to send, copy `.dev.vars.example` to `.dev.vars` and fill in the two Telegram values.

## Cloudflare Pages

The pages are built to plain files in `out/`. The parts that need a server are in `functions/`:
the form endpoint, and a small step that tells each page the visitor's country.

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `out` |
| Secrets | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` |

Connect the Git repository to a **Pages** project. If you add a page, also add its address to `public/_routes.json` and `app/sitemap.ts`.

## Quote requests in Telegram

1. In Telegram, message [@BotFather](https://t.me/BotFather), send `/newbot`, and copy the token it gives you.
2. Open your new bot and press Start. For a team, add the bot to a group and send `/start` there.
3. Open `https://api.telegram.org/bot<TOKEN>/getUpdates` in a browser and copy `chat.id`. Group ids start with a minus sign.
4. In the Cloudflare Pages project, open Settings, then Variables and Secrets, and add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` as secrets. Redeploy after changing them.

If Telegram can't be reached, the visitor is asked to try again and the reason is written to the server log.
Requests aren't stored anywhere else.

## Things you may want to edit

- `lib/site.ts`: company name and public email.
- `lib/services.ts`: every service, what's included and the questions. The pages, cards, FAQ and sitemap all follow it.
- `scripts/drawings.py`: the moving parts of the drawings, and the ones made for this site.
- `lib/quote.ts`: the services listed in the form and the budget bands.
- `app/my/page.tsx`, `app/sg/page.tsx`: local notes. Check the invoicing rules with LHDN and IRAS before each update.
- `app/privacy/content.tsx`: the privacy policy. Update both languages if the form, Telegram, hosting or cookies change.
- `app/globals.css`: brand colours for light and night, at the top.
