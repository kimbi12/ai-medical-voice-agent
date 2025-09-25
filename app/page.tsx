"use client";


import { BentoGrid } from "@/components/ui/bento-grid";
import { motion } from "motion/react";
import { FeatureBentoGrid } from "./_components/FeatureBentoGrid";
import { UserButton, useUser } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative  my-10 flex  flex-col items-center justify-center">
      <Navbar/>
      <div className="absolute inset-y-0 left-0 h-full w-px bg-neutral-200/80 dark:bg-neutral-800/80">
        <div className="absolute top-0 h-40 w-px bg-gradient-to-b from-transparent via-blue-500 to-transparent" />
      </div>
      <div className="absolute inset-y-0 right-0 h-full w-px bg-neutral-200/80 dark:bg-neutral-800/80">
        <div className="absolute h-40 w-px bg-gradient-to-b from-transparent via-blue-500 to-transparent" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px w-full bg-neutral-200/80 dark:bg-neutral-800/80">
        <div className="absolute mx-auto h-px w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
      </div>
      <div className="px-4 py-10 md:py-20">
        <h1 className="relative z-10 mx-auto max-w-4xl text-center text-2xl font-bold text-slate-700 md:text-4xl lg:text-7xl dark:text-slate-300">
          {"TransformHealthcare with AI Medical Voice Agents" 
            .split(" ")
            .map((word, index) => (

              <motion.span
                key={index}
                initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.1,
                  ease: "easeInOut",
                }}
                className="mr-2 inline-block"
              >
                {word}
              </motion.span>
            ))}
        </h1>
        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.3,
            delay: 0.8,
          }}
          className="relative z-10 mx-auto max-w-xl py-4 text-center text-lg font-normal text-neutral-600 dark:text-neutral-400"
        >
          Deliver instant, accurate, and personalized patient support with our AI voice agents 24/7. Enhance your healthcare services today.
          Automate appointment scheduling, answer patient queries, and get follow-up with our cutting-edge AI technology.
        </motion.p>
        <Link href={'/sign-in'}>
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.3,
            delay: 1,
          }}
          className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          
          <button className="w-60 transform rounded-lg bg-black px-6 py-2 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200">
            Get Started
          </button>
          </motion.div>
          </Link>
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.3,
            delay: 1.2,
          }}
          className="relative z-10 mt-20 rounded-3xl border border-neutral-200 bg-neutral-100 p-4 shadow-md dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div className="w-full overflow-hidden rounded-xl border border-gray-300 dark:border-gray-700">
            <img
              src="https://assets.aceternity.com/pro/aceternity-landing.webp"
              alt="Landing page preview"
              className="aspect-[16/9] h-auto w-full object-cover"
              height={1000}
              width={1000}
            />
          </div>
        </motion.div>
      </div>
      <FeatureBentoGrid/>
    </div>
  );
}

const Navbar = () => {
  const {user}=useUser();
  return (
    <nav className=" fixed top-0 left-0 z-50 bg-white shadow  flex w-full items-center justify-between border-t border-b border-neutral-200 px-4 py-4 dark:border-neutral-800">
      <div className="flex items-center gap-2">
  <div className="relative">
    <div className="size-7 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
      <div className="w-4 h-4 border-2 border-white rounded-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/20"></div>
        <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-cyan-300 rounded-full animate-pulse"></div>
        <div className="absolute bottom-0.5 right-0.5 w-1 h-1 bg-purple-300 rounded-full animate-pulse delay-500"></div>
      </div>
    </div>
    <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full flex items-center justify-center shadow-sm">
      <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></div>
    </div>
  </div>
  <h1 className="text-base font-black md:text-2xl tracking-tight">
    <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
      NEXUS
    </span>
    <span className="text-gray-400 mx-1">•</span>
    <span className="text-gray-600 dark:text-gray-300 font-bold">AI</span>
  </h1>
  <div className="flex items-end space-x-0.5 ml-1">
    <div className="w-0.5 h-2 bg-cyan-400 rounded-full animate-pulse opacity-70"></div>
    <div className="w-0.5 h-3 bg-blue-400 rounded-full animate-pulse delay-200 opacity-80"></div>
    <div className="w-0.5 h-2 bg-purple-400 rounded-full animate-pulse delay-400 opacity-70"></div>
     </div>
     </div>

      {!user? 
      <Link href={'/sign-in'}>
      <button className="w-24 transform rounded-lg bg-black px-6 py-2 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-800 md:w-32 dark:bg-white dark:text-black dark:hover:bg-gray-200">
        Login
      </button></Link>:
      <div className="flex gap-5 items-center">
        <UserButton/>
        <Button>Dashboard</Button>
      </div>
}
    </nav>
  );
};


