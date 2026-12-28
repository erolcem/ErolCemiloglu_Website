# erolcemiloglu.com

The public website: plain pages, built with [Astro](https://astro.build) from Markdown files. It has no database, and visitors meet no sign-in.

## To edit with the form

Open `/admin` on the site, on a phone or a computer. The form writes the files that the rest of this page describes.

1. The first time on each device, sign in with a GitHub token that reaches this repository alone. The form links to the page that creates one.
2. Choose **New**, or an entry that exists. The form covers projects, posts, experience, the pages and the details at the foot of the site. For the opening of an entry, choose a video twice: first under Picture, which takes a still from it, and then under Video, which makes it small and silent. Within a text, use **Insert**. Every way removes the place and time of the recording before anything leaves the device.
3. **Save** opens a pull request, which is built and checked, with a preview. **Publish** merges it, and the site rebuilds itself.

The form on a preview is a trial. It asks for no sign-in, and keeps its changes in that browser.

`npm run admin` opens the form on your computer, where Chrome can edit the files of your own copy without a token.

## To change the words by hand

Every text is a file under `src/content/`. Edit the file on GitHub or on your computer, and the site rebuilds itself once the change reaches `master`.

| To change | Edit |
| --- | --- |
| A project | `src/content/work/` |
| A position, a degree, some teaching or a paper, with `website` if the organisation's name should link to its home page, and a picture or a video as for a project | `src/content/experience/` |
| A blog post | `src/content/posts/` |
| The heading, the description and the text of a page. The menu takes its words from the headings | `src/content/pages/` |
| Your name, role, email address, GitHub and LinkedIn | `src/content/site.json` |

A picture or a video can stand between the paragraphs of any text, alone on its line: `![What it shows](../../assets/media/name.mp4 "The caption")`. The words that say what it shows are required, and the caption is optional.

The menu names the blog, and `/blog` and the feed at `/feed.xml` exist, once a post without `draft: true` is there. A post needs a title, a date and a text. Without a `summary`, its first sentence serves. With `project: fluid-simulation`, the post and the page of that project link to each other.

## To add a project

1. Make a file in `src/content/work/` with a short name. The name becomes the permanent address, so `robot-gripper.md` appears at `/work/robot-gripper`.
2. Begin with the four fields that every project needs. It then appears by name on Home, unless you set `home: false`, and as a row on Work:

   ```yaml
   ---
   title: A gripper for thin pipes
   summary: One or two sentences on what it is.
   start: "2026-03"
   order: 4
   ---
   ```

3. Add whatever else is true of it. `src/content.config.ts` explains every field.

   | Field | What it does |
   | --- | --- |
   | `home` | With `home: false`, the project stands on Work but not on Home. Without it, Home shows the project. |
   | `result` | States the outcome in a few words. |
   | `measure` | Draws a measured result as bars to scale. Where the unit is `s` and no value is over 60, each bar fills in the time that it measures. `voice-controlled-handover.md` has an example. |
   | `stages` | Draws the parts of a system in order. |
   | `part`, `outcome`, `trouble` | State what you did yourself, what resulted and what went wrong, in plain paragraphs below the text. Each appears once it is written. |
   | `repo` | Links a public repository on GitHub, written as `owner/name`, with its language and last change. |
   | `poster`, `alt`, `caption` | Show a picture from `src/assets/media/`. |
   | `video` | Shows a silent MP4 from the same folder in place of the picture. Keep it under 3 MB, and remove its hidden data first: `ffmpeg -i in.mov -map 0:v:0 -an -map_metadata -1 -vf scale=1280:-2 out.mp4`. |

4. Write below the second `---`, or fill in one of the three parts above, to give the project a page of its own. Answer the same questions as the others: the problem, what you did, what governed the design, what you rejected and what resulted.

Home names its projects by `order` and opens with the first. The screen beside the names shows a project's picture, or its `result` or the name of its repository if it has none.

A project marked `draft: true` stays off the site. This repository is public, however, so anybody can read a draft here. Nothing confidential belongs in it.

If you ever rename a project's file, add a redirect from the old address in `vercel.json`.

## To see the site on your computer

```sh
cd frontend
npm install
npm run dev      # shows drafts, and yellow notes where something is missing
npm run needs    # lists everything that is missing
npm run av1      # makes smaller copies of new videos, and needs ffmpeg
npm run build    # builds the site and checks it, as the host does
```

`npm run build` refuses a site that has a broken link, an undescribed picture, unfinished text, a link to a closed repository, a trace of a key, a file over 3 MB, a preview picture of the wrong size, or a picture or video that may reveal where it was taken. The host keeps the previous version online when a build is refused.

The reasons behind the design are in [docs/design-decisions.md](../docs/design-decisions.md).
