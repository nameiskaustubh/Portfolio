import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const routeNodes = {
  work: [[-16, 0], [-7, 7], [-7, -7], [3, 7], [3, -7], [15, 0]],
  teaching: [[0, -11], [0, 0], [-10, 7], [10, 7], [-15, 13], [-5, 13], [5, 13], [15, 13]],
  experience: [[-17, -8], [-9, 7], [-2, -4], [7, 8], [17, -1]],
  dsa: [[0, 11], [-8, 5], [8, 5], [-13, -2], [-4, -2], [4, -2], [13, -2], [-8, -9], [8, -9]],
  professionalengagements: [[-17, 8], [-17, 0], [-17, -8], [-5, 10], [-5, 4], [-5, -4], [-5, -10], [8, 6], [8, -6], [17, 3], [17, -3]],
};

const routeEdges = {
  work: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]],
  teaching: [[0, 1], [1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [3, 7]],
  experience: [[0, 1], [1, 2], [2, 3], [3, 4]],
  dsa: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [6, 8]],
  professionalengagements: [[0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6], [3, 7], [4, 7], [4, 8], [5, 8], [6, 8], [7, 9], [8, 10]],
};

const fract = (value) => value - Math.floor(value);
const randomAt = (index, salt = 0) => fract(Math.sin(index * 127.1 + salt * 311.7) * 43758.5453);

function getRouteKey(route) {
  const path = route.toLowerCase().replace(/\/+$/, '') || '/';
  if (path === '/') return 'home';
  const key = path.slice(1);
  if (routeNodes[key] || key === 'capabilities' || key === 'contact') return key;
  return 'notFound';
}

function createNameSamples() {
  if (typeof document === 'undefined') return [];
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 280;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) return [];

  context.fillStyle = '#fff';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.font = '600 104px Arial, sans-serif';
  context.fillText('KAUSTUBH', 480, 86);
  context.font = '600 84px Arial, sans-serif';
  context.fillText('DESHMUKH', 480, 202);

  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  const samples = [];
  for (let y = 16; y < canvas.height; y += 4) {
    for (let x = 12; x < canvas.width; x += 4) {
      if (pixels[(y * canvas.width + x) * 4 + 3] > 128) samples.push([x, y]);
    }
  }
  return samples;
}

function sampleEdge(index, nodes, edges) {
  const edgeIndex = Math.floor(randomAt(index, 1) * edges.length);
  const [fromIndex, toIndex] = edges[edgeIndex];
  const from = nodes[fromIndex];
  const to = nodes[toIndex];
  const progress = randomAt(index, 2);
  const depth = (randomAt(index, 3) - 0.5) * 2.2;
  const spread = 0.2 + randomAt(index, 4) * 0.35;

  return [
    from[0] + (to[0] - from[0]) * progress + (randomAt(index, 5) - 0.5) * spread,
    from[1] + (to[1] - from[1]) * progress + (randomAt(index, 6) - 0.5) * spread,
    depth,
  ];
}

