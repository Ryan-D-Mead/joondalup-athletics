# Joondalup Athletics Centre website

The club website. Volunteers update it at **/admin** with simple forms, with no coding.
The step-by-step guide for volunteers is at **/admin/guide.html**.

## How it fits together

| Folder / file | What it is |
| --- | --- |
| `content/` | Everything volunteers edit: pages, season dates, sponsors, photos, settings. Edited through /admin. |
| `assets/files/` | The club's PDFs. |
| `assets/uploads/` | Photos and files uploaded through /admin. |
| `assets/img/` | Photos from the original site. |
| `admin/` | The editor (Sveltia CMS, free and open source) and its form settings (`config.yml`). |
| `build.js` | Turns `content/` into `assets/data.js`. Netlify runs it on every save. |
| `assets/app.js`, `assets/content.js`, `assets/styles.css` | The site's code and design. Only a developer needs these. |
| `_redirects` | Sends old Wix addresses (pages and PDFs) to their new home. |

When someone presses Save in /admin, the change is saved here (with their name and the time),
Netlify runs `node build.js`, and the site updates about a minute later.

## One-time setup

1. **GitHub:** create a club GitHub account (using a club email address) and put this folder in a private repository called `joondalup-athletics`.
2. **Netlify:** create a club Netlify account. Choose *Add new site → Import an existing project → GitHub* and pick the repository. The build settings come from `netlify.toml`.
3. **Editor sign-in:**
   - In GitHub: *Settings → Developer settings → OAuth Apps → New OAuth App*. Set the homepage URL to the site address, and the callback URL to `https://api.netlify.com/auth/done`.
   - In Netlify: *Project configuration → Access & security → OAuth → Install provider → GitHub*, then paste the Client ID and Secret.
4. **Point the editor at the repository:** in `admin/config.yml`, set `repo:` to `club-account/joondalup-athletics` and update `site_url`.
5. **Add editors:** in GitHub, open the repository → *Settings → Collaborators* and invite each volunteer by their GitHub username.
6. **Go live:**
   - Remove the preview banner and the `noindex` line from `index.html`.
   - Add the domain in Netlify (*Domain management*) and update the DNS where `joondalupathletics.com.au` is registered.
   - Cancel Wix only after the new site is live: the `_redirects` file covers the old addresses.

## Working on it locally

```
node build.js
python3 -m http.server 8000
```

Then open http://localhost:8000.
