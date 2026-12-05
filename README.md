<!-- deskcrew-header:start -->
<p align="center">
  <a href="https://deskcrew.io"><img src="https://deskcrew.io/logo.png" alt="DeskCrew" width="96" height="96"></a>
</p>

<h1 align="center">@deskcrew/docusaurus-plugin</h1>

<p align="center"><b>Docusaurus plugin for AI live chat, help center and ticketing. Add the DeskCrew support widget so readers get answers without leaving your docs. Docusaurus 2 and 3. Free plan.</b></p>

<p align="center">
  <a href="https://deskcrew.io"><b>Website</b></a> •
  <a href="https://deskcrew.io/integrations"><b>Integrations</b></a> •
  <a href="https://deskcrew.io/agents"><b>For agents</b></a> •
  <a href="https://deskcrew.io/signup"><b>Sign up</b></a>
</p>

<p align="center">
  <a href="https://github.com/deskcrew-io/docusaurus-deskcrew/stargazers"><img src="https://img.shields.io/github/stars/deskcrew-io/docusaurus-deskcrew?style=flat&logo=github&label=Stars&color=ffd33d" alt="GitHub stars"></a>
  <a href="https://github.com/deskcrew-io/docusaurus-deskcrew"><img src="https://img.shields.io/github/license/deskcrew-io/docusaurus-deskcrew?style=flat&label=License&color=e3a82b" alt="License"></a>
</p>

<p align="center">
  <a href="https://deskcrew.io"><img src="https://img.shields.io/badge/Visit_our_website-6366F1?style=for-the-badge&logoColor=white" alt="Visit our website"></a>
  <a href="https://discord.gg/hdWZgrYDqB"><img src="https://img.shields.io/badge/Join_our_Discord-5865F2?style=for-the-badge&logoColor=white&logo=discord" alt="Join our Discord"></a>
  <a href="https://x.com/getdeskcrew"><img src="https://img.shields.io/badge/Follow_%40getdeskcrew-000000?style=for-the-badge&logoColor=white&logo=x" alt="Follow @getdeskcrew"></a>
  <a href="https://whop.com/deskcrew/"><img src="https://img.shields.io/badge/Join_us_on_Whop-FF6243?style=for-the-badge&logoColor=white" alt="Join us on Whop"></a>
  <a href="https://www.tiktok.com/@deskcrew"><img src="https://img.shields.io/badge/Follow_on_TikTok-111111?style=for-the-badge&logoColor=white&logo=tiktok" alt="Follow on TikTok"></a>
  <a href="https://www.instagram.com/costnerner/"><img src="https://img.shields.io/badge/Follow_on_Instagram-E4405F?style=for-the-badge&logoColor=white&logo=instagram" alt="Follow on Instagram"></a>
  <a href="https://www.youtube.com/channel/UCW7g7TLiUbnK8zWF513ckFA"><img src="https://img.shields.io/badge/Watch_on_YouTube-FF0000?style=for-the-badge&logoColor=white&logo=youtube" alt="Watch on YouTube"></a>
</p>

<p align="center">
  <a href="https://github.com/deskcrew-io/docusaurus-deskcrew"><img src="https://deskcrew.io/packages/deskcrew-star.gif" alt="Find DeskCrew useful? Star this repository. One click helps other small teams find us." width="640"></a>
</p>
<!-- deskcrew-header:end -->

