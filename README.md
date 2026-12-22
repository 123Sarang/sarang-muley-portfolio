# Sarang Muley — Portfolio

A responsive, scholarship-neutral portfolio introducing my work across Linux systems administration, cloud infrastructure, and applied AI. It presents professional experience, education, selected projects, and interests without naming particular scholarship programmes.

## Run locally

This is a no-build static site. With Node.js installed, from the repository root run:

```powershell
npm ci
npm run preview
```

Then open `http://localhost:8080`. To run the repository checks, use Node.js 20 or newer:

```powershell
npm run validate
```

## Publish with Cloudflare Pages

See [DEPLOY.md](DEPLOY.md) for the click-by-click GitHub integration and deployment guide. The intended production build settings are:

- Framework preset: **None**
- Build command: leave empty
- Build output directory: `public`
- Production branch: `main`

Cloudflare Pages publishes this as a static site; there is no server-side application or visitor database. The default Pages subdomain is free; a custom domain is optional. GitHub Actions runs a content/link check on each pull request and push. Cloudflare's Git integration separately publishes updates from `main` and creates preview deployments for branches/PRs.

## About the content

The profile uses details from the supplied resumes, BBA transcript/passing certificate, and PGDACC marksheets/certificate. Direct phone/email, date of birth, and the source PDFs are intentionally not published. Languages are listed without proficiency levels because the resume versions differ on Hindi proficiency. Award and certificate summaries are based on the provided CV; verify exact certificate titles before using them in formal applications.

The linked repositories are portfolio implementations. Their READMEs distinguish automated CI checks from live infrastructure deployments; do not describe an unconfigured cloud deployment as completed experience.

## Update content

Edit `public/index.html` for profile, experience, projects, education, skills, and links. Edit `public/styles.css` for design. Keep all personal information you do not want public out of `public/`; everything there is served to visitors. Add no sensitive CV PDFs, marksheets, home address, phone, or private credentials.

## Portfolio source layout

- `public/index.html`, `public/styles.css`, and `public/script.js`: static site source.
- `.github/workflows/validate.yml` and `scripts/validate.mjs`: pull-request/push content and local-asset check.
- `.github/workflows/preview.yml`: installs the locked preview server, validates, then smoke-tests the page and key assets on pull requests.
- [DEPLOY.md](DEPLOY.md): Cloudflare Pages setup and update instructions.

## License

MIT for this portfolio source. Fonts are requested from Google Fonts; when unavailable, system font fallbacks are used.
