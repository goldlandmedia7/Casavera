'use client';
/**
 * InteriorScene — Stage B Poché-Inspired Human-Eye-Level Walkthrough
 * Reconstructs the exact Stage A residence (Calacatta Oro monolith, fluted Canaletto walnut,
 * champagne brass vertical coves, 3-ring chandelier, mezzanine + stairs, mullioned window wall,
 * ivory L-sofa, Verde Imperial armchairs) and extends seamlessly into Dining, Kitchen & Gallery.
 */

import React, { useRef, useEffect, useState, useMemo, Suspense } from 'react';
import { useScroll } from 'framer-motion';

type CanvasType = React.ComponentType<any>;
type UseFrameFn = (cb: (state: any, delta: number) => void) => void;
type UseThreeFn = () => any;

let CanvasComp: CanvasType;
let useFrameFn: UseFrameFn;
let useThreeFn: UseThreeFn;
let EffectComposerComp: React.ComponentType<any>;
let BloomComp: React.ComponentType<any>;
let VignetteComp: React.ComponentType<any>;
let THREE_NS: typeof import('three');

const HEX_VERDE = '#173F32';
const HEX_VERDE_DEEP = '#0E2920';
const HEX_BRASS = '#C6A15B';
const HEX_WALNUT = '#3D2B1F';
const HEX_IVORY = '#F3ECE0';
const HEX_PLASTER = '#D8CFC2';

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

function makeMarbleTexture(THREE: typeof import('three'), w = 512, h = 512) {
  const data = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const nx = (x / w) * 5.5;
      const ny = (y / h) * 5.5;
      const v1 = Math.abs(Math.sin((nx + ny + Math.sin(nx * 2.1) * 0.45) * Math.PI));
      const v2 = Math.abs(Math.sin((nx * 1.4 - ny * 0.8 + Math.cos(ny * 2.4) * 0.3) * Math.PI));
      const base = clamp(236 + v1 * 10 - v2 * 9, 195, 250);
      const isGoldVein = v1 < 0.07 || v2 < 0.05;
      data[i] = isGoldVein ? 196 : base;
      data[i + 1] = isGoldVein ? 164 : base - 4;
      data[i + 2] = isGoldVein ? 98 : base - 10;
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.needsUpdate = true;
  return tex;
}

function makeWalnutTexture(THREE: typeof import('three'), w = 256, h = 256) {
  const data = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const flute = Math.sin((x / w) * Math.PI * 28) * 0.5 + 0.5;
      const grain = Math.sin((y / h) * 18 + Math.sin(x * 0.15)) * 4;
      data[i] = clamp(46 + flute * 26 + grain, 28, 86);
      data[i + 1] = clamp(31 + flute * 18 + grain * 0.7, 18, 62);
      data[i + 2] = clamp(22 + flute * 12 + grain * 0.5, 12, 44);
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  tex.needsUpdate = true;
  return tex;
}

