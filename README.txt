BERLIN TELEGRAM DIRECTORY - COMMUNITY GUIDES

Repository: https://github.com/ubaid164/berlin-directory
Website: https://www.mickyberlingroupsl.ink/

The site has 19 editorial articles: 18 new guides and one revised existing guide.
The homepage and blog hub link to the complete library in six topic clusters.
No Telegram group invitations are currently listed. Removed groups remain removed.

Published content is static HTML and deploys through the existing Vercel Git integration.
All articles are available immediately. No scheduler, account token or deploy hook is needed.

To edit the design, change content/layout.html for the shared page shell and
content/home.html for the homepage. The builder fills the topic links and FAQ
from the same data used for the blog and structured metadata. The shared styles
are in content/site.css and content/safety-popup.css. Rebuild with Python 3.10+
to generate the versioned stylesheet in assets/ and the updated HTML files.
Run node scripts/safety-notice.test.cjs to check the safety dialog behaviour.

To edit the new articles:
1. Edit content/articles.json.
2. Run python scripts/build-content.py from the repository folder.
3. Run python scripts/validate-site.py.
4. Review the diff, commit and push to the correct berlin-directory repository.

The saved source for the older choice guide is content/choice-guide-body.txt.
Do not remove google178db51e898f702a.html or existing .well-known verification files.

Canonical host, robots and sitemaps use www.mickyberlingroupsl.ink consistently.
Vercel returns HTTP 301 for /groups.html, /faq.html, /index.html and the obsolete
/top-10-berlin-telegram-group-links.html URL. The FAQ lives at /#faq.
The 26-URL sitemap excludes redirected pages, verification files and the 404 page.

After deployment, check the blog, representative article URLs, redirect responses,
asset cache headers and sitemap. Submit the sitemap in Google Search Console.
Indexing, Google's selected canonical and real mobile performance require separate checks.

See TOPICAL-MAP.md for intent ownership and SEO-AUDIT.md for the completed work,
research sources and limitations. No first-page ranking guarantee is made.
