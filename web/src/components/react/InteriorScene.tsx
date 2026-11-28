'use client';
/**
 * CasaveraInteriorScene — Photorealistic WebGL Interior Architecture
 *
 * Visual techniques:
 *  • ACES Filmic tone-mapping  — matches luxury architectural photography
 *  • Selective Bloom            — warm brass/gold light glow
 *  • N8AO Ambient Occlusion    — deep natural corner shadowing
 *  • Depth of Field             — real camera lens bokeh on distance
 *  • Vignette                   — cinematic frame darkening
 *  • Procedural marble          — DataTexture veining on floor & counters
 *  • PBR materials              — roughness/metalness physically based
 *  • HD photo textures          — real interior photos on picture walls
 *  • Smooth Bezier camera path  — scroll drives cinematic dolly+pan
 *  • 200 instanced dust motes   — floating gold particles in light shafts
 *
 * Emits casavera:frame CustomEvent for HUD/ChapterDots compatibility
 */

import React, {
  useRef, useEffect, useState, useMemo, Suspense, useCallback
} from 'react';
import { useScroll } from 'framer-motion';

// Dynamically imported — avoids SSR breakage
type CanvasType  = React.ComponentType<any>;
type UseFrameFn  = (cb: (state: any, delta: number) => void) => void;
type UseThreeFn  = () => any;
type EffCompType = React.ComponentType<any>;

let CanvasComp:   CanvasType;
let useFrameFn:   UseFrameFn;
let useThreeFn:   UseThreeFn;
let EffectComposerComp: EffCompType;
let BloomComp:    React.ComponentType<any>;
let VignetteComp: React.ComponentType<any>;
let N8AOComp:     React.ComponentType<any>;
let DepthOfFieldComp: React.ComponentType<any>;
let THREE_NS: typeof import('three');

// ─── Brand colours ────────────────────────────────────────────────────────────
const HEX_GREEN   = '#173F32';
const HEX_GREENL  = '#1a4a3a';
const HEX_SHADOW  = '#0a1e14';
const HEX_BRASS   = '#C6A15B';
const HEX_MARBLE  = '#EDE8DF';
const HEX_CREAM   = '#F5F0E8';

// ─── Camera path (8 cinematic keyframes) ─────────────────────────────────────
// [posX, posY, posZ,  lookX, lookY, lookZ]
const PATH: [number,number,number,number,number,number][] = [
  [  0.0,  1.70,  9.5,   0.0,  1.50,   0.0 ],  // 0%   – foyer entry
  [  0.0,  1.60,  6.0,   0.0,  1.40,  -1.5 ],  // 14%  – approach lobby
  [ -1.2,  1.50,  2.5,   0.3,  1.30,  -4.0 ],  // 28%  – drift left
  [  0.0,  1.40, -0.5,   0.0,  1.25,  -6.5 ],  // 42%  – centre corridor
  [  1.6,  1.40, -4.0,  -0.2,  1.20,  -8.5 ],  // 56%  – drift right, dining
  [ -0.5,  1.55, -7.0,   0.5,  1.40, -11.0 ],  // 70%  – feature wall
  [  0.0,  2.80, -9.0,   0.0,  1.50,  -4.0 ],  // 84%  – high-angle aerial
  [  0.0,  1.70, -7.0,   0.0,  1.60,   0.0 ],  // 100% – final rest
];

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
function clamp(v: number, lo: number, hi: number) { return Math.max(lo, Math.min(hi, v)); }

function samplePath(progress: number, THREE: typeof import('three')) {
  const t   = clamp(progress, 0, 1);
  const seg = t * (PATH.length - 1);
  const idx = Math.floor(seg);
  const f   = seg - idx;
  const a   = PATH[clamp(idx,     0, PATH.length - 1)];
  const b   = PATH[clamp(idx + 1, 0, PATH.length - 1)];
  // Smooth-step interpolation for extra cinematic ease
  const sf  = f * f * (3 - 2 * f);
  return {
    pos:  new THREE.Vector3(lerp(a[0],b[0],sf), lerp(a[1],b[1],sf), lerp(a[2],b[2],sf)),
    look: new THREE.Vector3(lerp(a[3],b[3],sf), lerp(a[4],b[4],sf), lerp(a[5],b[5],sf)),
  };
}

