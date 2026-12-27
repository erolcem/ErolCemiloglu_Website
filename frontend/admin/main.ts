// The editing form at /admin. It runs wholly in the browser of the person who opens it:
// the site has no server behind it, and visitors' pages load none of this.
import { init, registerEditorComponent } from '@sveltia/cms';
import { config } from './config';
import { inText } from './in-text';
import { releaseDatabaseWhenHidden } from './storage';
import { prepareChosenVideos } from './video';

releaseDatabaseWhenHidden();
prepareChosenVideos();
for (const component of inText) registerEditorComponent(component);
init({ config });
