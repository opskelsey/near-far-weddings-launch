<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the homepage as a long-scrolling index route with hash navigation for its sections, while Wedding Services and comparison links open /services. The main navigation links /, /services, /about, and /blog; keep /custom-events available directly but hidden from navigation. Published blog posts and these public pages are indexable; other pages remain noindex unless requested.
- Keep offering names and prices in the shared wedding-offerings module with concrete rule tests, so business values remain consistent.
- Send intake inquiries directly from browser event handlers to Web3Forms using its publishable submission key and shared input validation, because its free tier blocks server requests; confirm submission only after provider acceptance.

- Keep the organic palette and paper material in global CSS semantic tokens so shared controls and section surfaces remain consistent when colors change.
- Keep the wordmark font in a separate global logo token from the display and serif tokens so site typography updates do not alter the logo.
- Keep site photos as files committed to the repo and imported directly, not CDN asset pointers whose relative URLs only resolve on Lovable hosting, so the images load from GitHub and any other host.
- Keep the About photo scroll flip in ExperiencePhotoFlip with its halfway threshold in the tested photo-flip helper; isolate measurement from rotation to avoid scroll jitter and respect reduced-motion preferences.
- Scope homepage-only layout styles under the `.home` root class and `hm-` prefixed classes, because the other pages share the base section classes and must not shift when the homepage design changes.
- Keep the user-supplied Google Tag Manager scripts in the root route's body scripts, initializing dataLayer before the async loader, so every page shares one installation.

- Keep one SiteHeader in the root layout for desktop and phone menus, deriving active state and inquiry destinations from the current page so Custom Events still reaches its own contact section.
- Keep GitHub articles in content/blog and photos in public/blog/images; compile front matter only into the blog index with blogMetadataPlugin and load full Markdown per article via lazy imports, avoiding an eager archive of article bodies. Render ordinary Markdown without raw HTML; draft posts are excluded from public routes and listing.