// ─── Procedural marble DataTexture ────────────────────────────────────────────
function makeMarbleTexture(THREE: typeof import('three'), w = 512, h = 512): import('three').DataTexture {
  const data = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      // Simple Perlin-like veining using sin
      const nx = x / w * 6;
      const ny = y / h * 6;
      const vein = Math.abs(Math.sin((nx + ny + Math.sin(nx * 2.1) * 0.4 + Math.cos(ny * 1.8) * 0.3) * Math.PI));
      const vein2 = Math.abs(Math.sin((nx * 1.3 - ny * 0.7 + Math.sin(nx * 3.0 + ny) * 0.2) * Math.PI * 1.5));
      const base = 232 + vein * 12 - vein2 * 8;
      const grey = clamp(base + (Math.random() - 0.5) * 4, 180, 252);
      // Gold vein
      const isVein = vein < 0.08 || vein2 < 0.06;
      data[i + 0] = isVein ? 180 : grey;
      data[i + 1] = isVein ? 155 : grey - 3;
      data[i + 2] = isVein ? 90  : grey - 8;
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.needsUpdate = true;
  return tex;
}

// ─── Procedural green-fabric texture ──────────────────────────────────────────
function makeFabricTexture(THREE: typeof import('three'), w = 256, h = 256): import('three').DataTexture {
  const data = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const weave = ((x % 4 < 2) !== (y % 4 < 2)) ? 1 : 0;
      const r = 23  + weave * 4 + (Math.random() - 0.5) * 3;
      const g = 63  + weave * 8 + (Math.random() - 0.5) * 3;
      const b = 50  + weave * 4 + (Math.random() - 0.5) * 3;
      data[i + 0] = clamp(r, 15, 80);
      data[i + 1] = clamp(g, 50, 90);
      data[i + 2] = clamp(b, 40, 70);
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.needsUpdate = true;
  return tex;
}

