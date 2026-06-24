import {Config} from '@remotion/cli/config';

// PNG (lossless), not JPEG: per-frame JPEG compression visibly softens and "rings" sharp
// typography, especially large bold text on a flat background (e.g. title cards). Each
// frame is compressed independently, so as text edges shift by sub-pixel amounts under
// any continuous animation (Ken Burns push-ins, pans), the ringing pattern varies
// frame-to-frame in a way that reads as shimmer/judder in playback — confirmed by
// comparing a rendered MP4's extracted frames against lossless `remotion still` output of
// the same frame. Renders are short here, so the file-size/speed cost of PNG is worth it.
Config.setVideoImageFormat('png');
Config.setOverwriteOutput(true);
