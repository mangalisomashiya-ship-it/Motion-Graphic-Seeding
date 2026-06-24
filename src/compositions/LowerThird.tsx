import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {framesAt30fps} from '../lib/fps';

// Placeholder copy — swap per episode. Rendered on a transparent
// background so it can be exported as a PNG sequence / alpha video
// and composited directly over footage in Resolve.
const TAG = 'ECONOMICS · SOUTH AFRICA';
const TITLE = 'THE PRICE OF POWER';
const SUBTITLE = 'An Investigation — Economics & Power in South Africa';

export const LowerThird: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const barScale = spring({frame, fps, durationInFrames: framesAt30fps(20), config: {damping: 200}});
  const titleOpacity = interpolate(frame, [framesAt30fps(10), framesAt30fps(25)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleShift = interpolate(frame, [framesAt30fps(10), framesAt30fps(25)], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const subtitleOpacity = interpolate(frame, [framesAt30fps(20), framesAt30fps(35)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tagOpacity = interpolate(frame, [0, framesAt30fps(12)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const recDotOpacity = Math.floor(frame / framesAt30fps(15)) % 2 === 0 ? 1 : 0.3;

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      <div style={{position: 'absolute', left: 120, bottom: 160, fontFamily: 'Arial, Helvetica, sans-serif'}}>
        <div style={{opacity: tagOpacity, display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14}}>
          <div
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              backgroundColor: '#d33b3b',
              opacity: recDotOpacity,
            }}
          />
          <span style={{color: '#cfd8db', fontSize: 20, letterSpacing: 4, fontWeight: 600}}>{TAG}</span>
        </div>

        <div
          style={{
            width: 520 * barScale,
            height: 6,
            backgroundColor: '#e3b341',
            marginBottom: 18,
          }}
        />

        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleShift}px)`,
            color: '#f5f6f7',
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: 1,
            textTransform: 'uppercase',
          }}
        >
          {TITLE}
        </div>

        <div style={{opacity: subtitleOpacity, color: '#9fb0b8', fontSize: 28, marginTop: 8}}>{SUBTITLE}</div>
      </div>
    </AbsoluteFill>
  );
};
