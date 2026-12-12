# MesoArc website

Static marketing and legal site for MesoArc, served at
https://mesoarc.metehanariman.com by the Cloudflare Worker `mesoarcweb`
(static assets, no runtime code).

## Pages

| Path | Purpose |
| --- | --- |
| `/` | Landing page |
| `/support.html` | Support answers, linked from inside the app |
| `/privacy.html` | Privacy policy, linked from inside the app |
| `/terms.html` | Terms of use, linked from inside the app |

`privacy.html` and `support.html` are copied verbatim from
`imariman/mesolog` → `release/site/`, which is the source the app points at.
When that source changes, copy it here again and redeploy.

## Deploy

`wrangler.jsonc` holds the Worker name and asset settings. `html_handling`
is `none`, so `/privacy.html` and the other `.html` URLs in the app return
200 instead of redirecting to an extensionless path.

Push to `main` and deploy the Worker with Wrangler, or upload the same
files through the Workers API.

## Notes

- Store links are intentionally absent until the app is listed.
- `og.jpg` is a 600×315 social preview card.
