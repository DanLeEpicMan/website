Code for my personal website.

Some code is adapted from my friend [Tanay's website](https://github.com/TanayB11/me). Based on the [Zola](https://www.getzola.org/) SSG and [Kita](https://www.getzola.org/themes/kita/) theme.

# License

Please read https://dtnaylor.com/license/ for licensing information.
## Editing the site

Run `git lfs pull` for media, then `zola serve` with Zola 0.21.0.
Run `zola check` and `zola build` before deploying.

The site owns its templates and assets. Kita attribution is in LICENSE-kita.
The shared document lives in templates/base.html. The default layout in
index.html provides the main block for pages. writing.html has its own sidebar.
Edit the tutorial introduction in content/misc/tutorials/_index.md.

Edit ordinary CSS in static/css/custom.css. For Tailwind rules, edit
styles/app.css. After changing utilities in templates, run
`pnpm install --frozen-lockfile` and `pnpm build`, then commit static/main.css.
Deployment uses the checked-in CSS.