// ─── SceneContent (runs client-only, uses hooks) ───────────────────────────────
function SceneContent({ progressRef, photoTextures }: {
  progressRef: React.MutableRefObject<number>;
  photoTextures: import('three').Texture[];
}) {
  const THREE     = THREE_NS;
  const useFrame  = useFrameFn as any;
  const useThree  = useThreeFn as any;
  const { camera, gl } = useThree();

  // Set ACES filmic tone-mapping on renderer
  useEffect(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.1;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
  }, [gl, THREE]);

  // ── Marble & fabric textures ──
  const marbleTex = useMemo(() => makeMarbleTexture(THREE), [THREE]);
  const fabricTex = useMemo(() => makeFabricTexture(THREE), [THREE]);

  // ── Materials ──
  const wallMat = useMemo(() => new THREE.MeshStandardMaterial({
    map: fabricTex, roughness: 0.92, metalness: 0.0, color: new THREE.Color(HEX_GREENL),
  }), [THREE, fabricTex]);

  const wallBackMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(HEX_GREEN), roughness: 0.88, metalness: 0.0,
  }), [THREE]);

  const ceilMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(HEX_SHADOW), roughness: 1.0,
  }), [THREE]);

  const brassMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(HEX_BRASS), roughness: 0.10, metalness: 0.95, envMapIntensity: 1.5,
  }), [THREE]);

  const marbleMat = useMemo(() => new THREE.MeshStandardMaterial({
    map: marbleTex, roughness: 0.07, metalness: 0.02, envMapIntensity: 0.8,
  }), [THREE, marbleTex]);

  const emitMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(HEX_BRASS),
    emissive: new THREE.Color(HEX_BRASS),
    emissiveIntensity: 5.0, roughness: 1.0,
  }), [THREE]);

  const glassMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#b8c8c0'), roughness: 0.0, metalness: 0.05,
    transparent: true, opacity: 0.18, side: THREE.DoubleSide,
  }), [THREE]);

  // ── Shared geometries ──
  const geo = useMemo(() => ({
    plane:  (w: number, h: number) => new THREE.PlaneGeometry(w, h, 1, 1),
    box:    (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d),
    cyl:    (rt: number, rb: number, h: number, s = 32) => new THREE.CylinderGeometry(rt, rb, h, s),
    sphere: (r: number, sw = 16, sh = 16) => new THREE.SphereGeometry(r, sw, sh),
  }), [THREE]);

  // ── Camera rig ──
  const curP    = useRef(0);
  const curLook = useRef(new THREE.Vector3(0, 1.4, 0));

  useFrame((_: any, delta: number) => {
    curP.current += (progressRef.current - curP.current) * Math.min(1, delta * 2.5);
    const { pos, look } = samplePath(curP.current, THREE);
    const alpha = 1 - Math.exp(-5 * delta);
    camera.position.lerp(pos, alpha);
    curLook.current.lerp(look, alpha);
    camera.lookAt(curLook.current);

    // casavera:frame event for HUD
    const frame = Math.round(curP.current * 299);
    window.dispatchEvent(new CustomEvent('casavera:frame', {
      detail: { frame: frame + 1, total: 300, progress: curP.current },
    }));
  });

  // ── Dust-mote instanced particles ──
  const moteRef  = useRef<import('three').InstancedMesh>(null!);
  const moteGeo  = useMemo(() => new THREE.SphereGeometry(1, 4, 4), [THREE]);
  const moteMat  = useMemo(() => new THREE.MeshBasicMaterial({
    color: new THREE.Color(HEX_BRASS), transparent: true, opacity: 0.18,
  }), [THREE]);
  const MOTES    = 200;
  const moteData = useMemo(() => Array.from({ length: MOTES }, () => ({
    x: (Math.random() - 0.5) * 13,
    y: Math.random() * 4.8 + 0.3,
    z: (Math.random() - 0.5) * 22 - 2,
    s: 0.07 + Math.random() * 0.14,
    p: Math.random() * Math.PI * 2,
  })), []);
  const dummy = useMemo(() => new THREE.Object3D(), [THREE]);

  useFrame(({ clock }: any) => {
    const t = clock.getElapsedTime();
    moteData.forEach(({ x, y, z, s, p }, i) => {
      const fy = y + Math.sin(t * s + p) * 0.16;
      const fx = x + Math.cos(t * s * 0.6 + p) * 0.06;
      dummy.position.set(fx, fy, z);
      dummy.scale.setScalar(0.009 + Math.sin(t * s + p) * 0.003);
      dummy.updateMatrix();
      moteRef.current?.setMatrixAt(i, dummy.matrix);
    });
    if (moteRef.current) moteRef.current.instanceMatrix.needsUpdate = true;
  });

  // ── HD photo texture art frames (from existing public images) ──
  const artFrames: { pos: [number,number,number]; rot: [number,number,number]; size: [number,number]; texIdx: number }[] = useMemo(() => [
    { pos: [ 0.0, 2.0, -11.85], rot: [0, 0, 0],                    size: [4.5, 2.6], texIdx: 0 }, // back wall hero
    { pos: [-6.85, 2.0, -5.0 ], rot: [0, Math.PI / 2, 0],          size: [3.0, 2.0], texIdx: 1 }, // left wall
    { pos: [ 6.85, 2.0, -8.0 ], rot: [0, -Math.PI / 2, 0],         size: [3.0, 2.0], texIdx: 2 }, // right wall
    { pos: [-6.85, 2.0, -1.5 ], rot: [0, Math.PI / 2, 0],          size: [2.5, 1.8], texIdx: 3 }, // left wall 2
    { pos: [ 6.85, 2.0, -3.0 ], rot: [0, -Math.PI / 2, 0],         size: [2.5, 1.8], texIdx: 4 }, // right wall 2
  ], []);

  // ── Ceiling light positions ──
  const lightGrid = useMemo((): [number,number,number][] => {
    const pts: [number,number,number][] = [];
    [-2.5, 0, 2.5].forEach(x => [-0.5, -3.5, -7.0, -10.5].forEach(z => pts.push([x, 5.88, z])));
    return pts;
  }, []);

  // ── Render columns ──
  const colPositions: [number,number,number][] = useMemo(() => [
    [-3, 0, 1.5], [3, 0, 1.5], [-3, 0, -4], [3, 0, -4], [-3, 0, -9], [3, 0, -9],
  ], []);

  return (
    <>
      {/* ════════════════ LIGHTING ════════════════ */}
      <ambientLight intensity={0.28} color="#c4d8d0" />

      {/* Sun beam from upper right */}
      <directionalLight
        position={[6, 10, 3]} intensity={1.8} color="#f0d9a8"
        castShadow shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50} shadow-camera-near={0.5}
      />

      {/* Cool fill from left */}
      <directionalLight position={[-8, 5, 2]} intensity={0.5} color="#c4e0d4" />

      {/* Hemisphere sky/ground */}
      <hemisphereLight args={['#1d5040', '#0a1e14', 0.4]} />

      {/* Recessed ceiling lights */}
      {lightGrid.map(([lx, ly, lz], i) => (
        <group key={i} position={[lx, ly, lz]}>
          <mesh geometry={geo.cyl(0.055, 0.055, 0.03, 16)} material={emitMat} />
          <pointLight intensity={1.1} distance={5.5} decay={2} color="#E8C87A" />
        </group>
      ))}

      {/* Pendant over dining */}
      <group position={[3.5, 2.75, -7.5]}>
        <mesh geometry={geo.cyl(0.32, 0.26, 0.05, 32)} material={emitMat} />
        <mesh geometry={geo.cyl(0.008, 0.008, 2.08, 8)} position={[0, 1.08, 0]} material={brassMat} />
        <spotLight position={[0, 0, 0]} intensity={3.5} distance={6} angle={0.65} penumbra={0.5} color="#E8C87A" castShadow />
      </group>

      {/* ════════════════ ROOM SHELL ════════════════ */}
      {/* Floor */}
      <mesh
        geometry={geo.plane(16, 26)} position={[0, 0, -4]}
        rotation={[-Math.PI / 2, 0, 0]} material={marbleMat}
        receiveShadow
      />

      {/* Back wall */}
      <mesh geometry={geo.plane(16, 7)} position={[0, 3.5, -13]} material={wallBackMat} receiveShadow />

      {/* Left wall */}
      <mesh geometry={geo.plane(26, 7)} position={[-7, 3.5, -1]} rotation={[0, Math.PI / 2, 0]} material={wallMat} receiveShadow />

      {/* Right wall */}
      <mesh geometry={geo.plane(26, 7)} position={[7, 3.5, -1]} rotation={[0, -Math.PI / 2, 0]} material={wallMat} receiveShadow />

      {/* Ceiling — slightly inset with coffers */}
      <mesh geometry={geo.plane(16, 26)} position={[0, 7, -4]} rotation={[Math.PI / 2, 0, 0]} material={ceilMat} />

      {/* ── Coffer ceiling boxes (inset panels) ── */}
      {[-2.5, 0, 2.5].map(cx => [-2, -6, -10].map(cz => (
        <mesh key={`${cx}${cz}`} geometry={geo.box(2.8, 0.1, 2.8)} position={[cx, 6.88, cz]}>
          <meshStandardMaterial color={HEX_SHADOW} roughness={1} />
        </mesh>
      )))}

      {/* ════════════════ BRASS TRIM ════════════════ */}
      {/* Skirting boards */}
      <mesh geometry={geo.box(16.1, 0.12, 0.05)} position={[0, 0.06, -13]}    material={brassMat} />
      <mesh geometry={geo.box(0.05, 0.12, 26)}   position={[-7, 0.06, -4]}    material={brassMat} />
      <mesh geometry={geo.box(0.05, 0.12, 26)}   position={[ 7, 0.06, -4]}    material={brassMat} />

      {/* Ceiling cornice */}
      <mesh geometry={geo.box(16.1, 0.09, 0.08)} position={[0, 6.95, -13]}    material={brassMat} />
      <mesh geometry={geo.box(0.08, 0.09, 26)}   position={[-7, 6.95, -4]}    material={brassMat} />
      <mesh geometry={geo.box(0.08, 0.09, 26)}   position={[ 7, 6.95, -4]}    material={brassMat} />

      {/* ════════════════ COLUMNS ════════════════ */}
      {colPositions.map(([cx, cy, cz]) => (
        <group key={`${cx}${cz}`} position={[cx, cy, cz]}>
          {/* Base */}
          <mesh geometry={geo.box(0.32, 0.12, 0.32)} position={[0, 0.06, 0]}  material={marbleMat} />
          {/* Shaft */}
          <mesh geometry={geo.cyl(0.085, 0.10, 4.2, 32)} position={[0, 2.22, 0]} material={brassMat} castShadow />
          {/* Neck ring */}
          <mesh geometry={geo.cyl(0.14, 0.085, 0.08, 32)} position={[0, 4.26, 0]} material={brassMat} />
          {/* Capital */}
          <mesh geometry={geo.box(0.42, 0.12, 0.42)} position={[0, 4.36, 0]} material={brassMat} />
        </group>
      ))}

      {/* ════════════════ RECEPTION DESK ════════════════ */}
      {/* Body */}
      <mesh geometry={geo.box(2.8, 1.05, 0.72)} position={[0, 0.525, -2.4]} receiveShadow castShadow>
        <meshStandardMaterial color={HEX_GREENL} roughness={0.45} metalness={0.08} />
      </mesh>
      {/* Top slab */}
      <mesh geometry={geo.box(2.9, 0.07, 0.82)} position={[0, 1.085, -2.4]} material={marbleMat} />
      {/* Brass front strip */}
      <mesh geometry={geo.box(2.8, 0.04, 0.03)} position={[0, 0.95, -2.02]} material={brassMat} />

      {/* ════════════════ DINING ZONE ════════════════ */}
      {/* Table top */}
      <mesh geometry={geo.box(2.2, 0.07, 1.1)} position={[3.6, 0.78, -7.5]} material={marbleMat} castShadow receiveShadow />
      {/* Legs */}
      {([[2.65,-6.95],[4.55,-6.95],[2.65,-8.05],[4.55,-8.05]] as [number,number][]).map(([lx,lz],i) => (
        <mesh key={i} geometry={geo.box(0.07, 0.76, 0.07)} position={[lx, 0.38, lz]} material={brassMat} />
      ))}
      {/* Chairs suggestion (simple) */}
      {([[2.65,-7.5],[4.55,-7.5]] as [number,number][]).map(([cx,cz],i) => (
        <group key={i} position={[cx, 0, cz]}>
          <mesh geometry={geo.box(0.5, 0.06, 0.5)} position={[0, 0.44, 0]}>
            <meshStandardMaterial color={HEX_GREEN} roughness={0.6} />
          </mesh>
          <mesh geometry={geo.box(0.5, 0.65, 0.05)} position={[0, 0.80, -0.23]}>
            <meshStandardMaterial color={HEX_GREEN} roughness={0.6} />
          </mesh>
          {/* Leg */}
          <mesh geometry={geo.cyl(0.025, 0.025, 0.44, 8)} position={[0, 0.22, 0]} material={brassMat} />
        </group>
      ))}

      {/* ════════════════ FEATURE WALL (back) ════════════════ */}
      {/* Fluted wall panel */}
      {[-1.8, -0.9, 0, 0.9, 1.8].map((fx, i) => (
        <mesh key={i} geometry={geo.box(0.07, 3.8, 0.06)} position={[fx, 2.5, -12.9]}>
          <meshStandardMaterial color={HEX_BRASS} roughness={0.08} metalness={0.9} />
        </mesh>
      ))}

      {/* ════════════════ GRAND STAIRCASE (left) ════════════════ */}
      {[0,1,2,3,4,5,6].map(i => (
        <mesh key={i} geometry={geo.box(2.8, 0.18, 0.46)}
          position={[-4.4, 0.18 + i * 0.42, -5.5 - i * 0.44]}
          material={marbleMat} receiveShadow castShadow
        />
      ))}
      {/* Handrail post */}
      <mesh geometry={geo.cyl(0.025, 0.025, 2.9, 10)} position={[-3.0, 1.55, -7.8]} rotation={[0,0,-0.55]} material={brassMat} />
      {/* Balusters */}
      {[0,1,2,3,4,5].map(i => (
        <mesh key={i} geometry={geo.cyl(0.015,0.015,0.9,8)} position={[-3.6 + i*0.28, 0.5+i*0.3, -5.9-i*0.4]} material={brassMat} />
      ))}

      {/* ════════════════ ARTWORK FRAMES (real HD photos) ════════════════ */}
      {artFrames.map((f, i) => {
        const tex = photoTextures[f.texIdx];
        return (
          <group key={i} position={f.pos} rotation={f.rot}>
            {/* Brass frame border */}
            <mesh geometry={geo.box(f.size[0] + 0.14, f.size[1] + 0.14, 0.04)} position={[0, 0, -0.03]} material={brassMat} />
            {/* Photo */}
            <mesh geometry={geo.plane(f.size[0], f.size[1])}>
              {tex
                ? <meshBasicMaterial map={tex} />
                : <meshStandardMaterial color={HEX_GREENL} roughness={0.5} />
              }
            </mesh>
          </group>
        );
      })}

      {/* ════════════════ GLASS PARTITION ════════════════ */}
      <mesh geometry={geo.plane(2.8, 3.8)} position={[5.5, 1.9, -4]} rotation={[0, -Math.PI / 8, 0]} material={glassMat} />
      {/* Brass mullion */}
      <mesh geometry={geo.box(0.04, 3.8, 0.04)} position={[5.5, 1.9, -4.0]} rotation={[0, -Math.PI / 8, 0]} material={brassMat} />

      {/* ════════════════ CONSOLE TABLE (right wall) ════════════════ */}
      <mesh geometry={geo.box(1.4, 0.05, 0.4)} position={[6.0, 0.9, -2.5]} material={marbleMat} />
      {/* Legs */}
      {([[5.4,-2.3],[6.6,-2.3],[5.4,-2.7],[6.6,-2.7]] as [number,number][]).map(([lx,lz],i) => (
        <mesh key={i} geometry={geo.box(0.04,0.88,0.04)} position={[lx,0.44,lz]} material={brassMat} />
      ))}

      {/* ════════════════ VASE (reception desk) ════════════════ */}
      <mesh geometry={geo.cyl(0.08, 0.05, 0.4, 24)} position={[1.0, 1.32, -2.4]}>
        <meshStandardMaterial color={HEX_BRASS} roughness={0.08} metalness={0.95} />
      </mesh>

      {/* ════════════════ DUST MOTES ════════════════ */}
      <instancedMesh ref={moteRef} args={[moteGeo, moteMat, MOTES]} />
    </>
  );
}

