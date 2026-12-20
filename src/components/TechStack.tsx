import * as THREE from "three";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";

const textureLoader = new THREE.TextureLoader();
const imageUrls = [
  "/images/javascript.webp",
  "/images/typescript.webp",
  "/images/react2.webp",
  "/images/node2.webp",
  "/images/next2.webp",
  "/images/mongo.webp",
  "/images/mysql.webp",
  "/images/express.webp",
  "/images/python.webp",
  "/images/opencv.webp",
  "/images/tensorflow.webp",
  "/images/scikit-learn.webp",
];
const textures = imageUrls.map((url) => textureLoader.load(url));

const sphereGeometry = new THREE.SphereGeometry(1, 28, 28);

const spread = THREE.MathUtils.randFloatSpread;
const spheres = [...Array(40)].map(() => ({
  scale: [0.7, 1, 0.8, 1, 1][Math.floor(Math.random() * 5)],
  position: [spread(20), spread(20) - 25, spread(20) - 10] as [number, number, number],
  materialIndex: Math.floor(Math.random() * textures.length),
}));

type SphereProps = {
  scale: number;
  position: [number, number, number];
  material: THREE.MeshPhysicalMaterial;
};

function SphereGeo({ scale, position, material }: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);
  const impulse = useMemo(() => new THREE.Vector3(), []);

  useFrame((_state, delta) => {
    const body = api.current;
    if (!body) return;
    const strength = -50 * Math.min(0.1, delta) * scale;
    impulse.copy(body.translation()).normalize().multiplyScalar(strength);
    impulse.y *= 3;
    body.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={position}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

function Pointer() {
  const ref = useRef<RapierRigidBody>(null);
  const current = useMemo(() => new THREE.Vector3(), []);
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ pointer, viewport }) => {
    target.set(
      (pointer.x * viewport.width) / 2,
      (pointer.y * viewport.height) / 2,
      0
    );
    ref.current?.setNextKinematicTranslation(current.lerp(target, 0.2));
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = ({ isActive }: { isActive: boolean }) => {
  const materials = useMemo(() => {
    return textures.map(
      (texture) =>
        new THREE.MeshPhysicalMaterial({
          map: texture,
          emissive: "#ffffff",
          emissiveMap: texture,
          emissiveIntensity: 0.3,
          metalness: 0.5,
          roughness: 1,
          clearcoat: 0.1,
        })
    );
  }, []);

  return (
    <Canvas
      frameloop={isActive ? "always" : "never"}
      shadows
      gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
      camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
      onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
      className="tech-canvas"
    >
      <ambientLight intensity={1} />
      <spotLight
        position={[20, 20, 25]}
        penumbra={1}
        angle={0.2}
        color="white"
        castShadow
        shadow-mapSize={[512, 512]}
      />
      <directionalLight position={[0, 5, -4]} intensity={2} />
      <Physics gravity={[0, 0, 0]}>
        <Pointer />
        {spheres.map(({ materialIndex, ...props }, index) => (
          <SphereGeo
            key={index}
            {...props}
            material={materials[materialIndex]}
          />
        ))}
      </Physics>
      <Environment
        files="/models/char_enviorment.hdr"
        environmentIntensity={0.5}
        environmentRotation={[0, 4, 2]}
      />
      <EffectComposer enableNormalPass={false}>
        <N8AO color="#0f002c" aoRadius={2} intensity={1.15} />
      </EffectComposer>
    </Canvas>
  );
};

export default TechStack;
