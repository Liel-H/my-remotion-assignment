import { AbsoluteFill, Audio, Sequence } from 'remotion';
import music from './music.mp3'; 
import { Scene1 } from './scene1';
import { Scene2 } from './scene2';
import { Scene3 } from './scene3';

export const MainSequence = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000000' }}>
      <Audio src={music} />

      <Sequence from={0} durationInFrames={750}>
        <Scene1 />
      </Sequence>
      
      <Sequence from={750} durationInFrames={750}>
        <Scene2 />
      </Sequence> 

      <Sequence from={1500} durationInFrames={750}>
        <Scene3 />
      </Sequence> 
    </AbsoluteFill>
  );
};