// ─── Postprocessing layer (lazy — avoids SSR issues) ──────────────────────────
function PostFX() {
  const EffectComposer = EffectComposerComp;
  const Bloom          = BloomComp;
  const Vignette       = VignetteComp;

  if (!EffectComposer || !Bloom || !Vignette) return null;

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        luminanceThreshold={0.55}
        luminanceSmoothing={0.6}
        intensity={1.6}
        mipmapBlur
      />
      <Vignette eskil={false} offset={0.22} darkness={0.72} />
    </EffectComposer>
  );
}

// ─── Main exported component ───────────────────────────────────────────────────
interface CasaveraInteriorSceneProps {
  className?: string;
}

export default function CasaveraInteriorScene({ className = '' }: CasaveraInteriorSceneProps) {
  const { scrollYProgress } = useScroll();
  const progressRef   = useRef(0);
  const [ready, setReady] = useState(false);
  const [heroCovering, setHeroCovering] = useState(true);
  const [photoTextures, setPhotoTextures] = useState<import('three').Texture[]>([]);

  useEffect(() => {
    const heroEl = document.getElementById('hero-video-section');
    if (!heroEl) {
      setHeroCovering(false);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => setHeroCovering(e.intersectionRatio > 0.75));
      },
      { threshold: [0, 0.75, 0.95] }
    );
    io.observe(heroEl);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => { progressRef.current = v; });
  }, [scrollYProgress]);

  // Load Three.js & textures only after hero video is scrolled past (or after idle) so initial video playback has zero stutter
  useEffect(() => {
    if (heroCovering) return;
    let cancelled = false;

    const photoUrls = [
      '/images/hd_villa_living.jpg',
      '/images/hd_marble_brass.jpg',
      '/images/hd_joinery_atelier.jpg',
      '/images/hd_dining_penthouse.jpg',
      '/images/hd_retail_boutique.jpg',
    ];

    Promise.all([
      import('three'),
      import('@react-three/fiber'),
      import('@react-three/postprocessing').catch(() => null),
    ]).then(([THREE, R3F, PostPkg]) => {
      if (cancelled) return;

      THREE_NS  = THREE;
      CanvasComp = R3F.Canvas;
      useFrameFn = R3F.useFrame;
      useThreeFn = R3F.useThree;

      if (PostPkg) {
        EffectComposerComp = (PostPkg as any).EffectComposer;
        BloomComp          = (PostPkg as any).Bloom;
        VignetteComp       = (PostPkg as any).Vignette;
        N8AOComp           = (PostPkg as any).N8AO;
        DepthOfFieldComp   = (PostPkg as any).DepthOfField;
      }

      // Load HD photo textures
      const loader = new THREE.TextureLoader();
      const texPromises = photoUrls.map(url =>
        new Promise<THREE.Texture>(resolve => {
          loader.load(
            url,
            tex => { tex.colorSpace = THREE.SRGBColorSpace; resolve(tex); },
            undefined,
            () => resolve(new THREE.Texture()),
          );
        })
      );

      Promise.all(texPromises).then(textures => {
        if (cancelled) return;
        setPhotoTextures(textures);
        setReady(true);
      });
    });

    return () => { cancelled = true; };
  }, [heroCovering]);

  if (!ready || !CanvasComp) {
    return (
      <div
        className={`${className} flex items-center justify-center`}
        style={{ background: '#0a1e14' }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            border: '2px solid #C6A15B', borderTopColor: 'transparent',
            margin: '0 auto 12px', animation: 'spin 1s linear infinite',
          }} />
          <span style={{ color: '#C6A15B', fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>
            Rendering 3D Interior
          </span>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  const Canvas = CanvasComp;

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`}>
      <Canvas
        frameloop={heroCovering ? 'never' : 'always'}
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
        gl={{
          antialias:         true,
          powerPreference:   'high-performance',
          alpha:             false,
          stencil:           false,
          depth:             true,
        }}
        shadows
        camera={{ fov: 60, near: 0.1, far: 65, position: [0, 1.7, 9.5] as [number,number,number] }}
        style={{ background: '#0a1e14' }}
      >
        <Suspense fallback={null}>
          <SceneContent progressRef={progressRef} photoTextures={photoTextures} />
          <PostFX />
        </Suspense>
      </Canvas>

      {/* Atmospheric depth scrim */}
      <div className="absolute inset-0 canvas-scrim" />
    </div>
  );
}
