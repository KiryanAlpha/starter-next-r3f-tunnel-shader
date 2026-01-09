'use client';

import { Canvas } from '@react-three/fiber';
import { Preload, Stats } from '@react-three/drei';
import { r3f } from '@/lib/tunnel';
import * as THREE from 'three'

export default function Scene({...props}) {
  return (
    <Canvas {...props} onCreated={(state) => (state.gl.toneMapping= THREE.AgXToneMapping)}>
      <r3f.Out />
      <Preload all />
      <Stats />
    </Canvas>
  );
}