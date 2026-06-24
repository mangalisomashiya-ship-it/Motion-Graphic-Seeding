import React from 'react';
import {Composition} from 'remotion';
import {FPS} from './lib/fps';
import {BackgroundTexture} from './compositions/BackgroundTexture';
import {LowerThird} from './compositions/LowerThird';
import {WeeklyReport} from './compositions/WeeklyReport';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BackgroundTexture"
        component={BackgroundTexture}
        durationInFrames={10 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="LowerThird"
        component={LowerThird}
        durationInFrames={6 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="WeeklyReport"
        component={WeeklyReport}
        durationInFrames={7 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
