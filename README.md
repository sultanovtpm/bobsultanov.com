# bobsultanov.com

Personal career site for Bob Sultanov, Principal Technical Program Manager. Built with [Astro](https://astro.build) as a static site and hosted on Vercel.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

| What | Where |
| --- | --- |
| Name, email, LinkedIn, résumé link, form key | `src/site.ts` |
| Home page | `src/pages/index.astro` |
| Case studies (one Markdown file each) | `src/content/work/*.md` |
| Case study page template | `src/pages/work/[slug].astro` |
| Line diagrams | `src/components/diagrams/` |
| Styles and colour tokens | `src/styles/global.css` |
| Public résumé PDF | `public/Bob-Sultanov-Resume.pdf` (served at `/resume`) |
| Redirects and security headers | `vercel.json` |

To add a case study, copy a file in `src/content/work/`, change the front matter and text, and set `order`.

## Notes

- The footer year is set in the visitor's browser, so it changes on 1 January without a redeploy.
- The contact form posts to Web3Forms. The access key in `src/site.ts` is public by design.
- Email to hello@bobsultanov.com forwards through ImprovMX. When connecting the domain to Vercel, change only the `A @` and `CNAME www` records in GoDaddy; leave the MX and TXT records alone.
- Copy rules: precise and factual, no client names, no sponsor or approval qualifiers, no phone number.
