import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';

const PROJECTS = [
  { title: 'Mentiii', accent: '#818cf8' },
  { title: 'PasteApp', accent: '#fbbf24' },
  { title: 'WeatherApp', accent: '#22d3ee' },
];

function Car({ progressRef, speedRef }) {
  const group = useRef();
  const wheels = useRef([]);

  useFrame((state, delta) => {
    if (!group.current) return;
    const p = progressRef.current;
    group.current.position.z = 8 - p * 48;
    group.current.position.x = Math.sin(p * Math.PI * 2) * 0.15;
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -Math.sin(p * Math.PI * 4) * 0.018, 0.08);
    wheels.current.forEach((wheel) => {
      if (wheel) wheel.rotation.x -= delta * (3 + speedRef.current * 14);
    });
    group.current.position.y = 0.45 + Math.abs(Math.sin(state.clock.elapsedTime * 8)) * 0.012;
  });

  const wheelPositions = [[-1.05, 0, 1.25], [1.05, 0, 1.25], [-1.05, 0, -1.25], [1.05, 0, -1.25]];

  return (
    <group ref={group}>
      <mesh castShadow position={[0, 0.75, 0]}>
        <boxGeometry args={[2.2, 0.72, 3.8]} />
        <meshStandardMaterial color="#151523" metalness={0.75} roughness={0.24} />
      </mesh>
      <mesh castShadow position={[0, 1.28, -0.15]}>
        <boxGeometry args={[1.82, 0.62, 1.9]} />
        <meshStandardMaterial color="#202038" metalness={0.6} roughness={0.22} />
      </mesh>
      <mesh position={[0, 1.31, 0.82]} rotation={[0, 0, 0]}>
        <boxGeometry args={[1.58, 0.44, 0.035]} />
        <meshStandardMaterial color="#8ddcff" emissive="#4abaff" emissiveIntensity={1.4} metalness={0.2} roughness={0.12} />
      </mesh>
      {wheelPositions.map((position, index) => (
        <mesh ref={(node) => { wheels.current[index] = node; }} key={position.join('-')} position={position} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.42, 0.42, 0.22, 16]} />
          <meshStandardMaterial color="#05050a" roughness={0.82} />
        </mesh>
      ))}
      <pointLight position={[-0.72, 0.95, 2.05]} color="#dff5ff" intensity={3.2} distance={9} />
      <pointLight position={[0.72, 0.95, 2.05]} color="#dff5ff" intensity={3.2} distance={9} />
      <pointLight position={[-0.72, 0.82, -1.95]} color="#ff355f" intensity={2.2} distance={5} />
      <pointLight position={[0.72, 0.82, -1.95]} color="#ff355f" intensity={2.2} distance={5} />
      <mesh position={[-0.72, 0.82, 1.92]}>
        <circleGeometry args={[0.16, 16]} />
        <meshBasicMaterial color="#e7fbff" />
      </mesh>
      <mesh position={[0.72, 0.82, 1.92]}>
        <circleGeometry args={[0.16, 16]} />
        <meshBasicMaterial color="#e7fbff" />
      </mesh>
      <mesh position={[-0.72, 0.82, -1.92]}>
        <circleGeometry args={[0.15, 16]} />
        <meshBasicMaterial color="#ff3458" />
      </mesh>
      <mesh position={[0.72, 0.82, -1.92]}>
        <circleGeometry args={[0.15, 16]} />
        <meshBasicMaterial color="#ff3458" />
      </mesh>
    </group>
  );
}

