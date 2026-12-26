# Ephantus Dume website with publisher dashboard

## Files
- `index.html` — public homepage, searchable/filterable article list
- `article.html` — individual article reader
- `articles.js` — article content database
- `styles.css` — shared editorial styling for the homepage and article pages
- `favicon.svg` — lightweight site icon
- `admin.html` — browser-based publisher dashboard

## Publishing setup (one time)
The dashboard is designed to publish new articles by committing an updated `articles.js` file to your GitHub Pages repository.

1. Create a public GitHub repository (example: `ephantus-dume-site`).
2. Upload `index.html`, `article.html`, `articles.js`, and `admin.html` to the repository root.
3. Enable GitHub Pages in Settings → Pages, using the `main` branch and `/ (root)`.
4. Open your published site, then go to `/admin.html`.
5. In the dashboard, enter your GitHub username, repository name and branch (`main`).
6. Create a GitHub fine-grained personal access token limited to that repository, with Repository permissions → Contents → Read and write. Paste it into the dashboard and click Connect.

## Publishing an article
1. Open `/admin.html`.
2. Connect to the repository.
3. Fill in headline, category, date, short introduction and article body.
4. Use a blank line between paragraphs.
5. Click Publish article. The dashboard updates `articles.js` in your repository. GitHub Pages will refresh the public site after its deployment finishes.

## Security and limitations
- This is a lightweight publishing dashboard for a single site owner, not a full multi-user CMS.
- The token is not stored in localStorage or written into website files; it stays in the active browser tab's memory. Close the tab to clear it.
- Use a fine-grained token restricted to this one repository and Contents read/write only. Revoke it when no longer needed.
- Do not share the token or use a broad classic token.
- The public website and admin page are static files. Anyone who knows `/admin.html` can see the login form, but cannot publish without a valid token.
- GitHub Pages deployment can take a few minutes after a commit.
