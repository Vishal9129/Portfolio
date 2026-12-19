# Vishal Yadav · Portfolio

A student portfolio built with Next.js App Router, React, strict TypeScript, Tailwind CSS, Geist, Motion, Lucide, React Icons and next-themes. The home page assembles the content on the server. Small client components handle interactions such as filtering, theme selection and the live clock. API routes keep service keys on the server.

## Run locally

Use Node.js 22 LTS or 24 LTS with npm and a connection to the npm registry. In PowerShell open the project folder and run these commands.

```powershell
npm.cmd install
npm.cmd run dev
```

Visit http://localhost:3000 or the port printed by Next.js. Stop with Ctrl+C. The first successful install generates package-lock.json. Keep it with the project and use npm ci on clean machines thereafter. No credentials are required for basic browsing.

Before release stop the development server and run these checks.

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd start
```

Test the production server at mobile and desktop widths. Check keyboard focus, Ctrl+K or Cmd+K, Escape, menu links, theme persistence, reduced motion, form validation and delivery. Use Lighthouse on the production server. No scores have been measured.

Start-Preview.cmd regenerates a simplified local snapshot at http://localhost:3000 using the bundled runtime and local TypeScript installation. Restart it after edits. Stop it before starting Next.js.

## Where things live

- src/data/portfolio.ts holds the public content. Never store keys here.
- src/app/page.tsx assembles the sections. layout.tsx provides fonts, themes and metadata. globals.css holds theme colours, spacing, responsive rules and animation.
- src/components contains navigation, shared section markup, catalogs, activity and contact controls.
- src/app/api holds the mail and statistics routes.
- public contains static assets. src/app/icon.svg is the favicon. Replace public/monogram.svg to change the header logo.

## Personalise

Edit person in src/data/portfolio.ts. The original portrait is in public/images/linkdin.jpeg. Place the approved resume at public/documents/Vishal_Yadav_Resume.pdf and rebuild to enable the links. Everything in public can be downloaded.

Add an object to projects in the same file. Include title, description, stack (an array), and status ("Completed", "In Development" or "Planned"). Planned work stays hidden by default. Optional fields include repo and demo (HTTPS URLs), problem, study, features (an array), image, video and poster. Omit absent links. Use paths like /videos/project-demo.mp4 and /images/project-poster.jpg relative to public. A supplied poster avoids loading preview video metadata. The player uses native browser controls.

## Optional services

Copy .env.example to .env.local if the latter does not exist. Restart after changes. Set the same variables in the Vercel project settings and redeploy. Never prefix secrets with NEXT_PUBLIC_.

| Variable | Purpose |
| --- | --- |
| SITE_URL | Public origin without a trailing slash. Use http://localhost:3000 locally. This also controls contact origin checks. |
| GITHUB_TOKEN | Optional server-only GitHub token for GraphQL activity. Use minimal read access to public data. |
| LEETCODE_STATS_URL | Trusted HTTPS JSON endpoint returning numeric solved, rating and streak fields for your own profile. Missing metrics are omitted. |
| RESEND_API_KEY | Resend sending key |
| CONTACT_FROM | Sender address on a domain verified in Resend |

Set person.github to your GitHub profile URL for public repositories and followers. A token enables the contribution calendar total and a count of external public pull requests among the latest 100 merged requests. This count is a limited indicator of open-source activity. Set person.leetcode and the endpoint above for LeetCode figures. Use an authorised provider or your own service. Activity is cached for an hour.

The contact form uses person.email as the recipient. Without mail credentials the page offers direct email instead. Configure both Resend values to enable server delivery. Test with a real message and confirm receipt. Provider acceptance does not guarantee inbox delivery. The honeypot, input limits and per-instance IP cooldown are basic spam protections. Consider shared rate limits at the hosting layer for larger traffic volumes.

## Vercel deployment

After the checks pass, import the project into Vercel using an authorised repository or deploy from the project root with the Vercel CLI. Choose Next.js defaults. Configure environment variables for each environment. Preview deployments need a matching SITE_URL for the contact form. Check the preview before promoting it.

To use a domain you own, add it under Project Settings → Domains. Apply the DNS records shown there at your DNS provider. Wait for verification and HTTPS, set SITE_URL to the preferred HTTPS origin and redeploy. Check robots.txt, sitemap.xml, the social preview and email delivery again.
