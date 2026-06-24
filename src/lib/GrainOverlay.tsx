import React, {useLayoutEffect, useRef} from 'react';
import {useCurrentFrame} from 'remotion';
import {mulberry32} from './noise';

const GRAIN_WIDTH = 480;
const GRAIN_HEIGHT = 270;

export const GrainOverlay: React.FC<{opacity?: number}> = ({opacity = 0.06}) => {
  const frame = useCurrentFrame();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const imageData = ctx.createImageData(GRAIN_WIDTH, GRAIN_HEIGHT);
    const random = mulberry32(frame * 9301 + 49297);
    for (let i = 0; i < imageData.data.length; i += 4) {
      const value = Math.floor(random() * 255);
      imageData.data[i] = value;
      imageData.data[i + 1] = value;
      imageData.data[i + 2] = value;
      imageData.data[i + 3] = 255;
    }
    ctx.putImageData(imageData, 0, 0);
  }, [frame]);

  return (
    <canvas
      ref={canvasRef}
      width={GRAIN_WIDTH}
      height={GRAIN_HEIGHT}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        opacity,
        mixBlendMode: 'overlay',
      }}
    />
  );
};
