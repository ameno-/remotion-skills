import { registerRoot, Composition } from 'remotion';
import { SynapseScene } from './SynapseScene';

registerRoot(() => {
  return (
    <>
      <Composition
        id="SynapseDataFlow"
        component={SynapseScene}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={240}
      />
    </>
  );
});