function SceneContent({
  progressRef,
  emitEvents,
  photoTextures,
}: {
  progressRef: React.MutableRefObject<number>;
  emitEvents: boolean;
  photoTextures: import('three').Texture[];
}) {
  const THREE = THREE_NS;
  const { camera, gl } = useThreeFn();

  useEffect(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.08;
  }, [gl, THREE]);

  const marbleTex = useMemo(() => makeMarbleTexture(THREE), [THREE]);
  const walnutTex = useMemo(() => makeWalnutTexture(THREE), [THREE]);

  const mats = useMemo(
    () => ({
      marble: new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.12, metalness: 0.03 }),
      walnut: new THREE.MeshStandardMaterial({ map: walnutTex, roughness: 0.62, metalness: 0.04 }),
      brass: new THREE.MeshStandardMaterial({ color: new THREE.Color(HEX_BRASS), roughness: 0.16, metalness: 0.92 }),
      verde: new THREE.MeshStandardMaterial({ color: new THREE.Color(HEX_VERDE), roughness: 0.88, metalness: 0.02 }),
      ivory: new THREE.MeshStandardMaterial({ color: new THREE.Color(HEX_IVORY), roughness: 0.82, metalness: 0.02 }),
      plaster: new THREE.MeshStandardMaterial({ color: new THREE.Color(HEX_PLASTER), roughness: 0.9, metalness: 0.0 }),
      steel: new THREE.MeshStandardMaterial({ color: new THREE.Color('#222624'), roughness: 0.35, metalness: 0.8 }),
      emit: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#FFE6B3'),
        emissive: new THREE.Color(HEX_BRASS),
        emissiveIntensity: 3.4,
        roughness: 0.4,
      }),
      glass: new THREE.MeshStandardMaterial({
        color: new THREE.Color('#d6e6e0'),
        roughness: 0.08,
        metalness: 0.05,
        transparent: true,
        opacity: 0.2,
      }),
    }),
    [THREE, marbleTex, walnutTex]
  );

  // Human-eye-level CatmullRomCurve3 walkthrough:
  // 0.00-0.64 (Ch 05): Grand Entrance -> Living Lounge -> Bespoke Kitchen -> Private Retreat
  // 0.64-1.00 (Ch 06): Signature Pull-Back Reveal of the complete residence
  const { posCurve, lookCurve } = useMemo(() => {
    const posPoints = [
      new THREE.Vector3(0.0, 1.65, 8.2),   // 0.00: Grand Entrance (matches Stage A frame-025)
      new THREE.Vector3(-0.3, 1.62, 4.2),  // 0.20: Living Lounge
      new THREE.Vector3(4.5, 1.62, 0.2),   // 0.42: Dining & Bespoke Kitchen approach
      new THREE.Vector3(10.8, 1.60, -2.5), // 0.60: Bespoke Kitchen island
      new THREE.Vector3(13.8, 1.62, -5.0), // 0.72: Private Retreat / Gallery
      new THREE.Vector3(1.5, 2.35, 10.2),  // 1.00: Ch 06 Signature Pull-Back Reveal
    ];
    const lookPoints = [
      new THREE.Vector3(0.0, 1.75, -5.8),
      new THREE.Vector3(0.8, 1.55, -5.2),
      new THREE.Vector3(8.5, 1.45, -3.5),
      new THREE.Vector3(12.2, 1.45, -4.5),
      new THREE.Vector3(14.0, 1.55, -8.5),
      new THREE.Vector3(2.2, 1.85, -4.5),
    ];
    return {
      posCurve: new THREE.CatmullRomCurve3(posPoints),
      lookCurve: new THREE.CatmullRomCurve3(lookPoints),
    };
  }, [THREE]);

  const curP = useRef(0);
  const curLook = useRef(new THREE.Vector3(0, 1.75, -5.8));
  const tmpPos = useMemo(() => new THREE.Vector3(), [THREE]);
  const tmpLook = useMemo(() => new THREE.Vector3(), [THREE]);

  useFrameFn((_, delta) => {
    const target = clamp(progressRef.current, 0, 1);
    curP.current += (target - curP.current) * Math.min(1, delta * 3.5);

    posCurve.getPointAt(clamp(curP.current, 0, 1), tmpPos);
    lookCurve.getPointAt(clamp(curP.current, 0, 1), tmpLook);

    const alpha = 1 - Math.exp(-7 * delta);
    camera.position.lerp(tmpPos, alpha);
    curLook.current.lerp(tmpLook, alpha);
    camera.lookAt(curLook.current);

    if (emitEvents) {
      const frame = Math.round(curP.current * 299);
      window.dispatchEvent(
        new CustomEvent('casavera:frame', {
          detail: { frame: frame + 1, total: 300, progress: curP.current },
        })
      );
    }
  });

  // Subtle floating architectural dust motes
  const moteRef = useRef<import('three').InstancedMesh>(null!);
  const MOTES = 120;
  const moteData = useMemo(
    () =>
      Array.from({ length: MOTES }, () => ({
        x: (Math.random() - 0.5) * 24 + 5,
        y: Math.random() * 4.5 + 0.4,
        z: (Math.random() - 0.5) * 18 - 2,
        s: 0.08 + Math.random() * 0.12,
        p: Math.random() * Math.PI * 2,
      })),
    []
  );
  const dummy = useMemo(() => new THREE.Object3D(), [THREE]);

  useFrameFn(({ clock }) => {
    const t = clock.getElapsedTime();
    for (let i = 0; i < MOTES; i++) {
      const m = moteData[i];
      dummy.position.set(
        m.x + Math.cos(t * m.s * 0.5 + m.p) * 0.06,
        m.y + Math.sin(t * m.s + m.p) * 0.14,
        m.z
      );
      dummy.scale.setScalar(0.01);
      dummy.updateMatrix();
      moteRef.current?.setMatrixAt(i, dummy.matrix);
    }
    if (moteRef.current) moteRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <ambientLight intensity={0.55} color="#f5efe6" />
      <directionalLight position={[10, 9, 4]} intensity={1.9} color="#ffe9c4" />
      <directionalLight position={[-6, 6, 6]} intensity={0.65} color="#d7e8e2" />
      <hemisphereLight args={['#f5efe6', '#173F32', 0.45]} />

      {/* ═══ CONTINUOUS FLOOR & CEILING PLANE (All 4 Zones) ═══ */}
      <mesh position={[5.5, 0, -2]} rotation={[-Math.PI / 2, 0, 0]} material={mats.marble}>
        <planeGeometry args={[28, 24]} />
      </mesh>
      <mesh position={[5.5, 6.6, -2]} rotation={[Math.PI / 2, 0, 0]} material={mats.plaster}>
        <planeGeometry args={[28, 24]} />
      </mesh>

      {/* ═══ ZONE 1: DOUBLE-HEIGHT LIVING SALON (Matches Stage A frame-025) ═══ */}
      {/* Bookmatched Calacatta Oro Feature Monolith */}
      <mesh position={[0, 3.2, -5.9]} material={mats.marble}>
        <boxGeometry args={[4.8, 6.4, 0.25]} />
      </mesh>
      {/* Fluted Canaletto Walnut flanking panels + vertical brass light coves */}
      <mesh position={[-3.3, 3.2, -5.85]} material={mats.walnut}>
        <boxGeometry args={[1.6, 6.4, 0.2]} />
      </mesh>
      <mesh position={[3.3, 3.2, -5.85]} material={mats.walnut}>
        <boxGeometry args={[1.6, 6.4, 0.2]} />
      </mesh>
      <mesh position={[-2.44, 3.2, -5.73]} material={mats.emit}>
        <boxGeometry args={[0.05, 6.1, 0.04]} />
      </mesh>
      <mesh position={[2.44, 3.2, -5.73]} material={mats.emit}>
        <boxGeometry args={[0.05, 6.1, 0.04]} />
      </mesh>

      {/* Left Mezzanine Balcony + Columns + Glass Balustrade + Stairs */}
      <mesh position={[-5.4, 3.2, 0]} material={mats.plaster}>
        <boxGeometry args={[2.8, 0.3, 14]} />
      </mesh>
      <mesh position={[-4.05, 3.85, 0]} material={mats.glass}>
        <boxGeometry args={[0.04, 1.0, 12]} />
      </mesh>
      <mesh position={[-4.05, 4.35, 0]} material={mats.brass}>
        <boxGeometry args={[0.07, 0.05, 12]} />
      </mesh>
      {[-1.5, -4.5].map((z, i) => (
        <mesh key={i} position={[-4.2, 3.3, z]} material={mats.plaster}>
          <boxGeometry args={[0.45, 6.6, 0.45]} />
        </mesh>
      ))}
      {[0, 1, 2, 3, 4, 5].map((s) => (
        <mesh key={s} position={[-5.6, 0.35 + s * 0.45, -3.5 - s * 0.42]} material={mats.marble}>
          <boxGeometry args={[1.8, 0.14, 0.42]} />
        </mesh>
      ))}

      {/* Right Mullioned Window Wall (Living) */}
      <mesh position={[5.6, 3.3, 4.0]} rotation={[0, -Math.PI / 2, 0]} material={mats.glass}>
        <planeGeometry args={[10, 6.6]} />
      </mesh>
      {[0, 2.2, 4.4, 6.6].map((zOff, i) => (
        <mesh key={i} position={[5.58, 3.3, -0.5 + zOff]} material={mats.steel}>
          <boxGeometry args={[0.08, 6.6, 0.08]} />
        </mesh>
      ))}

      {/* 3 Interlocking Champagne-Brass Ring Chandeliers */}
      {[
        { pos: [0.0, 4.5, -1.8] as [number, number, number], r: 1.05 },
        { pos: [-0.6, 4.15, -1.2] as [number, number, number], r: 0.78 },
        { pos: [0.55, 4.8, -2.3] as [number, number, number], r: 0.72 },
      ].map((ring, i) => (
        <group key={i} position={ring.pos}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.emit}>
            <torusGeometry args={[ring.r, 0.032, 12, 48]} />
          </mesh>
          <mesh position={[0, 1.05, 0]} material={mats.brass}>
            <cylinderGeometry args={[0.008, 0.008, 2.1, 8]} />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 4.2, -1.8]} intensity={3.0} distance={10} decay={2} color="#ffdfb0" />

      {/* Ivory Sectional Sofa + Verde Imperial Pillows & Armchairs + Octagonal Table */}
      <mesh position={[0.4, 0.38, -2.5]} material={mats.ivory}>
        <boxGeometry args={[3.8, 0.52, 1.05]} />
      </mesh>
      <mesh position={[1.85, 0.38, -1.3]} material={mats.ivory}>
        <boxGeometry args={[1.05, 0.52, 1.8]} />
      </mesh>
      {[-0.9, 0.8].map((px, i) => (
        <mesh key={i} position={[px, 0.75, -2.75]} material={mats.verde}>
          <boxGeometry args={[0.42, 0.38, 0.18]} />
        </mesh>
      ))}
      {[-2.1, -1.6].map((ax, i) => (
        <mesh key={i} position={[ax, 0.42, -0.9 + i * 1.1]} material={mats.verde}>
          <cylinderGeometry args={[0.46, 0.44, 0.68, 20]} />
        </mesh>
      ))}
      <mesh position={[0.2, 0.24, -0.7]} material={mats.marble}>
        <cylinderGeometry args={[0.85, 0.85, 0.36, 8]} />
      </mesh>

      {/* ═══ ZONE 2: DINING SALON ═══ */}
      <mesh position={[6.8, 0.76, -2.6]} material={mats.marble}>
        <boxGeometry args={[2.6, 0.08, 1.25]} />
      </mesh>
      {([
        [5.7, -2.1],
        [7.9, -2.1],
        [5.7, -3.1],
        [7.9, -3.1],
      ] as [number, number][]).map(([lx, lz], i) => (
        <mesh key={i} position={[lx, 0.38, lz]} material={mats.brass}>
          <boxGeometry args={[0.07, 0.76, 0.07]} />
        </mesh>
      ))}
      {[6.1, 7.5].map((cx, i) => (
        <React.Fragment key={i}>
          <mesh position={[cx, 0.46, -1.7]} material={mats.verde}>
            <boxGeometry args={[0.52, 0.68, 0.5]} />
          </mesh>
          <mesh position={[cx, 0.46, -3.5]} material={mats.verde}>
            <boxGeometry args={[0.52, 0.68, 0.5]} />
          </mesh>
        </React.Fragment>
      ))}
      <mesh position={[6.8, 2.55, -2.6]} rotation={[Math.PI / 2, 0, 0]} material={mats.emit}>
        <torusGeometry args={[0.58, 0.025, 10, 40]} />
      </mesh>
      <pointLight position={[6.8, 2.4, -2.6]} intensity={2.4} distance={7} decay={2} color="#ffe0aa" />

      {/* ═══ ZONE 3: BESPOKE KITCHEN ═══ */}
      {/* Fluted Walnut Island + Calacatta Waterfall Counter */}
      <mesh position={[11.8, 0.48, -4.0]} material={mats.walnut}>
        <boxGeometry args={[2.9, 0.92, 1.1]} />
      </mesh>
      <mesh position={[11.8, 0.98, -4.0]} material={mats.marble}>
        <boxGeometry args={[3.05, 0.08, 1.2]} />
      </mesh>
      {/* Back Walnut Cabinetry + Warm Recessed Niche */}
      <mesh position={[11.8, 2.2, -6.5]} material={mats.walnut}>
        <boxGeometry args={[4.4, 4.4, 0.55]} />
      </mesh>
      <mesh position={[11.8, 1.55, -6.2]} material={mats.emit}>
        <boxGeometry args={[3.2, 0.04, 0.04]} />
      </mesh>
      <pointLight position={[11.8, 2.2, -5.0]} intensity={2.0} distance={7} decay={2} color="#ffdba0" />

      {/* ═══ ZONE 4: PRIVATE LOUNGE & INTERIOR GALLERY ═══ */}
      <mesh position={[14.0, 3.2, -9.2]} material={mats.verde}>
        <planeGeometry args={[7.5, 6.4]} />
      </mesh>
      <mesh position={[17.8, 3.2, -4.5]} rotation={[0, -Math.PI / 2, 0]} material={mats.plaster}>
        <planeGeometry args={[12, 6.4]} />
      </mesh>
      {/* Framed HD Architectural Plates */}
      {[
        { pos: [14.0, 2.1, -9.05] as [number, number, number], rot: [0, 0, 0] as [number, number, number], idx: 0 },
        { pos: [17.65, 2.1, -5.2] as [number, number, number], rot: [0, -Math.PI / 2, 0] as [number, number, number], idx: 1 },
      ].map((f, i) => (
        <group key={i} position={f.pos} rotation={f.rot}>
          <mesh position={[0, 0, -0.03]} material={mats.brass}>
            <boxGeometry args={[2.8, 1.85, 0.04]} />
          </mesh>
          <mesh>
            <planeGeometry args={[2.65, 1.7]} />
            {photoTextures[f.idx] ? (
              <meshBasicMaterial map={photoTextures[f.idx]} />
            ) : (
              <meshStandardMaterial color={HEX_VERDE} roughness={0.5} />
            )}
          </mesh>
        </group>
      ))}
      <pointLight position={[14.0, 3.2, -6.5]} intensity={2.2} distance={8} decay={2} color="#ffe0aa" />

      {/* Dust Motes */}
      <instancedMesh ref={moteRef} args={[undefined, undefined, MOTES]}>
        <sphereGeometry args={[1, 4, 4]} />
        <meshBasicMaterial color={HEX_BRASS} transparent opacity={0.18} />
      </instancedMesh>
    </>
  );
}

