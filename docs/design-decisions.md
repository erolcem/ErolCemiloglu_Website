# Design decisions

Each entry gives the choice, the reason for it and what was rejected. All of them are open to change.

## The site is made of plain files

**Choice.** Astro turns Markdown files into HTML when the site is built. The host only serves the files.

**Reason.** The pages are meant to last ten years. A plain file needs no upkeep, any host can serve it, and there is nothing behind it to attack. The former pages read a database on a free plan, which pauses when it is not used.

**Rejected.** Next.js can also export plain pages, but it brings the machinery of a full application. A hosted site builder would keep the writing in a form that is hard to take elsewhere.

## The site stays in this repository

**Choice.** The new site replaces the old one in `frontend/`, and `vercel.json` tells the host that it is now an Astro site.

**Reason.** The repository is already connected to the host and the domain, so merging one pull request makes the change and reverting it undoes the change.

**Rejected.** A fresh repository would be smaller, because this one's history holds about 270 MB of old media. It can still be made later, since the site is a folder of files. Rewriting this history was rejected because it would break every existing copy.

## Every project answers the same questions

**Choice.** A project page gives the problem, the author's own part, what governed the design and what resulted. The facts stand in a fixed place beside the text.

**Reason.** A reader who opens a portfolio wants to know what one person did and how well it worked. Fixed questions also make a gap obvious to the writer.

**Rejected.** The former page of cards mixed jobs, degrees and projects, so each looked like the others. The page of skills is gone as well, because a tool is more convincing beside the work that used it.

## A gap is visible to the writer and invisible to the reader

**Choice.** Each file can list what it still `needs`. The notes appear in yellow while the site is being written, and the published pages leave them out.

**Reason.** The former site published "TBA". Here a missing fact cannot reach a reader by accident, because `scripts/check.mjs` searches the finished pages for the notes and refuses the build if it finds one.

**Rejected.** Placeholder text, and a list of gaps kept in a separate document that would fall out of date.

## The build checks itself

**Choice.** The build fails on a broken internal link, a missing title or description, an undescribed picture, unfinished text, a trace of a key, an inline script or a file over 3 MB.

**Reason.** When a build fails, the host keeps the previous version online. A mistake therefore costs a delay and never a broken page.

**Rejected.** Checking links to other sites in the build, because a fault on somebody else's server would then block a correct change here.

## Video plays quietly and can be stopped

**Choice.** A clip plays without sound while it is in view and has a pause button. Readers who have asked their device for less motion see a still picture with the browser's own controls.

**Reason.** Moving machines are the best evidence on the site, but motion that cannot be stopped makes a page hard to read for some people. Each clip is under 1.5 MB, and one is fetched only when it is about to play. The button is small and stands in a corner, because the first one covered much of the picture on a phone.

**Rejected.** Animated GIFs, which cannot be paused and are several times larger, and an embedded player, which would let another company follow the readers. On a project's own page the reader once had to start the clip, but it is now the same clip that was already moving on Home, so stopping it there would look like a fault.

## The page is black and the footage carries the colour

**Choice.** Every page is black, with white and grey text in one typeface, Host Grotesk, which is stored with the site. Lines, buttons and diagrams have no colour of their own.

**Reason.** The recordings of machines are the only colour on the page, so the eye goes to the work. One typeface served from the same address loads quickly and tells no third party who is reading.

**Rejected.** A light setting beside the dark one, because the footage was judged against black. Three earlier Home pages with hand-made opening pictures were also rejected: a picture made for one page has to be made again when the work changes, whereas this design is drawn from the content.

## Home is one viewer

**Choice.** Home names every project in a list, beside one screen that shows the footage, the result, the stages and the code of the chosen one. On a computer the pointer or the keyboard chooses. On a wide touch screen the first tap on a name shows the project, and a second opens it. On a phone the screen stays at the top, and the list chooses as it scrolls beneath. Work keeps every summary in plain rows.

**Reason.** A visitor sees the extent of the work on the first screen, and each new project adds one line. Evidence always appears in the same place, so projects are easy to compare. The page scrolls in the ordinary way, because people lose their way on pages that take control of scrolling. The arrangement was tested with thirty projects.

**Cost.** A visitor who never moves the pointer sees the evidence for the first project only, which is why the strongest one comes first and why Work exists. A project without footage shows a few words on a plain panel.

