// The fields of the form. They follow src/content.config.ts, which has the last word:
// the build refuses an entry that does not satisfy it.
import type { CmsConfig, Field } from '@sveltia/cms';

// Entries name their pictures by the path from the entry, as Astro expects.
const media = { media_folder: '/frontend/src/assets/media', public_folder: '../../assets/media' };

const publicAtOnce = 'The repository is public, so anybody can read an entry there from its first save, even a draft.';

const month: [string, string] = ['^\\d{4}(-(0[1-9]|1[0-2]))?$', 'Write a year, or a year and month such as 2026-03.'];

const text = (name: string, label: string, more: Partial<Field> = {}) => ({ name, label, widget: 'string', ...more }) as Field;
const optional = { required: false } as const;
// An optional field that is open from the start. Without a default, it would first ask to be set.
const open = { required: false, default: '' } as const;

const dates: Field[] = [
  text('start', 'Began', { pattern: month, hint: 'A year and month such as 2026-03, or a year.' }),
  text('end', 'Ended', { ...open, pattern: month, hint: 'Leave this empty while it continues.' }),
];

// These appear once there is a picture, and its words are then required.
const withPicture = { field: 'poster', pattern: '.' };

const picture: Field[] = [
  {
    name: 'poster',
    label: 'Picture',
    widget: 'image',
    ...open,
    accept: 'image/*,video/*',
    choose_url: false,
    hint: 'Choose a picture, or, for a video, choose the video here first to take a still from its beginning. It is made smaller, and the place and time of the recording are removed.',
  },
  text('alt', 'What the picture shows', { condition: withPicture, hint: 'For readers who cannot see it.' }),
  text('caption', 'Caption', { condition: withPicture, hint: 'Printed below the picture.' }),
  {
    name: 'video',
    label: 'Video',
    widget: 'file',
    ...open,
    condition: withPicture,
    accept: 'video/*',
    choose_url: false,
    hint: 'Up to a minute. It is made small and silent before it leaves this device, and the place and time of the recording are removed.',
  },
];

const last: Field[] = [
  { name: 'draft', label: 'Draft', widget: 'boolean', default: false, hint: `Keeps this off the site. ${publicAtOnce}` },
  { name: 'needs', label: 'Still missing', label_singular: 'note', widget: 'list', ...optional, on_demand: true, field: text('note', 'Note'), hint: 'Notes on what is still to be written. The site never shows them, but the public repository does.' },
];

const body: Field = {
  name: 'body',
  label: 'Text',
  widget: 'richtext',
  ...open,
  buttons: ['bold', 'italic', 'link', 'heading-two', 'heading-three', 'bulleted-list', 'numbered-list', 'code'],
  editor_components: ['picture', 'video', 'table', 'code-block'],
};

const paragraphs = (name: string, label: string, hint: string): Field => ({ name, label, widget: 'text', ...open, hint });

const page = (name: string, label: string) => ({
  name,
  label,
  file: `frontend/src/content/pages/${name}.md`,
  fields: [text('title', 'Heading'), text('description', 'Description', { hint: 'Shown by search engines, in at most 200 characters.', maxlength: 200 }), last[1], body],
});

