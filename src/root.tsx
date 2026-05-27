import React from 'react';
import {Composition} from 'remotion';
import {GenderRevealInvite} from './GenderRevealInvite';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="GenderRevealInvite"
      component={GenderRevealInvite}
      durationInFrames={1500}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
