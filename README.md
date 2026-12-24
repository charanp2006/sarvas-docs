# SARVAS Docs

The public guides are static HTML. The build reads Markdown from `content/` and writes the site to `dist/`. Search runs in the browser. Readers need no SARVAS session.

## Run locally

Use Node.js 22 or newer. From this directory, run

```sh
npm ci
npm start
```

Open http://127.0.0.1:4173 and restart after edits. To preview offline, run `npm run build` once and open the root `index.html` with JavaScript enabled. Use the local server to test clean URLs, redirects, headers, the 404 page and reading without JavaScript.

## Change a guide

1. Edit a Markdown file, or copy one and change its metadata. Use one line per field. Set `updated` to the last review date in YYYY-MM-DD format. Include common search phrases in `aliases`.
2. Use `##` headings with unique names. The template supplies the page title. Link to public paths such as `/ask#read-a-citation`. Keep examples free of credentials and private data.
3. A new guide can start with `status: draft`. To publish, set `status: published`, add its slug to the navigation order in `scripts/content.js`, and update the expected page counts in the tests. For new app shortcuts, update the SARVAS redirect list and its tests.
4. For an illustration, review the screenshot, put it in `assets/`, and add its filename and pixel dimensions to `screenshots` in `scripts/content.js`. Use `![Descriptive alternative](filename.png)`. The current examples show the SARVAS UI with synthetic data.
5. Check the built article, its links and local search. Changes to the shared layout belong in `templates/page.html`, `styles/site.css` and `scripts/site.js`.

## Keep the docs aligned with SARVAS

When a feature, workflow, URL, product name or visual branding is added or changed on `https://www.sarvas.tech`, update the corresponding public guide and shared layout in this repository in the same change when possible. Review the live app and `docs.sarvas.tech` for:

- new or renamed features and settings
- changed navigation, actions or redirect targets
- supported authentication and GitHub workflows
- API routes and billing behavior
- self-hosted deployment requirements
- footer, product branding and external links

Document only user-visible behavior and verified public endpoints. Preserve synthetic screenshots and redact credentials, private repository names and account data. Add or update the guide's `updated` date, navigation, search aliases and tests when applicable.

## Verify before merging

```sh
npm test
npx playwright install chromium
npm run test:browser
```

On Windows you can use an installed Edge browser by setting `$env:BROWSER_PATH='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'` in PowerShell before the browser command.

The GitHub Actions job `docs` runs the build, internal link and content checks, Playwright and automated accessibility checks. Require it in branch settings if merges should depend on it. Also test keyboard navigation, zoom, screen reader output and real device behavior. Review instructions against a test repository before release.

## Release

1. Import this repository at its root in Vercel. Install development dependencies during the build. The included configuration selects `npm run build`, output `dist`, extensionless URLs and response headers. Publish only the output directory. Local planning files under `docs/` stay private.
2. Attach `docs.sarvas.tech` and verify DNS and TLS. For another domain set `DOCS_ORIGIN` to its HTTPS origin without a trailing slash before building. Vercel previews use noindex. Set `DOCS_NOINDEX=1` for other staging builds. Restrict access separately if a preview is confidential.
3. Test direct visits to `/`, `/ask#read-a-citation`, `/self-hosting/docker` and an unknown path. Check the app and issue links, a search, and the domain in `sitemap.xml`. The site includes no ad or analytics scripts.
4. After the site is reachable, deploy the matching SARVAS UI and backend with `SARVAS_DOCS_URL=https://docs.sarvas.tech` and restart the app. An explicit `web.docsUrl` overrides the environment value. Verify the public and signed-in links and `/docs/quickstart`. To disable the integration, clear both settings and restart. Roll back the docs independently by restoring the last working static deployment.