export const config: CmsConfig = {
  load_config_file: false,
  app_title: 'Edit the website',
  logo: { src: '/favicon.svg' },
  site_url: 'https://erolcemiloglu.com',
  // The trial keeps every change in the browser. Otherwise a change goes to GitHub, with a
  // token that its owner creates, that reaches this repository alone and stays in the browser.
  backend: __TRIAL__
    ? { name: 'test-repo' }
    : { name: 'github', repo: 'erolcem/ErolCemiloglu_Website', branch: 'master', auth_methods: ['token'], squash_merges: true },
  // Each change becomes a pull request first, so that it is checked and can be looked at before it is published.
  publish_mode: { type: 'editorial_workflow', stages: ['draft', 'pending_publish'] },
  media_folder: media.media_folder,
  public_folder: '/media', // Never used, since every collection names its own.
  media_libraries: {
    default: {
      config: {
        max_file_size: 3_000_000,
        slugify_filename: true,
        transformations: { raster_image: { format: 'webp', quality: 85, width: 2000, height: 2000 } },
      },
    },
    stock_assets: false,
    image_creation: false,
    youtube: false,
  },
  output: { omit_empty_optional_fields: true, unset_optional_fields: true },
  editor: { preview: false, assistant: false },
  collections: [
    {
      // The private board opens this collection and `blog` with a new entry filled in, by an address such as
      // /admin#/collections/work/new?title=…&summary=…&start=…&body=… so these names must stay.
      name: 'work',
      label: 'Projects',
      label_singular: 'Project',
      description: publicAtOnce,
      icon: 'precision_manufacturing',
      folder: 'frontend/src/content/work',
      ...media,
      slug: { template: '{{title}}', editable: ['create'], hint: 'The permanent address of the page, after /work/.' },
      preview_path: 'work/{{slug}}',
      reorder: { key: 'order' },
      fields: [
        text('title', 'Title'),
        { name: 'summary', label: 'Summary', widget: 'text', maxlength: 200, hint: 'One or two sentences on what it is.' },
        ...dates,
        { name: 'order', label: 'Position in the list', widget: 'number', value_type: 'int', min: 1, default: 100, hint: 'The first is the one that Home shows when it opens.' },
        ...picture,
        text('role', 'Your role', { ...optional, on_demand: true }),
        text('result', 'Result', { ...optional, on_demand: true, maxlength: 60, hint: 'What came of it, in a few words.' }),
        text('repo', 'Repository', { ...optional, on_demand: true, pattern: ['^[\\w.-]+/[\\w.-]+$', 'Write it as owner/name.'], hint: 'A public repository on GitHub, as owner/name.' }),
        text('language', 'Main language', { ...optional, on_demand: true, hint: 'Only if GitHub names the wrong one.' }),
        { name: 'tools', label: 'Built with', label_singular: 'tool', widget: 'list', ...optional, on_demand: true, field: text('tool', 'Tool') },
        {
          name: 'links', label: 'Links', label_singular: 'link', widget: 'list', ...optional, on_demand: true, summary: '{{label}}',
          fields: [text('label', 'Words'), text('url', 'Address', { type: 'url' })],
        },
        {
          name: 'stages', label: 'Stages of the system', label_singular: 'stage', widget: 'list', ...optional, on_demand: true, summary: '{{name}}', hint: 'Drawn in order as a diagram.',
          fields: [text('name', 'Name'), text('detail', 'Detail')],
        },
        {
          name: 'measure', label: 'Measured result', widget: 'object', ...optional, on_demand: true, hint: 'Drawn as bars to scale.',
          fields: [
            text('what', 'What was measured'),
            text('unit', 'Unit'),
            text('basis', 'What the measurement rests on'),
            { name: 'values', label: 'Values', label_singular: 'value', widget: 'list', min: 2, summary: '{{label}}: {{value}}', fields: [text('label', 'Label'), { name: 'value', label: 'Value', widget: 'number', value_type: 'float', min: 0 }] },
          ],
        },
        { ...body, hint: 'The problem, how it works and what governed the design. The project has a page of its own once this or one of the next three is written.' } as Field,
        paragraphs('part', 'Your own part', 'What you did yourself, as distinct from what the others did. It appears below the text under “My part”. Leave it empty if the text already says it.'),
        paragraphs('outcome', 'What resulted', 'What came of it, with numbers where you have them. Leave it empty if the text already says it.'),
        paragraphs('trouble', 'What went wrong', 'One failure or limit, why it arose, and what you did or would now change. An admitted limit makes the rest easier to believe.'),
        ...last,
      ],
    },
    {
      name: 'blog',
      label: 'Blog',
      description: publicAtOnce,
      label_singular: 'Post',
      icon: 'article',
      folder: 'frontend/src/content/posts',
      ...media,
      slug: { template: '{{title}}', editable: ['create'], hint: 'The permanent address of the post, after /blog/.' },
      preview_path: 'blog/{{slug}}',
      sortable_fields: { fields: ['date', 'title'], default: { field: 'date', direction: 'descending' } },
      fields: [
        text('title', 'Title'),
        { name: 'summary', label: 'Summary', widget: 'text', ...open, maxlength: 200, hint: 'One or two sentences, shown in the list of posts and by search engines. If it is empty, the first sentence of the text serves.' },
        { name: 'date', label: 'Date', widget: 'datetime', type: 'date', format: 'YYYY-MM-DD', default: '{{now}}' },
        { name: 'project', label: 'About the project', widget: 'relation', ...open, collection: 'work', value_field: '{{slug}}', display_fields: ['title'], search_fields: ['title'], hint: 'The post and the page of this project then link to each other.' },
        ...picture,
        { ...body, required: true, hint: 'Pictures and videos can stand between the paragraphs.' } as Field,
        ...last,
      ],
    },
    {
      name: 'experience',
      label: 'Experience',
      label_singular: 'Entry',
      description: publicAtOnce,
      icon: 'work_history',
      folder: 'frontend/src/content/experience',
      ...media,
      slug: { template: '{{title}}', editable: ['create'] },
      sortable_fields: { fields: ['start', 'title'], default: { field: 'start', direction: 'descending' } },
      view_groups: [{ name: 'section', label: 'Section', field: 'section' }],
      fields: [
        text('title', 'Title'),
        text('organisation', 'Organisation'),
        text('website', 'Its website', { ...optional, on_demand: true, type: 'url', pattern: ['^https://', 'Begin with https://.'] }),
        { name: 'section', label: 'Section', widget: 'select', options: ['Positions', 'Teaching', 'Publications', 'Education'] },
        ...dates,
        ...picture,
        ...last,
        body,
      ],
    },
    {
      name: 'pages',
      label: 'Pages',
      icon: 'web',
      ...media,
      files: [page('home', 'Home'), page('about', 'About'), page('work', 'Work'), page('experience', 'Experience'), page('blog', 'Blog'), page('not-found', 'Page not found')],
    },
    {
      name: 'details',
      label: 'Site details',
      icon: 'badge',
      files: [
        {
          name: 'site',
          label: 'Name, email address and links',
          file: 'frontend/src/content/site.json',
          fields: [
            text('name', 'Name'),
            text('role', 'Role', { hint: 'Shown at the foot of every page and by search engines.' }),
            text('place', 'Place'),
            text('email', 'Email address', { ...open, type: 'email', hint: 'Shown to everybody. Leave it empty to show none.' }),
            { name: 'cv', label: 'CV', widget: 'file', ...open, accept: 'application/pdf', choose_url: false, media_folder: '/frontend/public', public_folder: '/', hint: 'A PDF file. Remove your street address and telephone number from it first.' },
            text('github', 'GitHub', { type: 'url', pattern: ['^https://', 'Begin with https://.'] }),
            text('linkedin', 'LinkedIn', { type: 'url', pattern: ['^https://', 'Begin with https://.'] }),
          ],
        },
      ],
    },
  ],
};
