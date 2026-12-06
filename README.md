# Hao Ding — Personal Homepage (v1)

A lightweight, English-first academic and industry research homepage built with plain HTML, CSS, and JavaScript. It is designed for GitHub Pages and does not require a build system, package manager, database, or external JavaScript library.

## Pages

- `index.html` — profile, research interests, news, and selected publications
- `research.html` — research themes and selected projects
- `publications.html` — journal and conference publications, with filters
- `experience.html` — professional experience, education, awards, and contact

## Preview locally

Open `index.html` in a browser, or use Python's built-in web server from this folder:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

### Recommended: personal homepage repository

1. Sign in to GitHub and create a **public** repository named exactly:
   `YOUR-GITHUB-USERNAME.github.io`
2. Upload the contents of this folder to the repository root (not the containing folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then save.
6. After GitHub Pages finishes deploying, the site will be available at:
   `https://YOUR-GITHUB-USERNAME.github.io`

If you prefer to use an ordinary repository name, GitHub Pages can also publish it as a project site, usually at `https://YOUR-GITHUB-USERNAME.github.io/REPOSITORY-NAME/`. In that case, check that all relative asset paths remain correct.

## Personalize before publishing

### 1. Profile photo

The current homepage uses an `HD` monogram placeholder.

- Replace `assets/img/profile.svg` with your own image, or add `assets/img/profile.jpg`.
- If you use `profile.jpg`, update the image path in `index.html`:
  `src="assets/img/profile.svg"` → `src="assets/img/profile.jpg"`.

### 2. Public links

Edit `assets/js/site-config.js`:

```js
const SITE_CONFIG = {
  email: "dinghao@pku.edu.cn",
  github: "https://github.com/dinghao9652-collab",
  scholar: "",
  linkedin: "",
  orcid: "",
  cv: ""
};
```

Add the corresponding public URLs. Links left empty are automatically hidden.

For a CV download, place the PDF at `assets/docs/CV_Hao_Ding.pdf` and set:

```js
cv: "assets/docs/CV_Hao_Ding.pdf"
```

### 3. News and profile text

Edit the relevant text directly in `index.html`. News entries are listed newest first.

### 4. Research and publications

- Edit project descriptions in `research.html`.
- Edit publication titles, author lists, venues, and DOI/arXiv links in `publications.html`.
- The publication page currently follows the information in the November 2026 CV draft. Please verify author order, venue metadata, and DOI resolution before public release.

## Before making the site public

- Replace the profile placeholder with a suitable headshot.
- Confirm that the displayed affiliation and email are the public contact details you want to use.
- Add Google Scholar, ORCID, LinkedIn, and CV links if desired.
- Review the News section and remove or revise anything you do not want to announce publicly.
- Check all publication metadata and links.
- Confirm that project descriptions contain only information cleared for public release.

## Design notes

The site intentionally uses a restrained, text-first academic style: white background, navy accents, generous whitespace, responsive navigation, and no third-party runtime dependencies.
