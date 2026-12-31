# Website redesign

## Direction and scope
Rework Home and About around the five supplied screenshots, and create Services and Contact in the same visual style. Restyle Blog without changing its articles or GitHub authoring workflow. Leave Custom Events’ content and page styling alone, apart from the shared menu and footer.

The design takes priority where its wording or placement differs from the copy document. Use the document for the remaining copy and all four supplied meta descriptions. Do not invent marketing copy.

Original photo files will be supplied before implementation. Do not use screenshots as finished photos or substitute lookalikes. The opening photo/video choice is pending; the current proposal keeps the full-width photo.

## 1. Establish the shared design
- Warm cream canvas, espresso body text, olive navigation, terracotta labels, sand testimonial bands, and ivory text over dark photographic closing banners.
- Editorial serif headings with restrained italics, clean body text, generous whitespace, rectangular photos and overlapping compositions matching the screenshots. Preserve the existing wordmark and its separate typography.
- Small, tracked text links with right-facing arrows; comfortable touch areas on phones.
- Left-aligned paragraphs rather than stretched justified text. No tilted copy, stray “TE >” button fragment, extra brown frame around the opening photo, screenshot gutters, or Showit credit.
- Keep the header visible while scrolling. On phones, stack content and simplify photo overlaps without squeezing text or hiding important copy.

## 2. Navigation and standard footer
The shared desktop and phone menu will read Home, About, Services, Contact, Blog, linking to /, /about, /services, /contact, /blog. Custom Events remains accessible directly but absent from navigation.

Use one shared footer across the site: a quiet wordmark and the supplied business blurb on the left, a compact vertical page-link list on the right, email and Instagram links, then a divider and copyright/back-to-top row. Stack these groups neatly on phones. Use the current year, not the mockup’s 2030.

Business blurb: “Marshall and Rose Events provides wedding planning and coordination in Phoenix and Sedona, with travel available.” Email: marshallandroseevents@gmail.com. Instagram: @marshallandroseevents.

## 3. Home
Keep Home as one long-scrolling page, in this order:
1. Full-width opening photograph with readable light headline and subtitle: “Be a guest of honor at your own wedding.” One link beneath it: “Explore wedding services” → Services. Keep text level and the photograph border-free.
2. “Make room for what matters.” Copy on the left, overlapping floral and black-and-white celebration photos on the right. Follow the design’s wording, including “popping bottles with friends.” “Check your date” → Contact.
3. “Ways we can work together.” Tall tablescape image on the left; three concise service summaries and prices on the right, with terracotta service labels. One “Compare services” link → Services, not buttons inside cards.
4. “Nice to meet you! I’m Kelsey.” Supplied introduction and “Get to know me” → About, beside overlapping portrait/floral images.
5. “Good planning makes room for the good stuff.” Cards/suitcase photo beside the three steps. Follow the design labels: “We start with a conversation,” “Create a practical plan,” “Take care of the details.”
6. Large italic testimonial excerpts on a sand band, with first-name attribution.
7. Dark fabric closing banner: “Bring your people together. I’ll handle the rest.” “Start your inquiry” → Contact. Follow the design’s compact banner rather than adding the document’s extra sentence here.
8. Shared standard footer.

## 4. About
- Opening overlapping fireplace/portrait photos beside “Meet Kelsey” and the terracotta label “The woman behind the plan,” with the supplied introduction.
- “More than a timeline and a checklist” between the shoe and floral photos, using the supplied paragraph.
- Matching testimonial band.
- “Life before wedding planning” with the supplied experience copy and a large rectangular auditorium image. No skydiving photo flip.
- Dark fabric closing banner with “I can’t wait to hear about your celebration.” Links to Contact and Services.
- Remove the embedded inquiry form; show it only on Contact.

## 5. Services
Create /services with the supplied headline, introduction, three service sections, complete inclusion lists, four planning steps, and closing invitation. Use the same cream/terracotta/serif visual language and the supplied photo collection, without introducing a different design theme.

Keep these business values consistent across Home, Services, and the form:
- Planning and Coordination: starting at $3,500; up to 12 hours of wedding-day coordination and one guaranteed assistant.
- Month-of Coordination: $2,300; begins six weeks before the wedding; up to 10 wedding-day hours and one guaranteed assistant.
- Intimate Wedding Coordination: $1,800; 50 guests or fewer; final four weeks of email/phone support and up to 8 wedding-day hours.

