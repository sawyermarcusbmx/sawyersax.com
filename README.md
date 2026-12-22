# sawyersax.com

A one-page booking site for a saxophonist. Built with Astro, hosted on GitHub Pages.

## Change the content

Sign in at [app.pagescms.org](https://app.pagescms.org) with the invited email address, edit, and save. The site republishes itself after each save.

The same content is in `src/data/*.json`, and photos are in `src/assets/uploads/`. Links that cannot be used are skipped. Text in `[square brackets]` is a placeholder; while any remain, the page asks search engines not to list it.

## Run it on a computer

Needs Node 22.23.4 or newer.

- `npm install`, then `npm run dev`: preview at http://localhost:4321
- `npm test` and `npm run check`: tests and type checks
- `npm run placeholders`: lists content still to be filled in

## First-time setup

These need the account that owns the repository.

1. **Settings > Pages**: set Source to **GitHub Actions**.
2. Push to `main`, or run **Publish site** from the Actions tab.
3. Sign in to Pages CMS with GitHub, install its app on this repository only, and invite the editor under **Collaborators**.
4. Once `npm run placeholders` is clean, enter `sawyersax.com` under **Settings > Pages > Custom domain**.
5. At the domain registrar, add these records:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | sawyermarcusbmx.github.io |

6. When GitHub finishes its DNS check, turn on **Enforce HTTPS**, then run **Publish site** once more so the page uses its new address.
