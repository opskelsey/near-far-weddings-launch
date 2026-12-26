# Adding articles in GitHub

1. Upload your images into `public/blog/images/`. Use lowercase names with hyphens, like `sedona-wedding.jpg`.
2. Open `content/blog/welcome-to-the-blog.md` to edit the starter article, or copy it into a new `.md` file in this folder.
3. Use a lowercase hyphenated filename. `phoenix-month-of-coordination.md` becomes `/blog/phoenix-month-of-coordination`. Keep filenames unchanged after publishing to avoid broken links.
4. Edit the fields between the two `---` lines: title, excerpt (thumbnail summary and search description), date (quoted YYYY-MM-DD), image, imageAlt, author, category, and draft.
5. Write the article below the second `---` line. Use `## Heading`, `### Subheading`, paragraphs, lists, links, and `![Description](/blog/images/photo.jpg)`. The page adds the main title automatically; do not repeat it as a `#` heading.
6. Commit the changes in GitHub. They appear after your connected hosting service deploys the updated site. Committing alone does not publish an already deployed site.

## Images

The image field starts with `/blog/images/`, **not** `public/`. Supported: JPG, JPEG, PNG, WebP, AVIF. Use reasonably sized photos (roughly 1200–1600px wide) rather than camera originals. Every cover image needs descriptive `imageAlt` text. You can add photo credits as italic text below an inline image.

## Drafts and ordering

`draft: false` makes an article visible and indexable. `draft: true` hides it from the blog and article pages; it does not make its repository content confidential. Future dates do not schedule publication: set draft to false when ready and deploy. Articles show newest date first. Optional `updated: "2026-12-27"` records a real revision date, not a deployment date. Dates must be real calendar dates.

## Safety and visibility

Use ordinary Markdown, not embedded HTML or scripts (these are not rendered). Missing fields, invalid filenames, or missing cover photos produce a clear check failure rather than silently publishing broken cards. Google can index published posts, but decides when and whether to do so.

The landing page loads only article summaries; full articles load individually. For a very large archive, move article storage outside the code while preserving this authoring workflow.
