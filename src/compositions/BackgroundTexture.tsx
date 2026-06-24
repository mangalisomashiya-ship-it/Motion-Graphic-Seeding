import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {GrainOverlay} from '../lib/GrainOverlay';

// A full-frame, opaque cinematic background plate: dark gradient base,
// a slow diagonal "scan" sweep, scanlines, film grain, a slow tension
// pulse, and a vignette. Loops cleanly over its full duration.
export const BackgroundTexture: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps} = useVideoConfig();

  const sweepProgress = (frame / durationInFrames) * 130 - 15;
  const pulse = Math.sin((frame / fps) * 0.6) * 0.5 + 0.5;

  return (
    <AbsoluteFill style={{backgroundColor: '#05070a'}}>
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 50% 40%, #10181f 0%, #060a0d 55%, #020304 100%)',
        }}
      />

      <AbsoluteFill
        style={{
          background: `linear-gradient(115deg, transparent ${sweepProgress - 15}%, rgba(120,170,190,0.08) ${sweepProgress}%, transparent ${sweepProgress + 15}%)`,
        }}
      />

      <AbsoluteFill
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 3px)',
        }}
      />

      <AbsoluteFill
        style={{
          backgroundColor: `rgba(${30 + pulse * 10}, ${50 + pulse * 5}, ${40 - pulse * 10}, ${0.04 + pulse * 0.03})`,
          mixBlendMode: 'color',
        }}
      />

      <GrainOverlay opacity={0.07} />

      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(0,0,0,0.55) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
