'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { easing } from 'maath';
import { BAG, PUMP, VACUUM_SCALE, ZIP_X, createBagGeometry, roundedRectShape } from './geometry';
import { createRipstopTexture } from './textures';
import { live } from './live';
import { getUi } from '@/lib/store';
import { HotspotAnchor } from './Hotspot';

const N_FRONT: [number, number, number] = [0, 0, 1];
const N_SIDE: [number, number, number] = [1, 0, 0];

/** Палитры материалов для двух расцветок (сняты с фото исходников). */
const PALETTE = {
  black: { body: '#232427', zip: '#141517', pad: '#5a5d61', cap: '#4a4d51', rough: 0.5 },
  khaki: { body: '#7d6238', zip: '#3c3d40', pad: '#7d8084', cap: '#6c6f73', rough: 0.5 },
} as const;

const tmpColor = new THREE.Color();

export function ProceduralBag({ lowPower }: { lowPower: boolean }) {
  const geo = useMemo(() => createBagGeometry(), []);
  const ripstop = useMemo(() => createRipstopTexture(), []);
  const padGeo = useMemo(
    () =>
      new THREE.ExtrudeGeometry(roundedRectShape(0.66, 0.78, 0.17), {
        depth: 0.035,
        bevelEnabled: true,
        bevelThickness: 0.014,
        bevelSize: 0.014,
        bevelSegments: 3,
        curveSegments: 14,
      }),
    [],
  );
  const padInnerGeo = useMemo(
    () =>
      new THREE.ExtrudeGeometry(roundedRectShape(0.5, 0.62, 0.13), {
        depth: 0.012,
        bevelEnabled: true,
        bevelThickness: 0.006,
        bevelSize: 0.006,
        bevelSegments: 2,
        curveSegments: 14,
      }),
    [],
  );

  const mats = useMemo(() => {
    const body = new THREE.MeshPhysicalMaterial({
      color: PALETTE.black.body,
      roughness: PALETTE.black.rough,
      roughnessMap: ripstop,
      bumpMap: ripstop,
      bumpScale: 0.22,
      clearcoat: 0.35,
      clearcoatRoughness: 0.45,
      sheen: 0.25,
      sheenRoughness: 0.6,
      // Полупрозрачность хаки: на десктопе — transmission, на слабых — opacity.
      transmission: lowPower ? 0 : 0.001,
      thickness: 0.6,
      ior: 1.4,
      attenuationColor: new THREE.Color('#7a5c2e'),
      attenuationDistance: 2.5,
      transparent: lowPower,
    });
    const tape = body.clone();
    tape.transmission = 0;
    const zip = new THREE.MeshStandardMaterial({ color: PALETTE.black.zip, roughness: 0.35, metalness: 0.05 });
    const groove = new THREE.MeshStandardMaterial({ color: '#050506', roughness: 0.6 });
    const pad = new THREE.MeshStandardMaterial({ color: PALETTE.black.pad, roughness: 0.55 });
    const cap = new THREE.MeshStandardMaterial({ color: PALETTE.black.cap, roughness: 0.5 });
    const metal = new THREE.MeshStandardMaterial({ color: '#9a9ca0', roughness: 0.25, metalness: 0.9 });
    const strap = new THREE.MeshStandardMaterial({ color: '#18191b', roughness: 0.8 });
    const pumpFace = new THREE.MeshStandardMaterial({ color: '#0d0d0e', roughness: 0.4 });
    const led = new THREE.MeshStandardMaterial({ color: '#c6dd6b', emissive: '#c6dd6b', emissiveIntensity: 0 });
    return { body, tape, zip, groove, pad, cap, metal, strap, pumpFace, led };
  }, [lowPower, ripstop]);

  // R3F назначает geometry после создания меша — морф-таргеты нужно инициализировать вручную
  useLayoutEffect(() => {
    bodyRef.current?.updateMorphTargets();
  }, [geo]);

  useEffect(
    () => () => {
      Object.values(mats).forEach((m) => m.dispose());
    },
    [mats],
  );

  const bodyRef = useRef<THREE.Mesh>(null);
  const frontRef = useRef<THREE.Group>(null);
  const backRef = useRef<THREE.Group>(null);
  const capRef = useRef<THREE.Group>(null);
  const sideRef = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    const { color } = getUi();
    const p = PALETTE[color];
    const khaki = color === 'khaki' ? 1 : 0;
    easing.dampC(mats.body.color, p.body, 0.25, dt);
    tmpColor.set(p.body).multiplyScalar(0.78);
    easing.dampC(mats.tape.color, tmpColor, 0.25, dt);
    easing.dampC(mats.zip.color, p.zip, 0.25, dt);
    easing.dampC(mats.pad.color, p.pad, 0.25, dt);
    easing.dampC(mats.cap.color, p.cap, 0.25, dt);
    easing.damp(mats.body, 'roughness', p.rough, 0.25, dt);
    if (lowPower) {
      easing.damp(mats.body, 'opacity', khaki ? 0.9 : 1, 0.25, dt);
    } else {
      easing.damp(mats.body, 'transmission', khaki ? 0.16 : 0.001, 0.25, dt);
    }

    const v = live.vacuum;
    if (bodyRef.current?.morphTargetInfluences) bodyRef.current.morphTargetInfluences[0] = v;
    const zFront = THREE.MathUtils.lerp(BAG.d / 2, (BAG.d / 2) * VACUUM_SCALE, v);
    if (frontRef.current) frontRef.current.position.z = zFront;
    // точка на боковине (y = −0.9): сжатие каркаса по X + прогиб (см. geometry.ts)
    if (sideRef.current) sideRef.current.position.x = BAG.w / 2 + 0.02 - 0.03 * v;
    if (backRef.current) backRef.current.position.z = -zFront;

    // Крышка насоса: дуга в сторону + переворот, открывая USB-C и кнопку
    const c = live.cap;
    if (capRef.current) {
      capRef.current.position.set(-0.62 * c, -0.04 * c, 0.165 + Math.sin(c * Math.PI) * 0.35 - 0.06 * c);
      capRef.current.rotation.y = -Math.PI * c;
    }
    mats.led.emissiveIntensity = c * (1.6 + Math.sin(performance.now() / 220) * 0.6);
  });

  const H = BAG.h;
  const zipLen = 3.95;
  const ribs = useMemo(() => Array.from({ length: 32 }, (_, i) => (i / 32) * Math.PI * 2), []);

  return (
    <group>
      {/* Корпус */}
      <mesh ref={bodyRef} geometry={geo} material={mats.body} castShadow receiveShadow />

      {/* Ручка-петля сверху */}
      <group position={[0, H / 2 - 0.02, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh material={mats.strap} scale={[1, 1, 4]}>
          <torusGeometry args={[0.17, 0.022, 10, 28, Math.PI]} />
        </mesh>
      </group>

      {/* Материал: хотспот на боковой грани */}
      {/* Боковина при сжатии чуть уходит внутрь — якорь следует за поверхностью */}
      <group ref={sideRef} position={[BAG.w / 2 + 0.02, 0, 0]}>
        <HotspotAnchor id="material" position={[0, -0.9, 0]} normal={N_SIDE} />
      </group>

      {/* ФРОНТ: молния + насос (едут по Z вместе со сжатием) */}
      <group ref={frontRef} position={[0, 0, BAG.d / 2]}>
        {/* Герметичная молния */}
        <group position={[ZIP_X, -0.05, 0]}>
          <mesh material={mats.zip} position={[0, 0, 0.004]}>
            <boxGeometry args={[0.17, zipLen, 0.014]} />
          </mesh>
          <mesh material={mats.groove} position={[0, 0, 0.012]}>
            <boxGeometry args={[0.014, zipLen, 0.006]} />
          </mesh>
          {/* бегунок */}
          <RoundedBox args={[0.11, 0.22, 0.06]} radius={0.025} position={[0, 1.78, 0.04]} material={mats.metal} />
          {/* Т-образный язычок */}
          <mesh material={mats.zip} position={[0, 1.56, 0.05]}>
            <boxGeometry args={[0.05, 0.3, 0.022]} />
          </mesh>
          <RoundedBox args={[0.17, 0.06, 0.03]} radius={0.012} position={[0, 1.4, 0.05]} material={mats.zip} />
        </group>
        <HotspotAnchor id="zipper" position={[ZIP_X, -0.7, 0.06]} normal={N_FRONT} />

        {/* Площадка встроенного насоса */}
        <group position={[PUMP.x, PUMP.y, -0.02]}>
          <mesh geometry={padGeo} material={mats.pad} />
          <mesh geometry={padInnerGeo} material={mats.pad} position={[0, 0, 0.05]} />
          {/* корпус насоса + резьба */}
          <mesh material={mats.cap} position={[0, 0, 0.09]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.21, 0.06, 40]} />
          </mesh>
          <mesh material={mats.cap} position={[0, 0, 0.11]}>
            <torusGeometry args={[0.19, 0.012, 8, 40]} />
          </mesh>
          {/* торец насоса: USB-C, кнопка, индикатор */}
          <mesh material={mats.pumpFace} position={[0, 0, 0.125]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.17, 0.17, 0.02, 40]} />
          </mesh>
          <RoundedBox args={[0.11, 0.04, 0.02]} radius={0.016} position={[-0.04, 0.04, 0.135]} material={mats.metal} />
          <RoundedBox args={[0.085, 0.018, 0.02]} radius={0.007} position={[-0.04, 0.04, 0.142]} material={mats.groove} />
          <mesh material={mats.cap} position={[0.05, -0.03, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.028, 0.028, 0.02, 20]} />
          </mesh>
          <mesh material={mats.led} position={[-0.08, -0.08, 0.138]}>
            <sphereGeometry args={[0.012, 12, 12]} />
          </mesh>

          {/* Крышка на ремешке */}
          <group ref={capRef} position={[0, 0, 0.165]}>
            <mesh material={mats.cap} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.235, 0.235, 0.12, 48]} />
            </mesh>
            {ribs.map((a) => (
              <mesh
                key={a}
                material={mats.cap}
                position={[Math.cos(a) * 0.238, Math.sin(a) * 0.238, 0]}
                rotation={[0, 0, a]}
              >
                <boxGeometry args={[0.022, 0.03, 0.11]} />
              </mesh>
            ))}
            <mesh material={mats.cap} position={[0, 0, 0.07]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.13, 0.135, 0.025, 40]} />
            </mesh>
            {/* петля-фиксатор */}
            <mesh material={mats.pad} position={[0.12, 0.05, 0.07]} rotation={[0, 0, 0.5]} scale={[1, 1, 0.35]}>
              <torusGeometry args={[0.14, 0.024, 8, 28, Math.PI * 1.15]} />
            </mesh>
          </group>
        </group>
        <HotspotAnchor id="pump" position={[PUMP.x, PUMP.y, 0.32]} normal={N_FRONT} />
      </group>

      {/* ТЫЛ: поперечная проклеенная лента */}
      <group ref={backRef} position={[0, 0, -BAG.d / 2]}>
        <mesh material={mats.tape} position={[0, -0.45, -0.006]}>
          <boxGeometry args={[BAG.w - 0.5, 0.2, 0.012]} />
        </mesh>
      </group>
    </group>
  );
}