[![npm](https://img.shields.io/npm/v/@deskcrew/docusaurus-plugin?color=4f46e5&label=npm)](https://www.npmjs.com/package/@deskcrew/docusaurus-plugin)
[![license](https://img.shields.io/npm/l/@deskcrew/docusaurus-plugin?color=4f46e5)](./LICENSE)

<a href="https://www.producthunt.com/products/deskcrew?utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-deskcrew"><img src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1197215&theme=dark" alt="DeskCrew on Product Hunt" width="250" height="54" /></a>

**Add AI live chat, a help center and ticketing to any Docusaurus site in about two minutes, free, with no credit card.** `@deskcrew/docusaurus-plugin` is the official [DeskCrew](https://deskcrew.io) plugin: one entry in `docusaurus.config.js` puts a support widget on every docs page, answers reader questions from your own help articles, and turns anything it cannot answer into a real support ticket.

Documentation sites get the most out of this: readers who cannot find an answer in the docs usually leave. The widget catches that moment, answers from your knowledge base, and files a ticket when it cannot.

[![The DeskCrew AI support widget opening on a Docusaurus documentation site and answering a reader question from the knowledge base](https://deskcrew.b-cdn.net/plugins/docusaurus-demo.gif)](https://deskcrew.b-cdn.net/plugins/docusaurus-demo.mp4)

<sub>The widget running on a Docusaurus site. <a href="https://deskcrew.b-cdn.net/plugins/docusaurus-demo.mp4">Watch the full quality video</a>.</sub>

## Install

```bash
npm install @deskcrew/docusaurus-plugin
```

```js
// docusaurus.config.js
module.exports = {
  plugins: [
    [
      '@deskcrew/docusaurus-plugin',
      {
        widgetKey: 'pub_xxxxxxxx', // required, from Dashboard → Install
        // board: 'your-workspace', // optional
        // color: '#4f46e5',        // optional accent colour
        // position: 'right',       // optional: 'left' | 'right'
        // greeting: 'Hi! How can we help?', // optional
      },
    ],
  ],
}
```

Start or build your site and the chat launcher appears on every page. No account yet? [Create one free](https://deskcrew.io/signup), then copy your key from [Dashboard → Install](https://deskcrew.io/dashboard/install).

## What you get

- **AI answers grounded in your own help articles.** The assistant only answers from the knowledge base you publish, so it cannot invent product facts.
- **A human approves before anything sends.** Every AI draft waits in an approval queue. Nothing reaches a reader unreviewed.
- **Every conversation becomes a ticket.** Widget chats, emails and board posts land in one dashboard with full history.
- **Readers who leave still get answered.** Leave an email address and the reply arrives by email.
- **Free plan, no card.** Chat widget, public knowledge base and ticketing are included on the free plan.

## Options

| Option      | Type                | Required | Description                                           |
| ----------- | ------------------- | -------- | ----------------------------------------------------- |
| `widgetKey` | `string`            | yes      | Your public key (`pub_…`).                            |
| `board`     | `string`            | no       | Board slug (lowercase letters, numbers, dashes).      |
| `color`     | `string`            | no       | Accent colour as a 6-digit hex value, e.g. `#4f46e5`. |
| `position`  | `'left' \| 'right'` | no       | Which side the launcher sits on.                      |
| `greeting`  | `string`            | no       | Greeting shown on the launcher.                       |

If `widgetKey` is missing or malformed the plugin prints a build-time warning and adds nothing. Your site still builds.

## How it works

The plugin appends a single `<script src="https://deskcrew.io/desk.js">` tag to every page via the `injectHtmlTags` lifecycle (`postBodyTags`). The widget renders inside a Shadow DOM, so it cannot inherit or leak your theme's CSS. `desk.js` reads your settings from its `data-*` attributes and derives its API origin from its own `src`, so there is nothing else to configure.

Docusaurus compatibility: works with Docusaurus 2 and later, including v3, with both the classic preset and custom themes.

## How it compares

| | DeskCrew | Intercom | Crisp | Tidio |
| --- | --- | --- | --- | --- |
| Free plan with AI answers | Yes | No | Limited | Limited |
| Human approves AI replies | Yes, built in | No | No | No |
| Official Docusaurus plugin | Yes | No | No | No |
| Public knowledge base included | Yes | Paid add-on | Paid tier | Paid tier |
| Credit card to start | No | Yes | No | No |

## FAQ

### How do I add live chat to a Docusaurus site?
Install `@deskcrew/docusaurus-plugin`, add it to `plugins` in `docusaurus.config.js` with your public widget key, and restart. The launcher appears on every page.

### Is it free?
Yes. The free plan includes the chat widget, a public knowledge base and ticketing, with no credit card. Paid plans add higher AI allowances and team features. See [pricing](https://deskcrew.io/pricing).

### Does it work with Docusaurus v3?
Yes. It supports Docusaurus 2 and later, with the classic preset or a custom theme.

### Will it clash with my theme or dark mode?
No. The widget renders in a Shadow DOM, so your theme's CSS cannot leak into it and it cannot restyle your site.

### Does the AI answer from my docs?
It answers from the knowledge base you publish in DeskCrew. When it has no grounded answer it escalates to a human instead of guessing, and every draft reply requires human approval before sending.

### Does it slow the docs down?
The plugin adds one deferred script tag. Nothing renders until the reader opens the launcher.

## Links

- Docusaurus integration page: https://deskcrew.io/integrations/docusaurus
- All integrations: https://deskcrew.io/integrations
- Pricing: https://deskcrew.io/pricing
- Start free: https://deskcrew.io/signup

## License

MIT © DeskCrew · [deskcrew.io](https://deskcrew.io) · hello@deskcrew.io

_Updated July 2026._
