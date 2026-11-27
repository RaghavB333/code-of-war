"use client";

import React, { useRef, useLayoutEffect, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import EarthScene from "./EarthScene";

const features = [
  {
    number: "01",
    title: "Connect with Friends",
    description:
      "Connect with your friends from anywhere in the world and get ready for a coding battle.",
  },
  {
    number: "02",
    title: "Create Your Party",
    description:
      "Create a private multiplayer party and choose your battle settings, difficulty and duration.",
  },
  {
    number: "03",
    title: "Invite & Compete",
    description:
      "Invite your friends, join the same arena and solve coding challenges together in real time.",
  },
  {
    number: "04",
    title: "Prove Your Skills",
    description:
      "Compete for points, track the leaderboard and see who wins the battle.",
  },
];

const CheckIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 20 20"
    className="mt-0.5 h-5 w-5 shrink-0 text-blue-400"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="10" cy="10" r="8.25" className="opacity-40" />
    <path d="M6.5 10.2l2.4 2.4 4.6-5" />
  </svg>
);

export default function MultiplayerEarthSection() {
  const sectionRef = useRef(null);
  const earthWrapperRef = useRef(null);
  const leftContentRef = useRef(null);
  const connectionHintRef = useRef(null);
  const progressBarRef = useRef(null);
  const earthControllerRef = useRef(null);

  // Sirf EarthScene ko mount/unmount karne ke liye. Layout isse nahi badalta.
  const [showEarth, setShowEarth] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setShowEarth(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // ONLY LAPTOP / DESKTOP (>= 1024px): original animation, bilkul same
      mm.add("(min-width: 1024px)", () => {
        const getTargetX = () => Math.min(window.innerWidth * 0.23, 360);

        gsap.set(earthWrapperRef.current, {
          y: "65vh",
          x: 0,
          scale: 0.65,
        });

        gsap.set(leftContentRef.current, {
          opacity: 0,
          x: -70,
          y: 0,
        });

        gsap.set(connectionHintRef.current, {
          opacity: 0,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=3800",
            pin: true,
            scrub: 1.2,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.width = `${self.progress * 100}%`;
              }
              if (earthControllerRef.current?.setConnectionProgress) {
                earthControllerRef.current.setConnectionProgress(self.progress);
              }
            },
          },
        });

        tl.to(
          earthWrapperRef.current,
          {
            y: 0,
            scale: 1.22,
            ease: "power1.out",
            duration: 3.5,
          },
          0
        )
          .to({}, { duration: 0.8 })
          .to(
            earthWrapperRef.current,
            {
              x: getTargetX,
              scale: 0.76,
              ease: "power2.inOut",
              duration: 4.2,
            },
            4.3
          )
          .to(
            leftContentRef.current,
            {
              opacity: 1,
              x: 0,
              y: -250,
              ease: "power2.out",
              duration: 3.0,
            },
            5.2
          )
          .to(
            connectionHintRef.current,
            {
              opacity: 1,
              ease: "power2.out",
              duration: 2,
            },
            6.8
          );
      });

      // Phone/Tablet (< 1024px): koi GSAP nahi, koi pin nahi.
      // Text normal flow me apne-aap dikhega.
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      id="multiplayer"
      data="multiplayer"
      className="relative w-full overflow-hidden bg-[#0a0a0a] py-16 text-white sm:py-20 lg:h-screen lg:py-0"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(37,99,235,0.08),transparent_70%)]" />
        <div className="absolute left-1/2 top-1/2 hidden h-[750px] w-[750px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-500/[0.04] lg:block" />
        <div className="absolute left-1/2 top-1/2 hidden h-[950px] w-[950px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-500/[0.025] lg:block" />
      </div>

      {/* 3D EARTH: phone/tablet par hidden, aur render bhi nahi hoti */}
      <div
        ref={earthWrapperRef}
        className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center will-change-transform lg:flex"
      >
        <div className="pointer-events-auto relative flex h-[min(80vh,660px)] w-[min(92vw,700px)] items-center justify-center">
          {showEarth && <EarthScene ref={earthControllerRef} />}
        </div>
      </div>

      {/* TEXT CONTENT
          Phone/Tablet: normal flow, center me
          Laptop/Desktop: absolute, left side (pehle jaisa) */}
      <div
        ref={leftContentRef}
        className="pointer-events-auto relative z-20 mx-auto w-full max-w-[560px] px-4 sm:px-8
                   lg:absolute lg:left-[6vw] lg:top-1/2 lg:mx-0 lg:max-w-[540px] lg:-translate-y-1/2"
      >
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-blue-400 sm:text-xs">
          Code Together. Compete Anywhere.
        </p>

        <h2 className="mt-2 text-2xl font-black leading-tight tracking-tight text-white sm:mt-2.5 sm:text-3xl sm:leading-[1.08] lg:text-4xl">
          ONE WORLD.
          <br className="hidden sm:inline" />
          ONE <span className="text-blue-500">ARENA.</span>
          <br className="hidden sm:inline" />
          ENDLESS BATTLES.
        </h2>

        <p className="mt-4 max-w-md text-xs leading-relaxed text-gray-400 sm:mt-3 sm:text-sm md:text-base">
          Distance doesn't matter. Connect with your friends, create a private
          coding party and compete together from anywhere in the world.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-4">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="flex items-start gap-2.5 sm:gap-3.5"
            >
              <CheckIcon />
              <div>
                <h3 className="text-xs font-semibold text-white sm:text-sm md:text-base">
                  {feature.title}
                </h3>
                <p className="mt-0.5 text-[11px] leading-relaxed text-gray-400 sm:mt-1 sm:text-xs md:text-sm">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-widest text-blue-400/80 sm:mt-6 sm:text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
          <span>Your friends. Your party. Your arena.</span>
        </div>
      </div>

      {/* Connection label (sirf desktop) */}
      <div
        ref={connectionHintRef}
        className="pointer-events-none absolute bottom-8 right-12 z-20 hidden text-right lg:block"
      >
        <p className="mt-0.5 font-mono text-xs text-gray-500">
          Connected beyond boundaries.
        </p>
      </div>
    </div>
  );
}