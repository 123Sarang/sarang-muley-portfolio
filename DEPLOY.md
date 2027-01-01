# Deploy this portfolio to Cloudflare Pages

This site is static HTML/CSS/JavaScript with no build step. Connecting GitHub to Pages gives you a real deployment workflow to describe accurately on your CV after it is live.

## Before you begin

- Push this repository to a public GitHub repository (recommended for portfolio source).
- Sign in to Cloudflare and open **Workers & Pages → Create application → Pages → Connect to Git**. Cloudflare's UI labels may change slightly.
- Authorize Cloudflare to read this portfolio repository only. Do not grant unrelated account access if the GitHub consent screen offers narrower repository permissions.

## Create the Pages project

1. Select the `sarang-muley-portfolio` repository and continue.
2. Set **Production branch** to `main`.
3. Choose **None** for the framework preset.
4. Leave the **Build command** empty (the site requires no compilation).
5. Set **Build output directory** to `public`.
6. Leave root directory as `/`.
7. Select **Save and Deploy**.
8. Wait for the first deployment to complete. Cloudflare will provide a public address similar to `https://<project-name>.pages.dev`. The exact subdomain depends on availability—use the URL shown in the dashboard.
9. Open the deployed URL on desktop and mobile. Test navigation, LinkedIn/GitHub links, and project links. The `robots.txt` allows indexing; search engines may take time to discover the site.

If Cloudflare asks to **install its GitHub app** or authorize a deployment, complete that flow in Cloudflare/GitHub directly. Do not send access tokens through chat. The application previously used for another GitHub repository does not automatically authorize Cloudflare.

## Automatic deploys and previews

After Git integration, pushes to `main` trigger a production deployment. Cloudflare may create preview deployments for pull requests/branches. Review a preview URL before merging changes that expose new personal information. GitHub Actions independently runs `node scripts/validate.mjs`; a passing check verifies site structure and local assets, not the Cloudflare deployment itself.

## Optional custom domain

A custom domain is optional and is not included in the free `pages.dev` address. If you already own a domain, add it under the Pages project's **Custom domains** section and follow Cloudflare's DNS instructions. Do not publish a domain until it is configured and HTTPS is active.

## Updating the site

1. Edit `public/index.html` or `public/styles.css` locally.
2. Run `node scripts/validate.mjs`.
3. Preview locally and inspect the Git diff for accidental contact details or private data.
4. Commit and push to `main` (or use a branch and pull request).
5. Wait for the GitHub check and Cloudflare Pages deployment; open the production site and confirm the update.

## CV wording after deployment

Once deployment has actually succeeded, an accurate line is:

> Published a responsive static portfolio using Cloudflare Pages with GitHub-connected continuous deployment and pull-request previews.

Only retain “pull-request previews” if you verify they are enabled in the Pages project. Do not claim custom-domain setup unless you configure one.

## Change the `pages.dev` project subdomain

The subdomain follows the Cloudflare Pages project name. For example, if Cloudflare creates a project named `sarang-muley-portfolio`, its address is `sarang-muley-portfolio.pages.dev`.

After the project exists:

1. Open **Workers & Pages**, select the project, and open **Settings**.
2. Look for project or production domain settings. If project renaming is available, rename `sarang-muley-portfolio` to `sarang-muley`, `sarangmuley`, or another available name.
3. Cloudflare will create a matching `*.pages.dev` address only when the name is available.
4. Existing GitHub builds remain connected only if the project itself is renamed rather than deleted and recreated.
5. Update repository documentation and any CV links after the final URL is visible in Cloudflare.

Availability is controlled by Cloudflare. `sarang-muley.pages.dev`, `sarang-muley.pages.dev`, and `sarangmuley.pages.dev` can differ in availability. A custom domain such as `sarangmuley.com` requires purchasing or already owning a domain and configuring DNS.

## Review data

The site intentionally links to public Google and Trustpilot search/profile pages instead of copying customer review text or inventing ratings. Google Places/Maps and Trustpilot do not let a static public site legally or reliably fetch complete live reviews with no API/widget setup. Google Places API normally requires a key and billing configuration; Trustpilot widgets require the provider account's business unit/widget setup. Add only exact, verified public review links or approved widget snippets; do not scrape or promise a live feed.