function createTargets(route, count) {
  const routeKey = getRouteKey(route);
  const points = new Float32Array(count * 3);
  const nameSamples = routeKey === 'home' ? createNameSamples() : [];
  const clusterCenters = [[-12, 5], [0, 8], [12, 5], [-8, -7], [8, -7]];
  const scattered = routeKey === 'notFound';
  const edges = routeEdges[routeKey];
  const nodes = routeNodes[routeKey];

  for (let index = 0; index < count; index += 1) {
    let point;
    if (routeKey === 'home' && nameSamples.length) {
      const sample = nameSamples[Math.floor(randomAt(index, 7) * nameSamples.length)];
      point = [
        (sample[0] / 960 - 0.5) * 36 + (randomAt(index, 8) - 0.5) * 0.16,
        (0.5 - sample[1] / 280) * 10 + (randomAt(index, 9) - 0.5) * 0.16,
        (randomAt(index, 10) - 0.5) * 1.8,
      ];
    } else if (routeKey === 'work' || routeKey === 'teaching' || routeKey === 'experience' || routeKey === 'dsa' || routeKey === 'professionalengagements') {
      point = sampleEdge(index, nodes, edges);
    } else if (routeKey === 'capabilities') {
      const center = clusterCenters[index % clusterCenters.length];
      const angle = randomAt(index, 11) * Math.PI * 2;
      const radius = 1.1 + randomAt(index, 12) * 2.2;
      point = [
        center[0] + Math.cos(angle) * radius,
        center[1] + Math.sin(angle) * radius,
        (randomAt(index, 13) - 0.5) * 2.4,
      ];
    } else if (routeKey === 'contact') {
      point = [
        (randomAt(index, 14) - 0.5) * 0.42,
        (randomAt(index, 15) - 0.5) * 0.42,
        (randomAt(index, 16) - 0.5) * 0.42,
      ];
    } else if (scattered || !nameSamples.length) {
      point = [
        (randomAt(index, 17) - 0.5) * 38,
        (randomAt(index, 18) - 0.5) * 23,
        (randomAt(index, 19) - 0.5) * 14,
      ];
    } else {
      point = [0, 0, 0];
    }

    points[index * 3] = point[0];
    points[index * 3 + 1] = point[1];
    points[index * 3 + 2] = point[2];
  }

  return points;
}

function getPalette() {
  const styles = getComputedStyle(document.documentElement);
  const primary = styles.getPropertyValue('--color-accent-light').trim() || '#a78bfa';
  const secondary = styles.getPropertyValue('--color-accent-primary').trim() || '#7c3aed';
  return [new THREE.Color(primary), new THREE.Color(secondary)];
}

const vertexShader = `
  attribute float aSize;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = color;
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    float distanceFromCamera = max(-viewPosition.z, 1.0);
    gl_PointSize = aSize * (260.0 / distanceFromCamera);
    gl_Position = projectionMatrix * viewPosition;
    vAlpha = clamp(1.0 - distanceFromCamera / 110.0, 0.0, 1.0);
  }
`;

const fragmentShader = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float distanceFromCenter = length(gl_PointCoord - 0.5);
    if (distanceFromCenter > 0.5) discard;
    float edge = 1.0 - smoothstep(0.18, 0.5, distanceFromCenter);
    gl_FragColor = vec4(vColor, edge * vAlpha * 0.78);
  }
`;

export default function ParticleField({ route = '/', count = 1200 }) {
  const initialPositions = useMemo(() => createTargets('/', count), [count]);
  const targetPositions = useMemo(() => createTargets(route, count), [route, count]);
  const positions = useMemo(() => new Float32Array(initialPositions), [initialPositions]);
  const sizes = useMemo(() => {
    const values = new Float32Array(count);
    for (let index = 0; index < count; index += 1) {
      values[index] = 1.1 + randomAt(index, 20) * 1.5;
    }
    return values;
  }, [count]);
  const colors = useMemo(() => new Float32Array(count * 3), [count]);
  const geometry = useMemo(() => {
    const value = new THREE.BufferGeometry();
    value.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    value.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    value.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    value.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 40);
    return value;
  }, [colors, positions, sizes]);
  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
  }), []);

  useEffect(() => {
    const updatePalette = () => {
      const palette = getPalette();
      const values = geometry.attributes.color.array;
      for (let index = 0; index < count; index += 1) {
        const color = palette[index % palette.length];
        values[index * 3] = color.r;
        values[index * 3 + 1] = color.g;
        values[index * 3 + 2] = color.b;
      }
      geometry.attributes.color.needsUpdate = true;
    };

    updatePalette();
    const observer = new MutationObserver(updatePalette);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, [count, geometry]);

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => material.dispose(), [material]);

  useFrame((_, delta) => {
    const amount = 1 - Math.exp(-delta * 1.8);
    const current = geometry.attributes.position.array;
    for (let index = 0; index < current.length; index += 1) {
      current[index] += (targetPositions[index] - current[index]) * amount;
    }
    geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <primitive object={material} attach="material" />
    </points>
  );
}
