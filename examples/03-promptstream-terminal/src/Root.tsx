import { registerRoot, Composition } from 'remotion';
import { TerminalSceneComponent } from './TerminalScene';

registerRoot(() => {
  return (
    <>
      <Composition
        id="TerminalAnimation"
        component={TerminalSceneComponent}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={300}
      />
    </>
  );
});