export interface InteriorSceneProps {
  className?: string;
  externalProgressRef?: React.MutableRefObject<number>;
  emitEvents?: boolean;
}

export default function InteriorScene({
  className = '',
  externalProgressRef,
  emitEvents = true,
}: InteriorSceneProps) {
  const { scrollYProgress } = useScroll();
  const internalProgressRef = useRef(0);
  const progressRef = externalProgressRef ?? internalProgressRef;

  const [ready, setReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [photoTextures, setPhotoTextures] = useState<import('three').Texture[]>([]);

  useEffect(() => {
    setIsMobile(window.innerWidth < 1025);
    if (externalProgressRef) return;
    return scrollYProgress.on('change', (v) => {
      internalProgressRef.current = v;
    });
  }, [scrollYProgress, externalProgressRef]);

  useEffect(() => {
    let cancelled = false;
    const photoUrls = ['/images/hd_villa_living.jpg', '/images/hd_marble_brass.jpg'];

    Promise.all([
      import('three'),
      import('@react-three/fiber'),
      import('@react-three/postprocessing').catch(() => null),
    ]).then(([THREE, R3F, PostPkg]) => {
      if (cancelled) return;
      THREE_NS = THREE;
      CanvasComp = R3F.Canvas;
      useFrameFn = R3F.useFrame;
      useThreeFn = R3F.useThree;
      if (PostPkg) {
        EffectComposerComp = (PostPkg as any).EffectComposer;
        BloomComp = (PostPkg as any).Bloom;
        VignetteComp = (PostPkg as any).Vignette;
      }

      const loader = new THREE.TextureLoader();
      Promise.all(
        photoUrls.map(
          (url) =>
            new Promise<import('three').Texture>((res) =>
              loader.load(
                url,
                (tex) => {
                  tex.colorSpace = THREE.SRGBColorSpace;
                  res(tex);
                },
                undefined,
                () => res(new THREE.Texture())
              )
            )
        )
      ).then((textures) => {
        if (cancelled) return;
        setPhotoTextures(textures);
        setReady(true);
      });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!ready || !CanvasComp) {
    return <div className={className} style={{ background: HEX_VERDE_DEEP }} />;
  }

  const Canvas = CanvasComp;

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`}>
      <Canvas
        dpr={isMobile ? [1, 1] : [1, 1.5]}
        performance={{ min: 0.5 }}
        gl={{ antialias: !isMobile, powerPreference: 'high-performance', alpha: false }}
        camera={{ fov: 56, near: 0.1, far: 60, position: [0, 1.65, 8.2] as [number, number, number] }}
        style={{ background: HEX_VERDE_DEEP }}
      >
        <Suspense fallback={null}>
          <SceneContent
            progressRef={progressRef}
            emitEvents={emitEvents}
            photoTextures={photoTextures}
          />
          {!isMobile && EffectComposerComp && BloomComp && VignetteComp && (
            <EffectComposerComp multisampling={0}>
              <BloomComp luminanceThreshold={0.62} luminanceSmoothing={0.55} intensity={1.1} mipmapBlur />
              <VignetteComp eskil={false} offset={0.22} darkness={0.55} />
            </EffectComposerComp>
          )}
        </Suspense>
      </Canvas>
      <div className="absolute inset-0 canvas-scrim" />
    </div>
  );
}
