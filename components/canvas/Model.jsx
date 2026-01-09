'use client'

import * as THREE from "three"
import React, { useRef } from 'react'
import { useRouter } from 'next/navigation'
import basicVertShad from "@/lib/shaders/vertex.glsl"
import basicFragShad from "@/lib/shaders/fragment.glsl"
import { shaderMaterial } from '@react-three/drei'
import { extend, useFrame } from '@react-three/fiber'
import { DoubleSide } from "three"

const textureLoader = new THREE.TextureLoader()
const planeTexture = textureLoader.load("./globe.svg")


const PlaneMaterial = shaderMaterial(
  {
    uTime : 0,
    uPlaneTexture: planeTexture
  },
  basicVertShad,
  basicFragShad,
)

extend({ PlaneMaterial })

export const Plane = () => {
  const meshRef = useRef()
  useFrame((state, delta) => {
    meshRef.current.uTime += delta
  })
  return (
    <mesh>
      <planeGeometry args={[1,1,16,16]} />
      <planeMaterial ref={meshRef} side={DoubleSide} wireframe/>
    </mesh>
  )
}

export const Sphere = () => {
  const meshRef = useRef()
  useFrame((state, delta) => {
    meshRef.current.uTime += delta
  })
  return (
    <mesh>
      <sphereGeometry args={[10,16,16]} />
      <planeMaterial ref={meshRef} side={DoubleSide} wireframe/>
    </mesh>
  )
}

