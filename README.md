# Christian Urcuqui · CyberAI portfolio

A static, single-page portfolio for [urcuqui.github.io](https://urcuqui.github.io/). The source of truth is `index.html`. No build step, client framework, analytics, API keys or form service is required.

## Local development

From the repository root, start a loopback-only server with Python 3.

```sh
python3 -m http.server 8872 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:8872/). Refresh after edits. Stop the server with Ctrl+C. An HTTP server lets the browser load local fonts and SVG masks under the page’s content security policy.

- Edit page copy, anchor targets, social metadata and JSON-LD together in `index.html`. Keep the order of the eight navigation links aligned with the eight top-level sections.
- Edit responsive rules, type, colours and the portrait treatment in `css/index.css`. The portrait outline in HTML fits the original 400 × 400 image.
- Edit menu, terminal, filter and navigation behaviour in `js/nav.js`. Filter buttons use `data-filter` values matched against space-separated `data-topic` values. The initial “all” button goes first in each group.
- Keep project illustrations, covers and event photos local. Include dimensions and meaningful alternatives for informative images. Update the evidence notes in [REVIEW.md](REVIEW.md) when changing public claims.
- The sitemap contains the one canonical document. Section fragments are links within that document.

## Optional checks

Keep the local server running. In another shell from the same directory, use Node.js, npm and an installed Chrome browser. The following commands install the test dependencies in a disposable directory outside this repository.

```sh
QA_DIR="$(mktemp -d)"
npm install --prefix "$QA_DIR" --no-fund --no-audit playwright@1.66.1 axe-core@4.14.1 html-validate@11.30.0
node --check js/nav.js
"$QA_DIR/node_modules/.bin/html-validate" index.html
NODE_PATH="$QA_DIR/node_modules" node _review/check.cjs
```

The check refreshes PNGs in `_review/`, exercises keyboard navigation and filters, decodes the images, runs axe in two page states, tests with scripting disabled and checks small and large viewports. It does not send email or follow external links. When adding content, update expected counts and filters in the check. For manual review, follow the links in [the validation report](REVIEW.md).

## GitHub Pages

These changes are pending approval on `feature/cyberai-portfolio-v2`. Keep that branch local during review. After explicit publication approval, verify the repository's existing **Settings → Pages** publishing source. For branch-based publishing, use the approved production branch and its root folder, which contains `index.html`. Follow the repository’s approved merge and release process. Pushing to a configured publishing source may deploy automatically. No workflow or Pages settings change is needed for this static layout.

After release, verify the Pages deployment status, HTTPS home page, deep links, local assets, `robots.txt` and `sitemap.xml`. See [GitHub’s publishing source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