function Road({ progressRef, speedRef, mobile }) {
  const laneRef = useRef();
  const streakRef = useRef();

  useFrame((state) => {
    if (laneRef.current) laneRef.current.position.z = (progressRef.current * 48 + state.clock.elapsedTime * speedRef.current * 2) % 4;
    if (streakRef.current) streakRef.current.visible = speedRef.current > 0.12;
  });

  const laneLines = [];
  for (let z = -70; z <= 16; z += 4) laneLines.push(z);

  return (
    <group>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -30]}>
        <planeGeometry args={[9, 100]} />
        <meshStandardMaterial color="#090912" roughness={0.72} metalness={0.12} />
      </mesh>
      <mesh position={[-4.75, 0.05, -30]}>
        <boxGeometry args={[0.12, 0.12, 100]} />
        <meshBasicMaterial color="#8a68ff" />
      </mesh>
      <mesh position={[4.75, 0.05, -30]}>
        <boxGeometry args={[0.12, 0.12, 100]} />
        <meshBasicMaterial color="#8a68ff" />
      </mesh>
      <group ref={laneRef}>
        {laneLines.map((z) => (
          <group key={z}>
            <mesh position={[-2.25, 0.04, z]}>
              <boxGeometry args={[0.09, 0.035, 1.7]} />
              <meshBasicMaterial color="#d8ccff" />
            </mesh>
            <mesh position={[2.25, 0.04, z]}>
              <boxGeometry args={[0.09, 0.035, 1.7]} />
              <meshBasicMaterial color="#d8ccff" />
            </mesh>
          </group>
        ))}
      </group>
      {!mobile && (
        <group ref={streakRef}>
          {[-3.2, -1.7, 1.7, 3.2].map((x) => (
            <mesh key={x} position={[x, 1.2, -8]} rotation={[Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.018, 16]} />
              <meshBasicMaterial color="#a99cff" transparent opacity={0.38} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

function StreetLights({ mobile }) {
  const count = mobile ? 5 : 9;
  return (
    <group>
      {Array.from({ length: count }, (_, index) => {
        const z = 12 - index * 7;
        const side = index % 2 === 0 ? -1 : 1;
        return (
          <group key={z} position={[side * 5.7, 0, z]}>
            <mesh position={[0, 2.2, 0]}>
              <cylinderGeometry args={[0.055, 0.08, 4.4, 8]} />
              <meshStandardMaterial color="#34344c" metalness={0.7} roughness={0.25} />
            </mesh>
            <mesh position={[-side * 0.5, 4.35, 0]}>
              <boxGeometry args={[1.1, 0.12, 0.12]} />
              <meshBasicMaterial color="#8bdcff" />
            </mesh>
            <pointLight position={[-side * 0.7, 4.1, 0]} color="#72caff" intensity={2.1} distance={7} />
          </group>
        );
      })}
    </group>
  );
}

function Skyline({ mobile }) {
  const buildings = mobile
    ? [[-8, 3, -20, 5, 6, 4], [8, 2.2, -30, 4, 4.4, 4], [-9, 4, -42, 5, 8, 5], [9, 3.4, -52, 5, 6.8, 5]]
    : [[-8, 3, -12, 5, 6, 4], [8, 2.2, -18, 4, 4.4, 4], [-9, 4, -28, 5, 8, 5], [9, 3.4, -38, 5, 6.8, 5], [-8, 5, -48, 6, 10, 5], [9, 4.5, -58, 7, 9, 5], [-10, 3.2, -68, 6, 6.4, 5]];

  return (
    <group>
      {buildings.map(([x, y, z, width, height, depth], index) => (
        <mesh key={`${x}-${z}`} position={[x, y, z]}>
          <boxGeometry args={[width, height, depth]} />
          <meshStandardMaterial color={index % 2 ? '#12152a' : '#17122b'} emissive={index % 3 === 0 ? '#35106a' : '#10182b'} emissiveIntensity={0.35} roughness={0.74} />
        </mesh>
      ))}
    </group>
  );
}

function BillboardLabel({ title, accent }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const context = canvas.getContext('2d');
    context.fillStyle = '#10101a';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = accent;
    context.lineWidth = 10;
    context.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);
    context.fillStyle = '#f4f1ff';
    context.font = '700 54px Arial';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(title, canvas.width / 2, canvas.height / 2);
    const nextTexture = new THREE.CanvasTexture(canvas);
    nextTexture.colorSpace = THREE.SRGBColorSpace;
    return nextTexture;
  }, [accent, title]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <mesh position={[0, 0, 0.12]}>
      <planeGeometry args={[4.05, 2.55]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

function WorkBillboards({ progressRef }) {
  const group = useRef();
  useFrame(() => {
    if (!group.current) return;
    const assembly = THREE.MathUtils.clamp(progressRef.current * 1.8 - 0.35, 0, 1);
    group.current.scale.setScalar(0.88 + assembly * 0.12);
    group.current.position.z = -38 + assembly * 8;
  });

  return (
    <group ref={group} position={[0, 0, -38]}>
      {PROJECTS.map((project, index) => (
        <group key={project.title} position={[-5.4 + index * 5.4, 3.2, 0]}>
          <mesh>
            <boxGeometry args={[4.4, 2.8, 0.18]} />
            <meshStandardMaterial color="#10101a" emissive={project.accent} emissiveIntensity={0.42} metalness={0.35} roughness={0.38} />
          </mesh>
          <BillboardLabel title={project.title} accent={project.accent} />
        </group>
      ))}
    </group>
  );
}

function CameraRig({ progressRef, route }) {
  const { camera } = useThree();
  useFrame((state, delta) => {
    const p = progressRef.current;
    const carZ = route === '/work' ? -38 : 8 - p * 48;
    const desired = route === '/work'
      ? new THREE.Vector3(Math.sin(state.clock.elapsedTime * 0.18) * 1.4, 5.1, carZ + 10.5)
      : new THREE.Vector3(Math.sin(p * Math.PI) * 0.8, 4.4 + p * 0.8, carZ + 10.5);
    camera.position.lerp(desired, 1 - Math.pow(0.001, delta));
    camera.lookAt(Math.sin(p * Math.PI) * 0.25, 1.2, carZ - 4.5);
  });
  return null;
}

function JourneyWorld({ route, progressRef, speedRef, mobile }) {
  const isWork = route === '/work';
  return (
    <>
      <fog attach="fog" args={[isWork ? '#080611' : '#090916', 18, mobile ? 55 : 78]} />
      <ambientLight intensity={0.48} />
      <directionalLight position={[4, 12, 8]} intensity={1.2} color="#c8c1ff" />
      <Road progressRef={progressRef} speedRef={speedRef} mobile={mobile} />
      <StreetLights mobile={mobile} />
      <Skyline mobile={mobile} />
      {!isWork && <Car progressRef={progressRef} speedRef={speedRef} />}
      {isWork && <>
        <Car progressRef={progressRef} speedRef={speedRef} />
        <WorkBillboards progressRef={progressRef} />
      </>}
      <CameraRig progressRef={progressRef} route={route} />
    </>
  );
}

export default function RoadTripScene({ route = '/' }) {
  const navigate = useNavigate();
  const mobile = window.matchMedia('(max-width: 767px)').matches;
  const progressRef = useRef(route === '/work' ? 1 : 0);
  const speedRef = useRef(0);
  const previousRef = useRef(route);
  const [progress, setProgress] = useState(route === '/work' ? 100 : 0);
  const [auto, setAuto] = useState(false);
  const [caption, setCaption] = useState(route === '/work' ? 'Work district — project panels ahead' : 'Garage launch — enter the neon road');

  useEffect(() => {
    if (previousRef.current !== route) {
      previousRef.current = route;
      progressRef.current = route === '/work' ? 1 : 0;
      setProgress(route === '/work' ? 100 : 0);
      setCaption(route === '/work' ? 'Work district — project panels assembled' : 'Garage launch — enter the neon road');
      setAuto(false);
    }
  }, [route]);

  useEffect(() => {
    let frame;
    let previous = performance.now();

    const tick = (now) => {
      const delta = Math.min((now - previous) / 1000, 0.05);
      previous = now;

      if (auto) {
        const direction = route === '/work' ? 0 : 1;
        progressRef.current = THREE.MathUtils.clamp(progressRef.current + direction * delta * 0.09, 0, 1);
        speedRef.current = THREE.MathUtils.lerp(speedRef.current, 1, 0.08);
        setProgress(Math.round(progressRef.current * 100));
        if (route === '/') setCaption(progressRef.current > 0.72 ? 'Neon tunnel — Work district ahead' : 'Leaving the garage');

        if (route === '/' && progressRef.current >= 1) {
          setAuto(false);
          navigate('/work');
        }
      } else {
        speedRef.current = THREE.MathUtils.lerp(speedRef.current, 0, 0.12);
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [auto, navigate, route]);

  const drive = (amount) => {
    setAuto(false);
    progressRef.current = THREE.MathUtils.clamp(progressRef.current + amount, 0, 1);
    speedRef.current = Math.abs(amount) * 3;
    setProgress(Math.round(progressRef.current * 100));
    setCaption(progressRef.current > 0.72 ? (route === '/work' ? 'Work district — project panels assembled' : 'Neon tunnel — Work district ahead') : 'Driving through the night road');
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowUp' || event.key === 'ArrowRight') drive(0.035);
      if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') drive(-0.035);
      if (event.key.toLowerCase() === 's') setAuto((current) => !current);
    };
    const onWheel = (event) => {
      if (Math.abs(event.deltaY) > 8) drive(event.deltaY < 0 ? 0.018 : -0.018);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('wheel', onWheel);
    };
  });

  const takeTour = () => {
    if (route === '/work') {
      setCaption('Work district — project panels assembled');
      progressRef.current = 1;
      setProgress(100);
    } else {
      setCaption('Taking the road to Work');
      setAuto(true);
    }
  };

  const skip = () => {
    setAuto(false);
    if (route === '/') navigate('/work');
  };

  const quickView = () => {
    setAuto(false);
    navigate(route === '/' ? '/work' : '/');
  };

  return (
    <div className="journey-scene road-trip-scene">
      <Canvas
        camera={{ position: [0, 4.4, 18.5], fov: 48, near: 0.1, far: 120 }}
        dpr={mobile ? [1, 1] : [1, 1.25]}
        shadows={!mobile}
        gl={{ alpha: true, antialias: !mobile, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%' }}
      >
        <JourneyWorld route={route} progressRef={progressRef} speedRef={speedRef} mobile={mobile} />
      </Canvas>

      <div className="road-trip-hud" role="region" aria-label="Road trip controls">
        <div className="road-trip-caption"><span>{route === '/work' ? 'LANDMARK 02' : 'LANDMARK 01'}</span><strong>{caption}</strong></div>
        <div className="road-trip-mini-map" aria-label={`Route progress ${progress}%`}><span style={{ width: `${progress}%` }} /></div>
        <button type="button" className="road-trip-tour" onClick={takeTour}>Take the tour</button>
        <button type="button" className="road-trip-quiet" onClick={quickView}>Quick view</button>
        <button type="button" className="road-trip-quiet" onClick={skip}>Skip</button>
        <div className="road-trip-drive" aria-label="Drive controls">
          <span>Drive</span>
          <button type="button" aria-label="Drive forward" onClick={() => drive(0.06)}>▲</button>
          <button type="button" aria-label="Drive backward" onClick={() => drive(-0.06)}>▼</button>
        </div>
        <div className="road-trip-hint">Scroll or use ↑ ↓</div>
      </div>
    </div>
  );
}
