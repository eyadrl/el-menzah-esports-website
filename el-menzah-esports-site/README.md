# El Menzah E-Sports — Website + Admin Panel

Your site now edits itself: the hero text, games list, squad, coaches, road-to-LA
timeline, and join-page copy all live in small JSON files under `content/`, and
`/admin` is a private login screen where you (or anyone you invite) can edit
those files and hit **Publish** — no code required after setup.

## How it works

- Each page (`index.html`, `squad.html`, etc.) loads its content at runtime from
  a matching file in `content/` via a small script (`scripts/content-loader.js`).
- `/admin` runs **Decap CMS**, a free open-source admin panel. It reads
  `admin/config.yml` to know what fields to show you, and when you click
  Publish, it commits the updated JSON straight to your GitHub repo.
- Netlify rebuilds and redeploys the live site automatically on every commit —
  that's the "publish" step.

No server, database, or hosting bill beyond Netlify's free tier.

## One-time setup (about 10 minutes)

**1. Create a GitHub repo**
   - Go to github.com → New repository → name it (e.g. `el-menzah-esports`) → Create.
   - Upload every file in this folder to that repo, keeping the folder structure
     exactly as-is (`content/`, `admin/`, `scripts/`, `assets/`, and the `.html`/`.css` files at the root).

**2. Connect it to Netlify**
   - Go to app.netlify.com → Add new site → Import an existing project → GitHub → pick your repo.
   - Build command: leave blank. Publish directory: leave as `/` (or `.`).
   - Click Deploy. You'll get a live URL like `random-name-123.netlify.app`.

**3. Turn on Identity + Git Gateway (this powers the admin login)**
   - In your Netlify site dashboard: **Site configuration → Identity → Enable Identity**.
   - Under Identity settings, set **Registration** to "Invite only" (so strangers can't sign up).
   - Still in Identity settings, scroll to **Services → Git Gateway → Enable Git Gateway**.

**4. Invite yourself as an admin**
   - Site configuration → Identity → Invite users → enter your email.
   - Check your inbox, click the invite link, set a password.

**5. Log in and publish**
   - Visit `your-site.netlify.app/admin/`.
   - Log in with the account you just created.
   - Edit anything — games, squad, coaches, timeline, hero text — and click **Publish**.
   - Netlify redeploys automatically; changes go live in under a minute.

## Custom domain (optional)

Once it's live on Netlify, Site configuration → Domain management lets you point
a real domain (e.g. `elmenzahesports.com`) at it — Netlify's free tier includes
HTTPS automatically.

## Editing content directly (no admin panel needed)

You can always skip `/admin` and just edit the `.json` files in `content/`
by hand — they're plain, readable JSON. Any commit to GitHub triggers the same
automatic redeploy.
