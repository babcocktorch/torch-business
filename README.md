# torch-business

The public site of **The Babcock Torch Business Board**, served at
**business.babcocktorch.com**.

It is deliberately a separate project from the newsroom (`torch-frontend`):
its own repository, its own Vercel project, no CMS and no shared components.
The separation is the point: it makes visible that advertisers have no
influence on the newsroom's coverage. The only connection between the two
sites is links.

What stays on the newsroom, and is *not* part of this project:

- `babcocktorch.com/business`: the advertising rate-card and enquiry page
- `babcocktorch.com/sponsored/<slug>`: the published sponsored articles
  (this site links to them; it does not host them)

## Pages

| Route        | What it holds |
| ------------ | ------------- |
| `/`          | What the board is, student-run and independent, lines of business, recruiting call, contact form |
| `/advertise` | Sponsored posts and display advertising, the firewall statement, formatting specifications, enquiry form |
| `/our-work`  | Portfolio of published sponsored articles, each linking to `babcocktorch.com/sponsored/<slug>` |
| `/join`      | Recruitment and application form |

## Before launch

1. **The contact address.** `CONTACT_EMAIL` in [`src/lib/site.ts`](src/lib/site.ts)
   is `business@babcocktorch.com`. Every mailto link and all three forms use
   it, so the mailbox (or forwarding to one) must exist before launch.
2. **Formatting specifications** on `/advertise` (`SPECS` in
   [`src/app/advertise/page.tsx`](src/app/advertise/page.tsx)) are a sensible
   first draft based on how the newsroom renders sponsored posts and the
   728 px advertising slot. The board should confirm them.

## Adding to Our Work

The portfolio is a plain data file, [`src/lib/work.ts`](src/lib/work.ts).
Add an entry to `WORK` (the file has a commented example) and redeploy. With
no entries the page shows a "coming soon" state that points to the enquiry
form. `slug` is the part after `/sponsored/` in the newsroom URL.

## Forms

The forms have no backend. Submitting one opens the visitor's mail client with
a message to `CONTACT_EMAIL`, prefilled from the fields. That keeps the site
static, with no API keys or environment variables. If you later want
submissions without a mail client, replace the submit handler in
[`src/components/mail-form.tsx`](src/components/mail-form.tsx) with a form
service or a route handler.

## Local development

Requires [bun](https://bun.sh) and Node 20.9 or newer.

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # production build
```

## Deploying as its own Vercel project

1. **Create a repository** for this folder (it is not part of the
   `torch-frontend` repository):

   ```bash
   cd torch-business
   git init
   git add .
   git commit -m "Business Board site"
   # create an empty repo on GitHub, e.g. babcocktorch/torch-business, then:
   git remote add origin git@github.com:<org>/torch-business.git
   git push -u origin main
   ```

2. **Import it into Vercel** as a new project: *Add New… → Project*, pick the
   `torch-business` repository. Vercel detects Next.js and bun (from
   `bun.lock`); the defaults are correct:
   - Framework preset: Next.js
   - Install command: `bun install`
   - Build command: `bun run build`
   - Root directory: `./`
   - Environment variables: none

3. **Add the domain.** In the new project, *Settings → Domains → Add*,
   enter `business.babcocktorch.com`.
   - If `babcocktorch.com` uses Vercel's nameservers, the record is created
     for you.
   - Otherwise add the record Vercel shows at your DNS provider, normally
     `CNAME business → cname.vercel-dns.com`.

   The newsroom project must **not** list `business.babcocktorch.com` among
   its own domains. If it does, remove it there first, or Vercel will refuse
   to add it here. (The newsroom's proxy no longer rewrites the business
   host, so nothing else on that side needs changing.)

4. **Check it.** Visit `https://business.babcocktorch.com`, click through the
   four pages, and confirm the Our Work and newsroom links open
   `www.babcocktorch.com`.

Pushes to `main` deploy to production; other branches get preview URLs.
Because the two sites are separate projects, either can be rebuilt, handed
over or taken down without touching the other.
