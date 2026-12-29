import { Canvas, useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import ParticleField from './ParticleField';
import RoadTripScene from './RoadTripScene';
import './scene.css';

function FrameBridge({ frameAdvanceRef }) {
  const advance = useThree((state) => state.advance);

  useEffect(() => {
    if (!frameAdvanceRef) return undefined;
    frameAdvanceRef.current = advance;
    return () => {
      if (frameAdvanceRef.current === advance) frameAdvanceRef.current = null;
    };
  }, [advance, frameAdvanceRef]);

  return null;
}

export default function Scene({ pathname = '/', particleCount = 1200, frameAdvanceRef }) {
  if (pathname === '/' || pathname === '/work') {
    return <RoadTripScene route={pathname} />;
  }

  return (
    <div className="journey-scene journey-scene--canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 44], fov: 50, near: 0.1, far: 120 }}
        dpr={[1, 1.25]}
        frameloop="never"
        gl={{
          alpha: true,
          antialias: false,
          depth: false,
          powerPreference: 'low-power',
          stencil: false,
        }}
        style={{ width: '100%', height: '100%' }}
      >
        <FrameBridge frameAdvanceRef={frameAdvanceRef} />
        <ParticleField route={pathname} count={particleCount} />
      </Canvas>
    </div>
  );
}
