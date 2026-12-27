// Prepares a chosen video before the form sees it. A phone's recording is far too large for the
// site, and hides the place where it was filmed. Anything committed to the public repository stays
// in its history, so the work must be done here, on the device, rather than in the build.
import { ALL_FORMATS, BlobSource, BufferTarget, CanvasSink, Conversion, Input, Mp4OutputFormat, Output, Quality } from 'mediabunny';

const LONGEST_SECONDS = 60;
const LARGEST_SIDE = 1280;
const TARGET_BYTES = 2_400_000; // The build refuses more than 3 MB.

const isVideo = (file: File) => file.type.startsWith('video/') || /\.(mov|mp4|m4v|webm|mkv)$/i.test(file.name);
const rename = (file: File, extension: string) => file.name.replace(/\.[^.]+$/, '') + extension;

// Even numbers, which H.264 requires, and never larger than the original.
function fit(width: number, height: number, side: number) {
  const scale = Math.min(1, side / Math.max(width, height));
  return { width: 2 * Math.round((width * scale) / 2), height: 2 * Math.round((height * scale) / 2) };
}

async function open(file: File) {
  const input = new Input({ formats: ALL_FORMATS, source: new BlobSource(file) });
  const track = await input.getPrimaryVideoTrack();
  if (!track) throw new Error('This file holds no video.');
  if (!(await track.canDecode())) throw new Error('This browser cannot read this kind of video. Safari can read the recordings of an iPhone.');
  return { input, track, size: fit(await track.getDisplayWidth(), await track.getDisplayHeight(), LARGEST_SIDE) };
}

async function still(file: File) {
  const { input, track, size } = await open(file);
  try {
    const frame = await new CanvasSink(track, { ...size, fit: 'fill' }).getCanvas(await track.getFirstTimestamp());
    if (!frame) throw new Error('No still could be taken from this video.');
    const picture = document.createElement('canvas');
    Object.assign(picture, size);
    picture.getContext('2d')!.drawImage(frame.canvas, 0, 0);
    const blob = await new Promise<Blob | null>((resolve) => picture.toBlob(resolve, 'image/jpeg', 0.9));
    if (!blob) throw new Error('No still could be taken from this video.');
    return new File([blob], rename(file, '.jpg'), { type: 'image/jpeg' });
  } finally {
    input.dispose();
  }
}

async function clip(file: File, onProgress: (part: number) => void) {
  const { input, size } = await open(file);
  try {
    const seconds = await input.computeDuration();
    if (seconds > LONGEST_SECONDS) throw new Error(`This video lasts ${Math.round(seconds)} seconds. Trim it to ${LONGEST_SECONDS} seconds or fewer, then choose it again.`);
    const target = new BufferTarget();
    const conversion = await Conversion.init({
      input,
      output: new Output({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target }),
      video: {
        ...size,
        fit: 'fill',
        codec: 'avc',
        quality: new Quality({ bitrate: Math.min(2_500_000, Math.floor((TARGET_BYTES * 8) / seconds)) }),
        forceTranscode: true,
        allowTransformationMetadata: false,
      },
      audio: { discard: true },
      tags: {},
    });
    if (!conversion.isValid) throw new Error('This browser cannot make the video smaller. Try Chrome or Safari.');
    conversion.onProgress = onProgress;
    await conversion.execute();
    return new File([target.buffer!], rename(file, '.mp4'), { type: 'video/mp4' });
  } finally {
    input.dispose();
  }
}

// A small panel that says what is happening, above the form's own dialogs.
function notice() {
  const box = document.createElement('div');
  box.popover = 'manual';
  box.setAttribute('role', 'status');
  Object.assign(box.style, { position: 'fixed', inset: 'auto 1rem 1rem auto', maxWidth: '22rem', margin: '0', padding: '1rem', border: '1px solid #888', background: '#111', color: '#fff', font: '16px/1.4 system-ui' });
  (document.querySelector('dialog[open]') ?? document.body).append(box);
  box.showPopover();
  return {
    say: (words: string) => (box.textContent = words),
    close: () => box.remove(),
    fail: (words: string) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'Close';
      Object.assign(button.style, { display: 'block', marginTop: '.75rem', padding: '.5rem 1rem', font: 'inherit' });
      button.onclick = () => box.remove();
      box.setAttribute('role', 'alert');
      box.replaceChildren(words, button);
    },
  };
}

// `wanted` lists what the field accepts. A field that takes pictures gets a still.
async function prepare(files: File[], wanted: string) {
  const panel = notice();
  try {
    const ready: File[] = [];
    for (const file of files) {
      if (!isVideo(file)) ready.push(file);
      else if (wanted.includes('image/')) {
        panel.say('Taking a still from the video.');
        ready.push(await still(file));
      } else {
        panel.say('Making the video smaller.');
        ready.push(await clip(file, (part) => panel.say(`Making the video smaller: ${Math.round(part * 100)} per cent.`)));
      }
    }
    panel.close();
    return ready;
  } catch (error) {
    panel.fail(error instanceof Error ? error.message : 'The video could not be prepared.');
    return undefined;
  }
}

const transfer = (files: File[]) => {
  const data = new DataTransfer();
  for (const file of files) data.items.add(file);
  return data;
};

const prepared = new WeakSet<Event>();
const announce = (target: EventTarget, event: Event) => {
  prepared.add(event);
  target.dispatchEvent(event);
};

export function prepareChosenVideos() {
  // The window hears an event before the form does. The original is held back, and the form
  // is told of the prepared files as if they had been chosen.
  window.addEventListener(
    'change',
    async (event) => {
      const input = event.target;
      if (prepared.has(event) || !(input instanceof HTMLInputElement) || input.type !== 'file') return;
      const files = [...(input.files ?? [])];
      if (!files.some(isVideo)) return;
      event.stopImmediatePropagation();
      const ready = await prepare(files, input.accept);
      input.files = transfer(ready ?? []).files;
      if (ready) announce(input, new Event('change', { bubbles: true }));
    },
    true,
  );

  // Dropped and pasted files do not say which field they are for, so a video must be chosen instead.
  for (const type of ['drop', 'paste'] as const) {
    window.addEventListener(
      type,
      (event) => {
        const data = event instanceof DragEvent ? event.dataTransfer : (event as ClipboardEvent).clipboardData;
        if (![...(data?.files ?? [])].some(isVideo)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        notice().fail('Please choose a video with the button. It can then be made smaller, and its place of recording removed.');
      },
      true,
    );
  }
}
