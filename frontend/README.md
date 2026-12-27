# erolcemiloglu.com

The public website: plain pages, built with [Astro](https://astro.build) from Markdown files. It has no database, no sign-in and no key.

## To change the words

Every text is a Markdown file under `src/content/`. Edit the file on GitHub or on your computer, and the site rebuilds itself once the change reaches `master`.

| To change | Edit |
| --- | --- |
| A project | `src/content/work/` |
| A position, a degree, some teaching or a paper, with `website` if the organisation's name should link to its home page, and a picture or a video as for a project | `src/content/experience/` |
| The opening of Home, the text of About | `src/content/pages/` |
| Your email address, CV, GitHub and LinkedIn | `src/site.ts` |

## To add a project

1. Make a file in `src/content/work/` with a short name. The name becomes the permanent address, so `robot-gripper.md` appears at `/work/robot-gripper`.
2. Begin with the four fields that every project needs. It then appears by name on Home and as a row on Work:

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
   | `result` | States the outcome in a few words. |
   | `measure` | Draws a measured result as bars to scale. Where the unit is `s` and no value is over 60, each bar fills in the time that it measures. `voice-controlled-handover.md` has an example. |
   | `stages` | Draws the parts of a system in order. |
   | `repo` | Links a public repository on GitHub, written as `owner/name`, with its language and last change. |
   | `poster`, `alt`, `caption` | Show a picture from `src/assets/media/`. A video there with the same name as the project, such as `robot-gripper.mp4`, is used automatically. Keep it under 3 MB. |

4. Write below the second `---` to give the project a page of its own. Answer the same questions as the others: the problem, what you did, what governed the design, what you rejected and what resulted.

Home names every project by `order` and opens with the first. The screen beside the names shows a project's picture, or its `result` or the name of its repository if it has none.

A project marked `draft: true` stays off the site. This repository is public, however, so anybody can read a draft here. Nothing confidential belongs in it.

If you ever rename a project's file, add a redirect from the old address in `vercel.json`.

## To see the site on your computer

```sh
cd frontend
npm install
npm run dev      # shows drafts, and yellow notes where something is missing
npm run needs    # lists everything that is missing
npm run build    # builds the site and checks it, as the host does
```

`npm run build` refuses a site that has a broken link, an undescribed picture, unfinished text, a link to a closed repository, a trace of a key or a file over 3 MB. The host keeps the previous version online when a build is refused.

The reasons behind the design are in [docs/design-decisions.md](../docs/design-decisions.md).
