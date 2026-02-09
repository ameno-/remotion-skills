import { registerRoot, Composition } from 'remotion';
import { CubeMatrixScene } from './CubeMatrixScene';

registerRoot(() => {
  return (
    <>
      <Composition
        id="CubeMatrix3D"
        component={CubeMatrixScene}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={180}
      />
    </>
  );
});
