# CFX Natives — web

A small Vue 3 app for browsing the native documentation in this repository.

## Run it

```bash
cd web
npm install
npm run dev
```

`npm run dev` first rebuilds `src/data/natives.json` from the Markdown files in
the repository root, then starts Vite. The generated JSON is ignored by git.

## Build

```bash
npm run build
```

The static site is written to `web/dist`. `vite.config.js` uses a relative base
and the router uses hash history, so the folder can be served from any path
(GitHub Pages included) without extra server rewrites.

Run `npm run data` on its own if you only want to regenerate the JSON index.

## How it works

- `scripts/build-natives.mjs` walks the `<NAMESPACE>/*.md` files, parses the
  frontmatter, C signature, hashes, parameters, return value and examples, and
  writes a single JSON document.
- `src/lib/search.js` builds a lightweight index once and ranks matches by
  name, hash, namespace and description.
- `src/views/HomeView.vue` is the searchable list; `src/views/NativeView.vue`
  opens a single native at `#/n/<NAMESPACE>/<File>` in a drawer that slides in
  from the right. The list stays mounted underneath, so search, filters,
  pagination and scroll position survive opening and closing the drawer. Close
  it with the X button, the backdrop, `Esc`, or the browser Back button.
- `src/lib/code.js` builds the Raw / Lua / C# / JS call snippets shown in the
  native drawer. The home page's **Show** control uses the same generator to
  replace descriptions with code in the result list. Documented examples are
  listed separately when available. The native heading and browser tab title
  also use the runtime identifier of the selected language.