**Rejected.** The first version of this site gave three projects a large place each and listed the others below. On a laptop it cut the first clip in half and hid everything else. Two other directions were built and compared: a tightened form of that version, which grows long, and a wall of tiles sized by their evidence, which is the least calm.

## A measured time runs at its true speed

**Choice.** A bar that stands for seconds fills in that many seconds. The figures are always visible, and the bars can be run again.

**Reason.** A reader who waits ten seconds more for one bar than for the other understands the result in a way that two still bars do not give.

**Rejected.** Figures that count upwards, because a reader who looks at the wrong moment would read a false result.

## Experience is drawn on one scale of years

**Choice.** Positions, teaching, papers and degrees stand in one list, the latest first, each with a bar on the same scale of years. The bars come from the dates in the files.

**Reason.** Several of them overlapped, and a list of dates hides that.

**Rejected.** Separate sections for each kind, which split one period of time into four places. On a phone the bars are left out, because the dates alone are clearer at that width.

## A clip grows into its project's page

**Choice.** The browser's own transition between pages carries the chosen clip from Home into the project's page and back.

**Reason.** The reader sees that the page belongs to the clip just chosen. It takes a few lines of style and no library, and a browser that lacks it shows an ordinary change of page.

**Rejected.** A library for page transitions, which would have to be kept up to date and would take over the links.

## A project is one file

**Choice.** A project needs a title, a summary, a date and a position. A picture, a result, a measurement, stages, a repository and a text are each optional, and the pages arrange themselves by what is there.

**Reason.** A small project can be added in a minute, and it can grow into a large one without moving.

**Rejected.** A separate list of smaller pieces, which is where they were at first, because each would have had to be rewritten to be promoted.

## The form writes the same files