“Ask about your date” → Contact. “Schedule a consultation” → the existing https://calendly.com/marshall-kelseyrose/30min link. No payment or booking integration is added.

## 6. Contact
Create /contact with the supplied headline, introduction, “After you get in touch,” inquiry form, direct email/Instagram options, service-area statement, and three FAQs.

Keep names and email required; retain the optional wedding date and service choice. Add optional wedding location and message fields. Label the submit action “Send your inquiry.”

Retain the existing Web3Forms delivery, sending state, duplicate-submit protection, spam field, success/error feedback, and preservation of entered details after failure. Only show confirmation after provider acceptance. Update the confirmation to promise a reply within two business days, matching the page. Include both new fields in the delivered inquiry and clear them after success.

This page explains that a date is reserved only after the contract is signed and retainer paid; it does not automatically check availability or reserve dates.

## 7. Testimonials
Use short excerpts rather than full-length quotes, preserving original words and first names only. The proposed set for approval is:

**Hannah — design excerpt:** “Kelsey is a true event-planning aficionado. She’s the full package: creative, attentive, timely, and organized. She never misses a step.”

**Windee — proposed excerpt:** “She is incredibly organized and detail-oriented, and it truly shows in her work. She goes above and beyond to make sure that everything runs smoothly.”

**Alex — proposed excerpt:** “Working with Kelsey is great because your brain is free to focus on what you care about. You know the details and problem-solving are handled.”

Use the same collection on Home and About, with visible previous/next controls and an accessible position indicator. Start with Hannah to match the design. If the band advances automatically, provide pause/play, stop automatic movement for reduced-motion preferences, and pause during interaction.

## 8. Blog and old links
- Match the new typography, colors, header and footer on the blog listing and articles; keep article content, drafts, lazy Markdown loading, and GitHub photo folders unchanged.
- Redirect existing site inquiry links and old /#inquire links to Contact; previous service-section links should reach Services, including links within blog articles.
- Retain useful homepage section anchors, but ensure moved inquiry/service links do not leave visitors at a missing destination.
- Custom Events keeps its separate email contact section and address; its page body should not change when shared styling changes.

## Technical details
- Keep the existing TanStack Start structure; add Services and Contact as page routes.
- Extend the shared offering catalog with the new descriptions/inclusions and consistent display/form labels. Keep business values in one place with concrete tests.
- Extract a shared footer and shared testimonial presentation; continue using the existing root-level header.
- Use global semantic color/font tokens, with page-scoped layouts so Custom Events remains unchanged.
- Import original photo files directly, provide accurate alt text and dimensions, prioritize the opening image, and use appropriate crops on phones. Create a deliberate frameless social-share crop when the opening photo changes; keep metadata and its tests aligned.
- Apply supplied page descriptions to search and share metadata. Make Home, About, Services, Contact, Blog and published articles indexable; retain Custom Events’ existing indexability. Preserve Google Tag Manager and existing business metadata while updating the redesigned page details.
- No new accounts, stored-data service, AI features, or payment handling are needed for this redesign.

## Build order and checks
1. Receive and map the original photos, then establish shared visual tokens, navigation, footer and page structure.
2. Rebuild Home and About against the screenshots.
3. Add Services and Contact, update all affected links and form fields.
4. Align Blog; confirm Custom Events’ body remains unchanged.
5. Update metadata and small tests for offering values, optional-field validation, provider acceptance/failure, and navigation.
6. Check every page at desktop, tablet and phone widths; inspect text wrapping, photo crops, overlaps, contrast, menu behavior, testimonial controls, form states and footer layout. Check direct page visits and rendered metadata.

Do not send a real test inquiry without Kelsey’s permission. Mocked provider tests do not prove inbox delivery; live receipt remains a separate authorized check. Save the completed work for review without publishing automatically.

## Needed before implementation
- Answer the opening photo/video question.
- Supply the original image files shown in the design, including the dark fabric banner; identify any required photographer credits or usage restrictions.
- Approve this plan, including the proposed testimonial excerpts.
