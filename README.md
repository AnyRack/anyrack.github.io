# AnyRack Website

Static company site for **AnyRack** (`anyrack.net`), ready for free hosting on **GitHub Pages**.

## Pages

- `index.html` — Home
- `solutions.html` — Storage, Sortation, Dock, and Inventory solutions
- `software.html` — ERP/WMS integration approach & conceptual architecture
- `study.html` — The Engineering Study (main conversion page)
- `about.html` — Why AnyRack exists, founders, and manufacturer model
- `contact.html` — Study inquiry form & direct contact

## Preview locally

Run a local server from this folder (requires Node.js):

```powershell
npx --yes serve . -l 3000
```

Then open `http://localhost:3000`.

## Deploy to GitHub Pages (`https://github.com/AnyRack`)

1. Sign in to GitHub CLI (`gh auth login`) or create a **public** repository named `anyrack.github.io` under the `AnyRack` organization.
2. Push this directory to `https://github.com/AnyRack/anyrack.github.io` on the `main` branch.
3. In the repo's **Settings → Pages**, verify **Source** is set to `Deploy from a branch` (`main` / `/ (root)`). The site will be live at `https://anyrack.github.io`.

## Connect `anyrack.net`

1. Register `anyrack.net` at Porkbun, Cloudflare Registrar, or Namecheap.
2. In GitHub **Settings → Pages**, enter `anyrack.net` under **Custom domain** and click **Save**.
3. At your registrar's DNS settings, remove default parked records and add:
   - `A` records for `@`:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - `CNAME` record for `www` → `anyrack.github.io`
4. Once DNS propagates, enable **Enforce HTTPS** in GitHub Pages settings.

## Pre-launch checklist (from Company Concept §11)

- [ ] Founders go by first name only (AJ, Dan) until AnyRack is public; no last names or LinkedIn links
- [ ] Confirm `hello@anyrack.net` email routing (or update email/add phone in `contact.html`, `main.js`, and page footers)
- [ ] Connect a free form endpoint (e.g., Formspree or Web3Forms) to `FORM_ENDPOINT` in `main.js` so contact submissions deliver without opening the visitor's mail client
- [x] Study price: starts at $15,000, 100% credited toward the project
- [ ] Add live dashboard screenshots, partner claims, or manufacturer names only after agreements / first live site are complete
