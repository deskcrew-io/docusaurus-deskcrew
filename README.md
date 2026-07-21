# @deskcrew/docusaurus-plugin

[![npm](https://img.shields.io/npm/v/@deskcrew/docusaurus-plugin?color=4f46e5&label=npm)](https://www.npmjs.com/package/@deskcrew/docusaurus-plugin)
[![license](https://img.shields.io/npm/l/@deskcrew/docusaurus-plugin?color=4f46e5)](./LICENSE)

<a href="https://www.producthunt.com/products/deskcrew?utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-deskcrew"><img src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1197215&theme=dark" alt="DeskCrew on Product Hunt" width="250" height="54" /></a>

Add the [DeskCrew](https://deskcrew.io) support widget (live chat, instant
answers from your help articles and a help center) to every page of your
Docusaurus site.

## Install

```bash
npm install @deskcrew/docusaurus-plugin
```

## Usage

Add the plugin to your `docusaurus.config.js` and pass your widget key:

```js
// docusaurus.config.js
module.exports = {
  // ...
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

Start or build your site and the chat launcher appears on every page.

## Options

| Option      | Type                | Required | Description                                        |
| ----------- | ------------------- | -------- | -------------------------------------------------- |
| `widgetKey` | `string`            | yes      | Your public key (`pub_…`).                         |
| `board`     | `string`            | no       | Board slug (lowercase letters, numbers, dashes).   |
| `color`     | `string`            | no       | Accent colour as a 6-digit hex value, e.g. `#4f46e5`. |
| `position`  | `'left' \| 'right'` | no       | Which side the launcher sits on.                   |
| `greeting`  | `string`            | no       | Greeting shown on the launcher.                    |

If `widgetKey` is missing or malformed the plugin prints a build-time warning
and adds nothing, your site still builds.

## How it works

The plugin appends a single `<script src="https://deskcrew.io/desk.js">` tag to
every page via the `injectHtmlTags` lifecycle (`postBodyTags`). `desk.js` reads
your settings from its `data-*` attributes and derives its API origin from its
own `src`, so there is nothing else to configure.

## No account yet?

[Create one free](https://deskcrew.io/signup), no card needed, then copy your
key from [Dashboard → Install](https://deskcrew.io/dashboard/install).

## License

MIT © DeskCrew · [deskcrew.io](https://deskcrew.io) · hello@deskcrew.io