**Choice.** The form at `/admin` is [Sveltia CMS](https://sveltiacms.app), built from its package and served by this site. It runs in the editor's browser and writes to GitHub with a token that its owner creates for this repository alone. Every change is a pull request first.

**Reason.** Adding a project becomes as easy as with a database, yet no server is added that could fail, and no other company can write to the repository. A pull request means that a change is checked before anybody sees it.

**Cost.** The token stays in the browser of each device that is used, so a lost device means revoking it on GitHub. The page `/admin` also needs looser style rules than the rest, which is why `vercel.json` gives it a policy of its own.

**Rejected.** Pages CMS, because it needs either a server and a database here or a company with write access. A database, because the pages would then depend on it.

## Recordings are cleaned before they leave the device

**Choice.** `admin/video.ts` makes a chosen video small, silent and free of hidden data before the form receives it. The build refuses a picture or a video that still holds such data.

**Reason.** A phone writes the place of recording into the file. A public repository keeps everything that ever enters it, so cleaning a file during the build would come too late.

**Rejected.** A video service, because it would place another company between the site and its readers.

## Repository facts are read when the site is built

**Choice.** `scripts/repos.mjs` asks GitHub for the language and the last change of each repository. The answers are kept in `src/repos.json`, and the stored values stand if GitHub does not answer. A repository that visitors cannot open loses its link.

**Reason.** The facts stay true without anybody typing them, and no reader's browser has to call GitHub.

**Rejected.** Counts of stars and graphs of activity, because neither says whether the work was good.

## Addresses are permanent

**Choice.** A project's address is the name of its file. The old addresses `/projects`, `/skills`, `/contact` and the two linked documents redirect to their successors.

**Reason.** Most pages that disappear from the web do so because an address changed within a site that still works.

**Rejected.** Dates or categories in addresses, because both tend to change.

## Strict browser rules

**Choice.** The content security policy in `vercel.json` allows scripts, styles, pictures and fonts from this site alone. There are no cookies and no visitor statistics.

**Reason.** The site needs nothing from elsewhere, so forbidding it costs nothing and closes the usual ways of injecting code.

**Rejected.** Visitor statistics. They could be added later if a question arises that they would answer.

## Upkeep comes as proposals

**Choice.** The site builds on Node 24. Each month GitHub proposes updates of the parts that the build uses, and every proposal is built and examined before it can be accepted. Each week a visit to both addresses, with and without `www`, opens an issue if one of them fails.

**Reason.** The published pages do not wear out, but the tools that build them do. A host stops accepting an old version of Node some time after its support ends, and the next edit would then fail to publish. Support for Node 24 ends in April 2028, so the version in `package.json` and `check.yml` must be raised before then.

**Rejected.** Accepting updates automatically, because a page can pass the examination and still look wrong. An outside monitoring service, because it would be one more account to keep.

## Everything on a page can be edited

**Choice.** Every sentence that is about Erol stands in a file under `src/content/`, and the form offers all of them. Only the labels of the layout, such as "When" and "Built with", remain in the code.

**Reason.** Improving a sentence should never require a programmer.

**Rejected.** Pages assembled freely from blocks in the form, because the layout would then depend on every edit.

## The blog appears with its first post

**Choice.** A post is a file with a title, a summary, a date and a text that may hold pictures, short silent clips, tables and code. The list, and its name in the menu, exist once a post is published.

**Reason.** An empty section makes a site look abandoned.

**Rejected.** Comments, tags and counts of readers, because each needs either a server or upkeep, and a few posts gain nothing from them.

## The form lets go of its database when it is out of sight

**Choice.** A tab with the form closes its connection to the browser's database as soon as the tab is hidden, and opens it again when it is next needed (`frontend/admin/storage.ts`).

**Reason.** A phone suspends hidden tabs. A suspended tab that still held the database kept every other tab waiting, and the form stopped with "Timed out opening the database".

**Rejected.** Asking for one tab only, because the next forgotten tab would bring the error back.

## A place for one's own part and for what went wrong

**Choice.** A project may state three things below its text, each under its own heading: what Erol did, what resulted and what went wrong. A heading appears only once its words are written.

**Reason.** Several projects are the work of a team, and a reader cannot otherwise tell whose work is whose. An admitted failure also makes the claims beside it easier to believe.

**Rejected.** Headings that stand empty until they are filled, because they would show visitors what is missing.

## A feed, and posts tied to projects

**Choice.** The blog has a feed at `/feed.xml`. Every page announces it in its head, and none shows a link to it. A post may name one project, and the two pages then link to each other.

**Reason.** A feed lets somebody follow the blog without giving an address. A finished project can go on gaining evidence through later posts. A visible link would lead most visitors to a page of code, whereas a feed reader finds the feed from the address of the site.

**Rejected.** A newsletter, because it would mean keeping other people's addresses.

## Smaller copies of the videos

**Choice.** A video may have a second copy in the AV1 format, which `npm run av1` makes. It is kept only if it is at least 15 per cent smaller and nearly identical. A browser that cannot play it takes the plain video.

**Reason.** Four of the first seven videos lose between 40 and 70 per cent of their size, so that readers on a phone load less.

**Rejected.** Making the copies whenever the site is built, because the host has no program for it. A video added by the form therefore appears without a copy at first, and loses nothing else by it.

## No CV on the site

**Choice.** The site offers no CV. Erol gives one only when asked for it.

**Reason.** The pages already say what a CV would say, and a second account of the same facts would have to be kept in step with them.

## Home shows a choice of projects

**Choice.** Each project may be left off Home, while Work lists all of them. A project appears on Home unless it says otherwise. If none is chosen, Home shows the first.

**Reason.** Home serves as the highlights, and a short list is read more readily than a complete one.

**Rejected.** A separate list of highlights, because it would have to be kept in step with the projects.

## The timeline glows and keeps its bars visible

**Choice.** The bars in Experience, and the bright bar of a measured result, have a white glow. An entry that still continues glows most. No bar is narrower than 10 pixels. The years stay at the top while the entries pass, and labels that would touch are left out. A phone shows the timeline as well.

**Reason.** The scale grows by itself with every year, so each bar shrinks. One month on a scale of fifteen years is two pixels wide on a phone, and light around so small a mark lets the eye find it.

**How.** A bar is two rectangles from the same start: one with the true width, and one of 10 pixels. The scale ends 10 pixels before the edge, so that a bar at the very end keeps its date and stays inside.

**Rejected.** A coloured glow, because the only colour belongs to the footage. A pulsing glow, because movement beside text distracts from reading.

## Experience is ordered by when things ended

**Choice.** What still continues comes first, and then what ended last. Of two entries that ended together, the one that began later comes first.

**Reason.** A long position that ended recently says more about the present than a short one that began later and ended long ago.

**Rejected.** The order by start, which was used at first, because it put a position held until recently beneath short ones that were already over.
