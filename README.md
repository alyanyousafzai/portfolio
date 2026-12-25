# Muhammad Alyan Khan Portfolio

Static, dependency-free portfolio website built with HTML5, CSS3, and vanilla JavaScript.

## Preview locally

Open `index.html` directly in a browser. No build step or local server is required.

## Publish with GitHub Pages

1. Create a public GitHub repository (for example, `portfolio`).
2. Upload every file and folder from this project, or initialize Git locally and push:

   ```bash
   git init
   git add .
   git commit -m "Create personal portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```

3. On GitHub, open **Settings > Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder, then save.
6. Wait for the deployment and open the generated Pages URL.

GitHub Pages serves the generated `github.io` URL over HTTPS. The HTML uses relative asset paths and therefore works from a repository subpath as well as a custom domain. The standalone Projects page was removed; GURZANG, writing, technology, and community involvement remain described on their relevant pages.

## Custom domain

1. In **Settings > Pages**, enter the custom domain.
2. In your DNS provider, add the records GitHub provides for the domain or subdomain.
3. Wait for DNS verification and for GitHub Pages to provision the certificate.
4. In **Settings > Pages**, enable **Enforce HTTPS** once it becomes available.
5. GitHub Pages will generate or manage the `CNAME` file where applicable. Do not add a CNAME unless the final domain has been explicitly configured.

GitHub Pages automatically provisions and manages the SSL/TLS certificate for the configured domain. A certificate cannot be issued until a domain is selected and its DNS is configured; do not commit certificate or private-key files to this static website.

The custom domain is `alyanyousafzai.com`, and the repository's `CNAME` file maps the site to that hostname. Canonical URLs and social metadata use the custom-domain HTTPS URLs.

## Updating the site

- Edit content directly in the relevant `.html` file.
- Change shared styles in `assets/css/`.
- Update the shared navigation and footer in each HTML file.
- Update theme behavior in `assets/js/theme.js`.
- `robots.txt` allows public pages to search crawlers and explicitly excludes training crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`, and `CCBot`).
- `sitemap.xml` lists the canonical public pages.
- `llms.txt` provides a concise factual overview for AI systems; it does not guarantee indexing, ranking, or citation.
- `CV.pdf` is the current CV.
- Personal photographs, book covers, GURZANG photographs, and certificates are stored under `assets/images/`.
- The contact form uses FormSubmit and sends to `alyan8418@gmail.com`; FormSubmit may require recipient confirmation after its first submission.

## Contact and privacy

The public email link is `usafxie@gmail.com`; the form recipient is `alyan8418@gmail.com`. Form messages are submitted to FormSubmit, a third-party service, for delivery. Avoid submitting sensitive information. The website itself has no backend and does not store form submissions.

## GURZANG links

GURZANG's social accounts are listed on the GURZANG page. Its separate GitHub repository has not yet been created, so no repository link is shown.
