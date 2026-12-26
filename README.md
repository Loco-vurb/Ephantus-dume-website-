# Ephantus Dume website and publisher

This is a static GitHub Pages website with a private, browser-based publishing dashboard. The existing homepage, search, category filter, About and Contact sections, seven article records, and their article URLs are retained.

## Publishing architecture

- `admin.html` is the writing dashboard. It uses a fine-grained GitHub token entered by the publisher and held in the active tab's memory only.
- The dashboard creates a single Git commit containing `articles.js`, the generated individual article page, the updated `sitemap.xml`, and an optimized WebP cover image when one is selected.
- GitHub Pages is already configured to build from the `main` branch root. A successful commit automatically starts the GitHub Pages deployment.
- `.github/workflows/validate-site.yml` runs the focused publisher tests and checks that the committed article pages and sitemap match `articles.js`.
- Drafts are private to the browser/device where they are saved. They are stored in that browser's local storage and are never committed, uploaded, or included in the public site. Drafts do not sync between devices.

There is no server-side credential store or paid publishing service. A static website cannot securely conceal a server credential or perform a confidential OAuth exchange. Use a dedicated fine-grained personal access token limited to this repository, grant only **Contents: Read and write**, set an expiry, and never save it in a public/shared device. The dashboard does not store the token in local storage or send it anywhere except GitHub's API. Disconnect or close the tab to clear the in-memory token; revoke it in GitHub settings if it is lost or exposed.

## Publish from a phone or computer

1. On GitHub, create a fine-grained personal access token. Restrict it to `loco-vurb/Ephantus-dume-website-`, grant **Repository permissions → Contents → Read and write**, and set an expiry.
2. Open the website's `/admin.html` page in your browser. On Android, open Chrome and visit `https://loco-vurb.github.io/Ephantus-dume-website-/admin.html`.
3. Paste the token into the dashboard and tap **Connect and load articles**.
4. Enter the title, optional subtitle, category, publication date, short introduction, and article text. Leave a blank line between paragraphs.
5. Optionally choose a cover photo. The browser resizes it and converts it to WebP before it is sent to the repository.
6. Tap **Preview article** to review the page. Tap **Save draft on this device** to keep an unpublished, private draft, or **Publish article** to make one atomic repository commit.
7. The publish confirmation appears in the dashboard. GitHub Pages deploys the new version from `main`; allow its deployment to finish before sharing the new link.
8. Use **Disconnect and clear token** when finished. Drafts can be reopened from the same browser's Drafts panel. Published stories can be edited or unpublished in the dashboard.

## Local development and checks

Run the built-in checks with Node.js 20 or newer:

```sh
node --test tests/*.test.js
node scripts/build-site.mjs --check
```

To regenerate the individual article pages and sitemap after changing `articles.js`:

```sh
node scripts/build-site.mjs
```
