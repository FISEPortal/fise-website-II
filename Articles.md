# Articles on fise.tech: rules and styles

Read this file before writing or changing an article. It records the decisions made for the first article, *Before You Train AI on Health Data, Verify the Permission* (Dec 2026; first published as *When You Buy Health Data, You Buy Its Liabilities*). This file is not published: `_config.yml` excludes it.

## Publishing

- **Merging to `main` publishes.** GitHub Pages rebuilds fise.tech within about a minute. Open a pull request, and merge only after FISE says to.
- **Anything pushed is public, even if it is not published.** The repository is public, so a draft on a branch can be read on GitHub.
- **Before merging, check:**
  - a local build with the GitHub Pages gems (`github-pages`), so that no other page changes;
  - an axe check (WCAG 2.2 AA) with no violations;
  - screenshots at 1280 px and 390 px;
  - no sideways scrolling, and no requests to outside sites.

## Adding an article

1. Copy `_posts/2026-12-07-how-to-write-an-article.md`, and name the copy `YYYY-MM-DD-short-title.md`. The date is the article's date. The rest of the name becomes its address, `fise.tech/articles/short-title/`.
2. Front matter:
   ```yaml
   ---
   title: Article Title in Title Case
   description: One or two sentences for the Articles list, search results and link previews.
   image: /images/articles/short-title-share.png   # the share image, 1200 x 630
   ---
   ```
   Add `published: false` to keep an article off the site.
3. Put the article's images in `images/articles/`.
4. **Changing a title or address:** the address comes from the file name. To change it, rename the file and add the old address under `redirect_from:` in the front matter, so links already shared keep working:
   ```yaml
   redirect_from:
     - /articles/old-short-title/
   ```

## Layout and style

- **Section titles are `##` headings.** They show in bold, with single spacing between sections: the space above a heading matches the space between paragraphs.
- **Lead image (optional):** a figure at the top of the article, at most 440 px wide:
  ```html
  <figure class="lead-image"><img src="/images/articles/short-title.jpg" width="766" height="962" alt="The text the image shows"></figure>
  ```
  - Remove any date from a thumbnail before using it.
  - Save photos and thumbnails as JPEG, about 50 to 100 KB.
- **Share image (`image:` in the front matter):**
  - 1200 x 630 PNG, the size LinkedIn, Slack and X use for link previews. A portrait image gets cropped.
  - First article's layout: light blue background (`#E0F2FE`), "ARTICLE · FISE.TECH", the article title, the graphic, and the ConsentAuth logo (with the hexagon mark) top right.
  - LinkedIn caches previews: after changing the image, refresh the link in LinkedIn's Post Inspector.
- **No feed, no comments, no embeds:**
  - Nothing that loads outside scripts, fonts or trackers, and nothing that sets cookies. The privacy policy says fise.tech sets no cookies.
  - Host any video on fise.tech itself, not on YouTube.
- **The title must point to a solution, not only name the problem.** For example, "Before You Train AI on Health Data, Verify the Permission", not "When You Buy Health Data, You Buy Its Liabilities". The solution must follow the wording rules below: no promised outcomes, and no "proof", "prove" or "guarantees".
- **Writing style:**
  - plain American English and short sentences;
  - the article title in Title Case;
  - headings in sentence case.

## Wording rules

- **ConsentAuth documents and notifies; it does not enforce.** Write "ConsentAuth records verifiable permission…", not "gives permission" or "blocks".
- **Never write "proof", "prove", "proves" or "guarantees".** Write "show" instead: "how will you show you have permission…".
- **No promised outcomes,** such as "greatly reduces liability". Say what the product records, for example "so you and your partners can show where each permission came from".
- **Write "patient or user" when describing ConsentAuth.** When reporting a case, use the parties' own terms, for example "patients".
- **Do not promise HIPAA compliance.**
- **Never suggest asking a lawyer or counsel.**

## Claims about companies and lawsuits

- **Report allegations as allegations:**
  - "class actions claim…", "the lawsuits allege…", "according to the complaint…", "per complaint";
  - never state as fact what a court has not decided, such as "permissions were missing".
- **Check every fact against a source before publishing.** Read the source itself; a search summary is not enough. Prefer primary sources: court complaints, attorney general press releases, company announcements. When sources differ, leave the number out. For example, the Barone complaint says both "three months" and "two months", so the article says "soon after".
- **Name the right party:**
  - The plaintiffs in the Tempus cases are patients. AstraZeneca is a defendant next to Tempus; it is not suing Tempus.
  - Ambry collected the data with permission for testing. The complaint says the forced transfer happened at step 2.
- **End every article with a Sources section:**
  - a numbered list with `{: .sources}` on the line after it;
  - each entry gives the page's exact headline, linked, then the publisher and date;
  - cite court cases by name and number, without a link, unless there is a free, stable public copy. Example: *Barone v. Tempus AI, Inc.*, No. 1:26-cv-03516 (N.D. Ill., complaint filed March 30, 2026);
  - check that each link opens the article itself, not a redirect to a home page.

## The data-chain graphic (`.flow`)

Use it to show how data moved and where permission stopped. The styles are in `css/articles.css`; the markup goes straight into the Markdown:

```html
<figure class="flow" aria-labelledby="flow-title">
  <p class="flow-title" id="flow-title">Missing verifiable permissions for steps 2, 3, and 4</p>
  <ol>
    <li class="s1">
      <span class="step">1 · Collected</span>
      <span class="who">Company name</span>
      <p class="what">One short sentence.</p>
      <span class="perm ok"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Permission for testing only</span>
    </li>
    <li class="s2">
      <span class="step">2 · Acquired</span>
      <span class="who">Company name</span>
      <p class="what">One short sentence.</p>
      <span class="perm missing"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span><span class="nowrap">No authorization</span> <span class="nowrap">per complaint</span></span></span>
    </li>
    <!-- s3 and s4 the same way -->
  </ol>
  <p class="flow-note">Steps 2 to 4 are based on allegations in pending class actions.</p>
</figure>
```

- **Step colors (risk rising):**
  - `s1` dark green `#166534`, white text;
  - `s2` yellow `#FDE047`, dark brown text;
  - `s3` orange `#F97316`, dark brown text;
  - `s4` red `#B91C1C`, white text.
- **Card:** light blue `#E0F2FE` with a `#BAE6FD` border.
- **Badges** sit on white inside each colored step:
  - green check: what was permitted, for example "Permission for testing only";
  - red cross: what was not authorized, credited to its source, for example "No authorization per complaint".
- **Keep each badge phrase whole** with `<span class="nowrap">`. Wrap the badge's text in a single `<span>`, because the badge lays out its children side by side.
- **Keep the note** saying the steps are allegations whenever the graphic names companies in a pending case.
- **Width:**
  - from 900 px, up to 1,080 px wide, wider than the text;
  - from 721 to 899 px, and in print or PDF, two steps per row;
  - on phones, one step per row.
- **Accessibility:** the graphic is text, so screen readers read it. Keep the `aria-labelledby` title and the `aria-hidden` icons.

## PDF of an article

Print the built page with Playwright on Letter paper, with backgrounds on. Hide the menu and the "All articles" link, keep the graphic and the lead image on one page each, and put a footer with "fise.tech/articles · ConsentAuth by FISE Technologies" and page numbers.
