// The editing form at /admin. It runs wholly in the browser of the person who opens it:
// the site has no server behind it, and visitors' pages load none of this.
import { init } from '@sveltia/cms';
import { config } from './config';
import { prepareChosenVideos } from './video';

prepareChosenVideos();
init({ config });
