# BOLDTAKE / Three Worlds

Vercel builds the site from the repository's `app` root with `bun scripts/build-site.mjs`. Only `dist/` is served. Run the same command locally from `app` before serving that directory. The original TanStack project and the vendored libraries remain available for rollback. Its existing `bun run typecheck` and `bun run build` are independent checks.

* Homepage, client code, prebuilt assets and the portfolio data live in `site/public/`. Edit `works.js` together with the categories and service references in `site/qa/build-pages.cjs`. The build regenerates work pages, service pages and the video sitemap. Supply real upload dates only.
* The production title, summary, contacts and offer schema come from `src/studio-offers.ts`. Keep them consistent with the visible pricing and contacts in `site/public/studio.js` and `index.html`.
* Three.js source is in `site/sculpt/`. Inside `site/`, run `sh sculpt/build.sh` after editing it and commit the resulting `public/space.js`. The deployment uses the checked-in bundle.
* Vercel previews use noindex and a closed robots file. Production uses https://boldtake.studio/ as canonical. The isolated Three Worlds test site is a different project with separate deployment settings.
