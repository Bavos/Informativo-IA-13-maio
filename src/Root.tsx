import {Composition} from 'remotion';
import {Main} from './Main';

export const Root = () => {
  return (
    <Composition
      id="Video"
      component={Main}
      durationInFrames={1350}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
