# Arzina Lakhani — portfolio site

This is a plain HTML/CSS/JS website with no build step, hosted free on GitHub Pages.
All of the words and images live in `content/site.json`. Arzina edits them through a simple
admin page at `/admin`, powered by [Sveltia CMS](https://github.com/sveltia/sveltia-cms),
which is free and open source.

```
index.html          page structure
css/styles.css      colours, fonts, layout (palette variables at the top)
js/main.js          fills the page from content/site.json
content/site.json   ALL site text and image paths
admin/              the /admin editor (config.yml defines its forms)
images/             featured photo; CMS uploads go to images/uploads/
```

Live site: https://arzinalakhani.github.io/ArzinaLakhani/
Editor: https://arzinalakhani.github.io/ArzinaLakhani/admin/

## Preview on your computer

The page loads its content with `fetch`, so it has to be served by a web server.
Double-clicking `index.html` won't work.

```sh
cd ~/Desktop/arzina-portfolio
python3 -m http.server 8000
```

Then open http://localhost:8000.

## One-time setup (already done once; keep for reference)

1. **Make the repo public.** In the repo, go to Settings → General → Danger Zone → Change visibility → Public.
   Free GitHub accounts can only use Pages with public repos.
2. **Turn on Pages.** Go to Settings → Pages → Build and deployment. Set *Source* to "Deploy from a branch", pick the
   `main` branch and the `/ (root)` folder, and click Save. The site is live after about a minute.
3. **Give Arzina access.** She creates a free GitHub account. In the repo, go to Settings → Collaborators → Add people and invite her. She accepts the email invite.

## How Arzina edits the site

**First time only: create a GitHub access token.**

1. Signed in to GitHub, go to https://github.com/settings/personal-access-tokens/new.
2. Name it "Portfolio editor" and pick an expiry. One year is fine.
3. Under *Resource owner*, choose **arzinalakhani**. Under *Repository access*, choose **Only select repositories**
   and select `ArzinaLakhani`. If the repo doesn't appear, ask an organization owner to allow fine-grained tokens (Organization settings → Personal access tokens), or use
   a classic token from https://github.com/settings/tokens with the **repo** scope ticked.
4. Under *Repository permissions*, set **Contents** to **Read and write**.
5. Click Generate token and copy it. Save it somewhere safe, such as a password manager.

**Every time:**

1. Go to https://arzinalakhani.github.io/ArzinaLakhani/admin/.
2. Choose **Sign in with token** and paste the token. The browser remembers it afterwards.
3. Open **Site content → Website text & images**.
4. Change any text. Add, remove or drag to reorder work items, and upload photos.
5. Click **Save**. The live site updates in about a minute. Refresh the page to see the change.

Every change is saved in GitHub's history, so any mistake can be undone.

## Changing the look

- The colours are at the top of `css/styles.css` (`--bg`, `--accent`, `--ink`, `--muted`).
- The fonts are Cormorant Garamond, Newsreader and Montserrat, loaded from Google Fonts in `index.html`.
- To add a new kind of content, add the field in `admin/config.yml`, then add it in `index.html`
  using `data-field="section.field"`. Plain text fields need nothing more. Lists, such as work items, need rendering code in `js/main.js`.
- Keep paths relative, as in `css/styles.css`, not `/css/styles.css`, because the site lives in the `/ArzinaLakhani/` subfolder.

## Custom domain (optional)

Buy a domain from any registrar. Add it under Settings → Pages → Custom domain, and follow GitHub's DNS instructions.
