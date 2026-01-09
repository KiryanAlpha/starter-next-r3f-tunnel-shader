'use client';

import dynamic from "next/dynamic";
import { OrbitControls, Stage } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import Image from "next/image";
import { Suspense } from "react";

const Plane = dynamic(() => import('@/components/canvas/Model').then((mod) => mod.Plane), { ssr: false })
const Sphere = dynamic(() => import('@/components/canvas/Model').then((mod) => mod.Sphere), { ssr: false })
const View = dynamic(() => import('@/components/canvas/View').then((mod) => mod.View), { ssr: false })
const Common = dynamic(() => import('@/components/canvas/View').then((mod) => mod.Common), { ssr: false })

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="w-full">
          <View orbit className='flex h-96 w-full flex-col items-center justify-center' >
            <Suspense fallback={"null"}>
              <Stage environment={"studio"} intensity={0.5} >
              <Plane />
              <Common />
              </Stage>
            </Suspense>
          </View>
        </div>
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            + r3f + tunnel-rat.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Starting point.
          </p>
        </div>
        <div className="w-full">
          <View orbit className='flex h-96 w-full flex-col items-center justify-center' >
            <Suspense fallback={"null"}>
              <Stage environment={"studio"} intensity={0.5} >
              <Sphere />
              <Common />
              </Stage>
            </Suspense>
          </View>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-39.5"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Test
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/8 px-5 transition-colors hover:border-transparent hover:bg-black/4 dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-39.5"
            target="_blank"
            rel="noopener noreferrer"
          >
            Test
          </a>
        </div>
      </main>
    </div>
  );
}
