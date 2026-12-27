# erolcemiloglu.com

The public website: plain pages, built with [Astro](https://astro.build) from Markdown files. It has no database, no sign-in and no key.

## To change the words

Every text is a Markdown file under `src/content/`. Edit the file on GitHub or on your computer, and the site rebuilds itself once the change reaches `master`.

| To change | Edit |
| --- | --- |
| A project | `src/content/work/` |
| A position, a degree, some teaching or a paper | `src/content/experience/` |
| The paragraph on Home, the text of About, the smaller pieces under Work | `src/content/pages/` |
| Your email address, CV, GitHub and LinkedIn | `src/site.ts` |

## To add a project

1. Copy a file in `src/content/work/` and give it a short name. The name becomes the permanent address, so `robot-gripper.md` appears at `/work/robot-gripper`.
2. Put a picture in `src/assets/media/` and name it under `poster`. A video with the same name as the project, such as `robot-gripper.mp4`, is used automatically. Keep it under 3 MB.
3. Fill in the fields at the top and answer the same questions as the other projects: the problem, what you did, what governed the design, what you rejected and what resulted.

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

`npm run build` refuses a site that has a broken link, an undescribed picture, unfinished text, a trace of a key or a file over 3 MB. The host keeps the previous version online when a build is refused.

The reasons behind the design are in [docs/design-decisions.md](../docs/design-decisions.md).
