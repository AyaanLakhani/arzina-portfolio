# Arzina Lakhani — portfolio site

This is a plain HTML/CSS/JS website with no build step. All of the words and images live in
`content/site.json`. Arzina edits them through a simple admin page at `/admin`,
which is powered by [Decap CMS](https://decapcms.org).

```
index.html          page structure
css/styles.css      colours, fonts, layout (palette variables at the top)
js/main.js          fills the page from content/site.json
content/site.json   ALL site text and image paths
admin/              the /admin editor (config.yml defines its forms)
images/             featured photo; CMS uploads go to images/uploads/
```

## Preview on your computer

The page loads its content with `fetch`, so it has to be served by a web server.
Double-clicking `index.html` won't work.

```sh
cd ~/Desktop/arzina-portfolio
python3 -m http.server 8000
```

Then open http://localhost:8000.

To try the editor locally as well, run this in a second terminal:

```sh
cd ~/Desktop/arzina-portfolio
npx decap-server
```

Then open http://localhost:8000/admin/. Changes save straight into `content/site.json`.

## One-time setup to go live (about 15 minutes)

1. **Put the code on GitHub.** Create a repository, for example `arzina-portfolio`, and push this folder to it on the `main` branch.
2. **Point the editor at the repo.** In `admin/config.yml`, change `repo:` to `your-github-username/arzina-portfolio`. Then commit and push.
3. **Host it on Netlify (free).**
   1. Go to Add new site → Import an existing project → GitHub, then pick the repo.
   2. Leave the build command empty and set the publish directory to `.`.
   3. Netlify gives you a `something.netlify.app` address. You can rename it, or add a custom domain under Domain management.
4. **Let the editor log in with GitHub.**
   1. On GitHub, go to Settings → Developer settings → OAuth Apps → New OAuth App.
   2. Set *Homepage URL* to your Netlify address.
   3. Set *Authorization callback URL* to `https://api.netlify.com/auth/done`.
   4. Copy the Client ID and generate a Client Secret.
   5. On Netlify, open the site's settings and find Access control → OAuth (sometimes called "Access & security"). Install a GitHub provider and paste in the ID and secret.
5. **Give Arzina access.** She creates a free GitHub account. In the repo, go to Settings → Collaborators → Add people and invite her. She accepts the email invite.

## How Arzina edits the site

1. Go to `https://<your-site>/admin/` and click **Login with GitHub**.
2. Open **Site content → Website text & images**.
3. Change any text. Add, remove or drag to reorder work items, and upload photos.
4. Click **Publish → Publish now**. The live site updates in about a minute.

Every change is saved in GitHub's history, so any mistake can be undone.

## Changing the look

- The colours are at the top of `css/styles.css` (`--bg`, `--accent`, `--ink`, `--muted`).
- The fonts are Cormorant Garamond, Newsreader and Montserrat, loaded from Google Fonts in `index.html`.
- To add a new kind of content, add the field in `admin/config.yml`, then add it in `index.html`
  using `data-field="section.field"`. Plain text fields need nothing more. Lists, such as work items, need rendering code in `js/main.js`.
