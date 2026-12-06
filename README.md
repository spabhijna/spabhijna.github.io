# Portfolio

Personal site for Abhijna S P: https://abhijna.is-a.dev

Astro (static), Markdown/MDX content, plain CSS. Writing is pulled from Medium at build time. No JavaScript is needed to read the site; it is used only for the theme toggle and the two interactive Play cards on `/misc`.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # builds to dist/
npm run preview    # serves dist/ locally
```

## Where your content lives

| What | Where |
| --- | --- |
| Name, email, links, location, availability month, ticker items, tile text, page ledes | `src/config.ts` |
| Hero headline, lede, About paragraph | `src/content/about.md` |
| Recruiter FAQ | `src/content/faq.md` |
| Now list (Building, Working, Reading, Learning) | `src/content/now.md` |
| Projects (one file each) | `src/content/projects/*.mdx` |
| Papers and in-progress research | `src/content/research/*.md` |
| Résumé | `public/resume.pdf` |
| Essays | Pulled from Medium automatically |

Anything in `[square brackets]` is a placeholder still waiting for your text.

## How to

### Add a project

1. Copy an existing file in `src/content/projects/` and **name it after the project** (for example `my-project.mdx`). The file name becomes the address: `/work/my-project/`.
2. Edit the frontmatter at the top: `title`, `summary`, `year`, `stack`, `links`, `hard` (what was hard), `building: true` for the "Building now" tag, and `order` (1 appears first).
3. Write the body under the frontmatter. Project pages use four `##` headings.

### Update Now

Edit `src/content/now.md`: change `updated` and the lines under `building`, `working`, `reading` and `learning`.

### Add a paper

- **Published paper:** add a file in `src/content/research/` with `title`, `authors`, `venue`, `links`, `abstract`, `cite` (BibTeX) and `isNew: true` for the "New" tag.
- **In progress:** add a file with `status: in-progress`, a `title` and a `summary`.

### Replace the résumé

Overwrite `public/resume.pdf` with your own file, keeping the same name.

### Change the look

- Colours, type sizes and grain strength: `src/styles/tokens.css` (`--grain-opacity` runs from 0.01 to about 0.12).

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`, and again every day at 06:00 UTC so new Medium posts appear without a push. It also commits the refreshed `src/data/medium.json`.

1. Create a GitHub repository and push this project to the `main` branch.
2. In the repository open **Settings → Pages**, and under **Build and deployment** set **Source** to **GitHub Actions**.
3. Open the **Actions** tab. The first run starts after the push; use **Run workflow** to start one by hand.
4. When it finishes, the site is live at https://spabhijna.github.io/ (the repository is named `spabhijna.github.io`, so it is served from the root) until the custom domain is connected.

If Medium is down during a build, the site uses the last saved copy in `src/data/medium.json` and the build still succeeds.

## Custom domain: abhijna.is-a.dev

`public/CNAME` already contains `abhijna.is-a.dev`, and `astro.config.mjs` sets the site address, so no code change is needed. The domain itself is claimed through the is-a.dev project, and you submit that request yourself:

1. Read the current instructions at https://github.com/is-a-dev/register. The file format changes over time, so follow the README there rather than this page.
2. Fork the repository and add a file for `abhijna` in its `domains` folder, with a `CNAME` record pointing to `<your-username>.github.io`.
3. Open a pull request. The maintainers review it; once merged, the domain starts resolving (this can take a little while).
4. In your repository, **Settings → Pages → Custom domain**, enter `abhijna.is-a.dev` and wait for the DNS check to pass, then tick **Enforce HTTPS**.

## Good to know

- **Sitemap and RSS:** `/sitemap-index.xml` lists every real page, and `/rss.xml` is a feed of your Writing posts. `public/robots.txt` points search engines to the sitemap.
- **Old addresses:** `/projects`, `/about`, `/resume`, `/now` and `/contact` redirect to their new homes (see `astro.config.mjs`).
- **Share image:** pages carry title, description and canonical tags, but no preview image yet. Add a 1200×630 image and an `og:image` tag in `src/layouts/BaseLayout.astro` if you want one.
