'use client';

import React, { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  AnimatePresence
} from "framer-motion";

// --- Assets & Icons (Phosphor Style & Logos) ---
const Icons = {
  Logo: () => (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16 2C8.26801 2 2 8.26801 2 16C2 23.732 8.26801 30 16 30C23.732 30 30 23.732 30 16C30 8.26801 23.732 2 16 2Z"
        fill="url(#paint0_linear)"
      />
      <path
        d="M10 16C10 16 12 12 16 12C20 12 22 16 22 16"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M10 20C10 20 12 22 16 22C20 22 22 20 22 20"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
      <defs>
        <linearGradient
          id="paint0_linear"
          x1="2"
          y1="2"
          x2="30"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#EC4899" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  ),
  ChevronRight: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 18l6-6-6-6" />
    </svg>
  ),
  ChevronDown: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  ),
  Palette: () => (
    <svg width="24" height="24" viewBox="0 0 256 256" fill="currentColor">
      <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM176,88a12,12,0,1,1-12-12A12,12,0,0,1,176,88Zm-56-8a12,12,0,1,1-12-12A12,12,0,0,1,120,80Zm-40,40a12,12,0,1,1-12-12A12,12,0,0,1,80,120Zm12,56a12,12,0,1,1-12-12A12,12,0,0,1,92,176Z"></path>
    </svg>
  ),
  Code: () => (
    <svg width="24" height="24" viewBox="0 0 256 256" fill="currentColor">
      <path d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.3l-48-40a8,8,0,0,1,0-12.3l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.3l48-40a8,8,0,0,0,0-12.3ZM165.17,50.45a8,8,0,0,0-10.62,4.38l-64,144a8,8,0,1,0,14.62,6.5l64-144A8,8,0,0,0,165.17,50.45Z"></path>
    </svg>
  ),
  Rocket: () => (
    <svg width="24" height="24" viewBox="0 0 256 256" fill="currentColor">
      <path
        d="M215.79,118.17a8,8,0,0,0-5-5.66L160,96V40a16,16,0,0,0-16-16H96A16,16,0,0,0,80,40V96L29.17,112.51a8,8,0,0,0-5.36,10.06,8.19,8.19,0,0,0,10.15,5.19L80,114.62V216a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V141.38l45.92,13.12a8.19,8.19,0,0,0,2.12.28,8,8,0,0,0,7.68-5.75A8.14,8.14,0,0,0,215.79,118.17ZM96,114.62V40h48v74.62l53.42,15.27L144,141.38V216H96V141.38L42.58,129.89Z"
        opacity="0.2"
      ></path>
      <path d="M238.13,105.81l-29.41,36.76L196.48,179a32,32,0,0,1-49,26.79L128,193.9l-19.5,11.87A32,32,0,0,1,59.52,179l-12.24-36.41L17.87,105.81a32,32,0,0,1-6.62-28.66A32.65,32.65,0,0,1,28.49,53.42L70.25,29.77A32,32,0,0,1,85.6,25.86h84.8a32,32,0,0,1,15.35,3.91l41.76,23.65a32.65,32.65,0,0,1,17.24,23.73A32,32,0,0,1,238.13,105.81ZM94,40v80h68V40H94Z"></path>
    </svg>
  ),
  TrendUp: () => (
    <svg width="24" height="24" viewBox="0 0 256 256" fill="currentColor">
      <path d="M232,80a8,8,0,0,0-8-8H184a8,8,0,0,0,0,16h24.69L136,160.69,85.66,110.34a8,8,0,0,0-11.32,0l-48,48a8,8,0,0,0,11.32,11.32L80,127.31l50.34,50.35a8,8,0,0,0,11.32,0l80-80V120a8,8,0,0,0,16,0Z"></path>
    </svg>
  ),
  Lightning: () => (
    <svg width="24" height="24" viewBox="0 0 256 256" fill="currentColor">
      <path d="M215.79,118.17a8,8,0,0,0-5-5.66L160,96V40a16,16,0,0,0-16-16H96A16,16,0,0,0,80,40V96L29.17,112.51a8,8,0,0,0-5.36,10.06,8.19,8.19,0,0,0,10.15,5.19L80,114.62V216a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V141.38l45.92,13.12a8.19,8.19,0,0,0,2.12.28,8,8,0,0,0,7.68-5.75A8.14,8.14,0,0,0,215.79,118.17ZM96,114.62V40h48v74.62l53.42,15.27L144,141.38V216H96V141.38L42.58,129.89Z"></path>
    </svg>
  ),
  Globe: () => (
    <svg width="24" height="24" viewBox="0 0 256 256" fill="currentColor">
      <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm0-160a72,72,0,1,0,72,72A72.08,72.08,0,0,0,128,56Zm0,128a56,56,0,1,1,56-56A56.06,56.06,0,0,1,128,184ZM128,72a40,40,0,1,0,40,40A40,40,0,0,0,128,72Z"></path>
    </svg>
  ),
  Search: () => (
    <svg width="24" height="24" viewBox="0 0 256 256" fill="currentColor">
      <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
    </svg>
  ),
  ArrowRight: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  ),
  ExternalLink: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  ),
  Twitter: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
    </svg>
  ),
  Github: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  Linkedin: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  )
};

// --- Mock Brand Logos (SVGs) ---
const BrandLogos = {
  Vercel: () => (
    <svg viewBox="0 0 1155 1000" fill="currentColor" height="24">
      <path d="M577.344 0L1154.69 1000H0L577.344 0Z" />
    </svg>
  ),
  Linear: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" height="24">
      <path d="M11.95 24C5.35 24 0 18.65 0 12.05C0 5.45 5.35 0.100006 11.95 0.100006C18.55 0.100006 23.9 5.45 23.9 12.05C23.9 18.65 18.55 24 11.95 24ZM12.55 21.8C17.7 21.45 21.8 17.05 21.75 11.85C21.75 6.45 17.3 2.05 11.9 2.1C6.75 2.15 2.65 6.2 2.3 11.35C1.9 16.9 6.2 21.6 11.75 21.8H12.55Z" />
    </svg>
  ),
  Stripe: () => (
    <svg viewBox="0 0 38 32" fill="currentColor" height="24">
      <path d="M37.7 13.9c-0.1-0.9-0.9-1.5-1.9-1.5h-9.8L37.7 13.9zM14 12.4H1.9C0.8 12.4 0 13 0 14c0 1.1 0.9 1.9 2 1.9H14l12-15.9H14zM36.1 16.3c-1.1 0-1.9-0.8-1.9-1.9 0-0.4 0.1-0.7 0.3-1l-9.5 12.5h11c1.1 0 2-0.9 2-2V16.3zM2 19.8c1.1 0 1.9 0.9 1.9 2 0 0.3-0.1 0.6-0.2 0.9l9.5-12.6h-11c-1.1 0-2 0.9-2 2L2 19.8z" />
    </svg>
  ),
  Loom: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" height="26">
      <path d="M12 0C5.372 0 0 5.373 0 12s5.372 12 12 12 12-5.373 12-12S18.628 0 12 0zm0 21.6c-5.3 0-9.6-4.3-9.6-9.6S6.7 2.4 12 2.4s9.6 4.3 9.6 9.6-4.3 9.6-9.6 9.6z" />
    </svg>
  ),
  Notion: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" height="24">
      <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l9.906-.746c1.353-.093 1.633.234 1.12 1.353l-6.16 13.438c-.28.606-.606.84-1.353.746l-5.6-.466c-.793-.047-.793-.653-.466-1.353l.233-.513c.233-.513.513-.933.28-1.4l-2.613-5.74c-.466-1.073.094-1.633.84-1.54l1.633.187c.653.046.746-.234.56-.607L4.039 6.634c-.187-.466-.094-.793.42-2.426z" />
    </svg>
  )
};

// --- Components ---

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center pt-6 px-4"
    >
      <div className="flex items-center justify-between w-full max-w-6xl px-6 py-3 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl shadow-purple-900/10">
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="transform transition-transform duration-500 group-hover:rotate-12">
            <Icons.Logo />
          </div>
          <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70 tracking-tight">
            ProductJoy
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Services", "Plans", "Process", "Work", "FAQ"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-white/60 hover:text-white transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left 0 w-0 h-[1px] bg-gradient-to-r from-pink-500 to-violet-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <button className="relative group overflow-hidden rounded-full bg-white text-black px-6 py-2.5 text-sm font-semibold transition-all hover:scale-105 active:scale-95">
          <span className="relative z-10 flex items-center gap-2">
            Get Started
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
        </button>
      </div>
    </motion.nav>
  );
};

const SpotlightButton = ({
  children,
  primary = false
}: {
  children: React.ReactNode;
  primary?: boolean;
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY
  }: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={`group relative max-w-md rounded-xl border ${
        primary ? "border-transparent" : "border-white/10"
      } bg-black p-0.5 overflow-hidden`}
      onMouseMove={handleMouseMove}
    >
      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(236, 72, 153, 0.15),
              transparent 80%
            )
          `
        }}
      />

      {/* Button Content */}
      <button
        className={`relative flex h-12 items-center gap-2 rounded-xl px-8 text-sm font-semibold transition-all duration-300
        ${
          primary
            ? "bg-gradient-to-r from-pink-600 via-purple-600 to-violet-600 text-white shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover:brightness-110"
            : "bg-zinc-950 text-white/90 hover:bg-zinc-900"
        }`}
      >
        {children}
      </button>
    </div>
  );
};

const GridBackground = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Main Gradient Orb */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-600/20 opacity-30 blur-[120px] rounded-full mix-blend-screen animate-pulse-slow" />

      {/* Secondary Orbs */}
      <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-pink-600/10 opacity-20 blur-[100px] rounded-full mix-blend-screen" />
      <div className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] bg-blue-600/10 opacity-20 blur-[100px] rounded-full mix-blend-screen" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Noise Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />
    </div>
  );
};

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 px-4 overflow-hidden">
      <GridBackground />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto space-y-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-pink-500/20 bg-pink-500/10 text-pink-300 text-xs font-medium backdrop-blur-md mb-4"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
          </span>
          Accepting new projects for Q4
        </motion.div>

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white leading-[1.1]">
            Ship real products, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-pink-400 via-purple-400 to-indigo-400 animate-gradient-x">
              insanely fast
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl text-lg md:text-xl text-zinc-400 leading-relaxed"
        >
          ProductJoy is your startup&apos;s all-in-one design, development, and
          marketing partner – crafting brands and driving growth at startup
          speed.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 pt-4"
        >
          <SpotlightButton primary>
            Book a Strategy Call <Icons.ChevronRight />
          </SpotlightButton>
          <SpotlightButton>Explore Our Work</SpotlightButton>
        </motion.div>

        {/* Social Proof / Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="pt-16 grid grid-cols-2 gap-12 md:gap-24 text-center"
        >
          <div className="space-y-1">
            <h3 className="text-4xl font-bold text-white">10+</h3>
            <p className="text-sm text-zinc-500 uppercase tracking-wider font-medium">
              Projects Shipped
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="text-4xl font-bold text-white">5+</h3>
            <p className="text-sm text-zinc-500 uppercase tracking-wider font-medium">
              Happy Clients
            </p>
          </div>
        </motion.div>
      </div>

      {/* Decorative Blur Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-20 pointer-events-none" />
    </section>
  );
};

const LogoMarquee = () => {
  const logos = Array(10)
    .fill([
      { Component: BrandLogos.Vercel, name: "Vercel" },
      { Component: BrandLogos.Stripe, name: "Stripe" },
      { Component: BrandLogos.Linear, name: "Linear" },
      { Component: BrandLogos.Loom, name: "Loom" },
      { Component: BrandLogos.Notion, name: "Notion" }
    ])
    .flat();

  return (
    <div className="relative w-full py-16 bg-black border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        <div className="flex gap-24 whitespace-nowrap">
          <motion.div
            className="flex gap-24 items-center"
            animate={{ x: [0, -1035] }}
            transition={{
              repeat: Infinity,
              duration: 40,
              ease: "linear"
            }}
          >
            {logos.map((logo, i) => (
              <div
                key={`${logo.name}-${i}`}
                className="text-zinc-600 hover:text-zinc-300 transition-colors duration-300"
              >
                <logo.Component />
              </div>
            ))}
          </motion.div>
        </div>
        {/* Gradients for Alpha Mask Effect */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-black to-transparent z-10" />
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-black to-transparent z-10" />
      </div>
    </div>
  );
};

type BentoCardProps = {
  title: string;
  desc: string;
  icon: React.ComponentType;
  className?: string;
  color?: "purple" | "pink" | "blue";
};

const BentoCard = ({
  title,
  desc,
  icon: Icon,
  className,
  color = "purple"
}: BentoCardProps) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY
  }: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const gradientColor =
    color === "pink"
      ? "236, 72, 153"
      : color === "blue"
      ? "59, 130, 246"
      : "139, 92, 246";

  return (
    <motion.div
      className={`relative group rounded-3xl border border-white/10 bg-zinc-900/50 p-8 overflow-hidden backdrop-blur-sm ${className}`}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -5 }}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(${gradientColor}, 0.1),
              transparent 80%
            )
          `
        }}
      />
      <div className="relative z-10 h-full flex flex-col">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br from-white/10 to-white/5 border border-white/10 text-white">
          <Icon />
        </div>
        <h3 className="text-2xl font-semibold text-white mb-3">{title}</h3>
        <p className="text-zinc-400 leading-relaxed text-sm flex-grow">
          {desc}
        </p>

        <div className="mt-8 flex items-center gap-2 text-sm font-medium text-white/50 group-hover:text-white transition-colors">
          Learn more <Icons.ChevronRight />
        </div>
      </div>

      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay pointer-events-none" />
    </motion.div>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-32 px-4 bg-black relative">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-pink-500 font-semibold tracking-wider uppercase text-sm"
          >
            Our Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl md:text-5xl font-bold text-white max-w-2xl leading-tight"
          >
            Everything you need to{" "}
            <span className="text-zinc-500">launch and scale</span> your
            product.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {/* Large Item */}
          <BentoCard
            className="md:col-span-2 md:row-span-2"
            title="Product Design & Strategy"
            desc="We craft world-class interfaces that are intuitive, accessible, and delightful. From wireframes to high-fidelity prototypes, we ensure your product looks and feels amazing."
            icon={Icons.Palette}
            color="pink"
          />

          {/* Standard Items */}
          <BentoCard
            title="Full-Stack Development"
            desc="Scalable, secure, and lightning-fast code. We build with the modern stack (Next.js, React, Node) to ensure your product performs at scale."
            icon={Icons.Code}
            color="blue"
          />

          <BentoCard
            title="Growth Marketing"
            desc="Data-driven strategies to acquire and retain users. SEO, content, and paid acquisition to fuel your startup's growth engine."
            icon={Icons.TrendUp}
            color="purple"
          />

          {/* Wide Bottom Item */}
          <BentoCard
            className="md:col-span-3"
            title="Rapid Prototyping (MVP)"
            desc="Go from zero to one in weeks, not months. We validate your core hypothesis with a functional MVP that you can put in front of real users."
            icon={Icons.Rocket}
            color="pink"
          />
        </div>
      </div>
    </section>
  );
};

type ProcessStepProps = {
  icon: React.ComponentType;
  title: string;
  desc: string;
  stepNum: number;
};

const ProcessStep = ({ icon: Icon, title, desc, stepNum }: ProcessStepProps) => {
  return (
    <div className="relative pl-16 py-12 group">
      {/* Icon Bubble */}
      <div className="absolute left-0 top-12 -translate-x-1/2 w-12 h-12 rounded-full border border-white/10 bg-black flex items-center justify-center z-10 group-hover:border-pink-500/50 group-hover:scale-110 transition-all duration-300">
        <Icon />
      </div>

      {/* Step Content */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: stepNum * 0.1 }}
      >
        <span className="text-xs font-mono text-pink-500 mb-2 block tracking-widest">
          STEP 0{stepNum}
        </span>
        <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
        <p className="text-zinc-400 leading-relaxed max-w-md">{desc}</p>
      </motion.div>
    </div>
  );
};

const ProcessSection = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1.5]);

  return (
    <section id="process" className="py-32 px-4 bg-black relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Sticky Left Content */}
        <div className="lg:sticky lg:top-32 h-fit">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-pink-500 font-semibold tracking-wider uppercase text-sm"
          >
            How it Works
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl md:text-5xl font-bold text-white max-w-sm leading-tight mb-8"
          >
            From chaos to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500">
              clarity.
            </span>
          </motion.h2>
          <p className="text-zinc-400 text-lg max-w-md leading-relaxed">
            We don&apos;t just build; we partner. Our proven &quot;JoyStream&quot;
            methodology ensures we hit every milestone with precision and
            transparency.
          </p>

          <div className="mt-8">
            <SpotlightButton>Start Your Project</SpotlightButton>
          </div>
        </div>

        {/* Right Content - Timeline */}
        <div ref={ref} className="relative border-l border-white/10 ml-6 lg:ml-0">
          {/* Animated Beam */}
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-pink-500 via-purple-500 to-indigo-500 -translate-x-[1px]"
          />

          <ProcessStep
            stepNum={1}
            icon={Icons.Search}
            title="Discovery & Strategy"
            desc="We dive deep into your business goals, user needs, and market landscape to build a solid foundation."
          />
          <ProcessStep
            stepNum={2}
            icon={Icons.Palette}
            title="UX/UI Design"
            desc="We craft pixel-perfect, accessible, and intuitive interfaces that reflect your brand's unique personality."
          />
          <ProcessStep
            stepNum={3}
            icon={Icons.Code}
            title="Development"
            desc="Our engineers build with clean, scalable code using the latest tech stack (Next.js, React, Node)."
          />
          <ProcessStep
            stepNum={4}
            icon={Icons.Rocket}
            title="Launch & Growth"
            desc="We ensure a smooth deployment and help you iterate based on real user feedback and analytics."
          />
        </div>
      </div>
    </section>
  );
};

// --- IMPACT SECTION ---

type Project = {
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
  timeline: string;
  status: string;
  type: "marketing" | "fintech" | "web3";
  theme: "red" | "green" | "blue";
};

const ImpactCard = ({ project }: { project: Project }) => {
  const { title, subtitle, desc, tags, timeline, status, type, theme } = project;

  const headerGradient =
    theme === "red"
      ? "from-red-900/40 via-orange-900/20 to-black"
      : theme === "green"
      ? "from-emerald-900/40 via-teal-900/20 to-black"
      : "from-blue-900/40 via-indigo-900/20 to-black";

  const tagBg =
    theme === "red"
      ? "bg-red-500/10 text-red-300 border-red-500/20"
      : theme === "green"
      ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
      : "bg-blue-500/10 text-blue-300 border-blue-500/20";

  return (
    <motion.div
      className="group relative rounded-3xl border border-white/10 bg-zinc-950/50 overflow-hidden hover:border-white/20 transition-all duration-500 flex flex-col h-full"
      whileHover={{ y: -5 }}
    >
      {/* 1. Preview Area (Simulating the screenshot) */}
      <div
        className={`relative h-48 w-full bg-gradient-to-br ${headerGradient} flex items-center justify-center overflow-hidden`}
      >
        {/* Abstract Shapes for visuals */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r ${
            theme === "red"
              ? "from-orange-500"
              : theme === "green"
              ? "from-emerald-500"
              : "from-blue-500"
          } to-white opacity-20 blur-[60px] rounded-full group-hover:scale-125 transition-transform duration-700`}
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay" />

        {/* Mock UI Text Overlay */}
        <div className="relative z-10 text-center px-6">
          <h4 className="text-xl md:text-2xl font-bold text-white tracking-tight drop-shadow-xl">
            {subtitle}
          </h4>
          {type === "marketing" && (
            <button className="mt-4 px-4 py-1.5 text-xs bg-red-600/80 text-white rounded-md backdrop-blur-md shadow-lg border border-white/10">
              Get Started
            </button>
          )}
          {type === "fintech" && (
            <div className="mt-4 flex gap-2 justify-center">
              <span className="h-2 w-16 bg-emerald-500/50 rounded-full" />{" "}
              <span className="h-2 w-8 bg-white/20 rounded-full" />
            </div>
          )}
          {type === "web3" && (
            <div className="mt-4 text-xs font-mono text-blue-200">
              10K+ Holders • $50M+ Volume
            </div>
          )}
        </div>

        {/* Corner External Link Icon */}
        <div className="absolute top-4 right-4 p-2 bg-black/40 backdrop-blur-md rounded-lg border border-white/10 text-white/70 opacity-0 group-hover:opacity-100 transition-opacity">
          <Icons.ExternalLink />
        </div>
      </div>

      {/* 2. Content Body */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className={`text-[10px] uppercase font-semibold tracking-wider px-3 py-1 rounded-full border ${tagBg} backdrop-blur-sm`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title & Desc */}
        <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
        <p className="text-zinc-400 text-sm leading-relaxed mb-8 flex-grow">
          {desc}
        </p>

        {/* Footer Info */}
        <div className="pt-6 border-t border-white/5 flex items-end justify-between">
          <div>
            <p className="text-xs text-zinc-500 mb-1">Timeline</p>
            <p className="text-sm font-medium text-zinc-300">{timeline}</p>
          </div>

          <div className="text-right">
            <div className="flex items-center gap-2 justify-end mb-1">
              <span className="relative flex h-2 w-2">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    theme === "red"
                      ? "bg-red-500"
                      : theme === "green"
                      ? "bg-emerald-500"
                      : "bg-green-500"
                  }`}
                ></span>
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${
                    theme === "red"
                      ? "bg-red-500"
                      : theme === "green"
                      ? "bg-emerald-500"
                      : "bg-green-500"
                  }`}
                ></span>
              </span>
              <span
                className={`text-xs font-medium ${
                  theme === "red"
                    ? "text-red-400"
                    : theme === "green"
                    ? "text-emerald-400"
                    : "text-green-400"
                }`}
              >
                {status}
              </span>
            </div>
            <div className="flex items-center gap-1 text-sm font-medium text-white group-hover:translate-x-1 transition-transform cursor-pointer">
              View Live Project <Icons.ArrowRight />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ImpactSection = () => {
  const projects: Project[] = [
    {
      title: "Adverzeo",
      subtitle: "The Agency Behind Millions of Views.",
      desc: "The Art Of Loading Excellence • premium marketing platform design.",
      tags: ["Brand Identity", "Web Design", "UI/UX"],
      timeline: "2 Weeks",
      status: "Live site",
      type: "marketing",
      theme: "red"
    },
    {
      title: "Payflow",
      subtitle: "Seamless Global Finance No Boundaries",
      desc: "Seamless global finance with zero hidden fees and instant settlements.",
      tags: ["Fintech", "Web App", "Design System"],
      timeline: "1 Month",
      status: "Live app",
      type: "fintech",
      theme: "green"
    },
    {
      title: "InOrbyt",
      subtitle: "Launch your own creator token and grow with your community.",
      desc: "Reward your community. No crypto. No complexity. Just connection.",
      tags: ["Web3", "Platform Design", "Brand Identity"],
      timeline: "3 Weeks",
      status: "Live platform",
      type: "web3",
      theme: "blue"
    }
  ];

  return (
    <section id="work" className="py-32 px-4 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-white tracking-tight"
          >
            From concept to launch —{" "}
            <span className="text-zinc-500">see our impact</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="h-full"
            >
              <ImpactCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- FAQ SECTION ---

type FAQItemProps = {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
};

const FAQItem = ({ question, answer, isOpen, onClick }: FAQItemProps) => {
  return (
    <motion.div initial={false} className="border-b border-white/10 overflow-hidden">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
      >
        <span
          className={`text-lg font-medium transition-colors duration-300 ${
            isOpen ? "text-pink-400" : "text-white group-hover:text-pink-300"
          }`}
        >
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-zinc-500 group-hover:text-white transition-colors"
        >
          <Icons.ChevronDown />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
          >
            <div className="pb-6 text-zinc-400 leading-relaxed max-w-2xl">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const faqs: { question: string; answer: string }[] = [
    {
      question: "What services does ProductJoy offer?",
      answer:
        "We offer end-to-end product services including UI/UX Design, Full-Stack Development (React, Next.js, Node), Branding, and Growth Marketing strategies tailored for startups."
    },
    {
      question: "What if I need revisions?",
      answer:
        "We believe in iterative perfection. Our standard packages include unlimited design revisions during the draft phase to ensure the final output aligns perfectly with your vision."
    },
    {
      question: "Do you provide ongoing support?",
      answer:
        "Yes! We offer post-launch support packages that include bug fixes, performance monitoring, and minor feature updates to keep your product running smoothly."
    },
    {
      question: "What technologies do you use?",
      answer:
        "We specialize in the modern JavaScript stack: React, Next.js for frontend, Node.js/Express for backend, and PostgreSQL/MongoDB for databases. We also use Figma for all design work."
    },
    {
      question: "Can you work with my existing team?",
      answer:
        "Absolutely. We are happy to integrate with your existing engineering or design team, filling in gaps or taking ownership of specific modules as needed."
    },
    {
      question: "What's included in the price?",
      answer:
        "Our pricing is transparent. It covers all project management, design assets, code ownership, deployment setup, and a warranty period for critical bugs."
    },
    {
      question: "How do we get started?",
      answer:
        "Simply book a strategy call using the button above. We'll discuss your goals, timeline, and budget, then send over a tailored proposal within 24 hours."
    },
    {
      question: "Do you sign NDAs?",
      answer:
        "Yes, we respect your intellectual property. We are happy to sign a Non-Disclosure Agreement before discussing any sensitive details of your project."
    }
  ];

  return (
    <section id="faq" className="py-32 px-4 bg-black">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently asked questions
          </h2>
          <p className="text-zinc-400">
            Everything you need to know about working with us
          </p>
        </motion.div>

        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              isOpen={index === openIndex}
              onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// --- FOOTER SECTION ---

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Icons.Logo />
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500">
                ProductJoy
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Crafting digital experiences that merge utility with immersion.
              Your partner in shipping products at startup speed.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <Icons.Twitter />
              </a>
              <a
                href="#"
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <Icons.Github />
              </a>
              <a
                href="#"
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <Icons.Linkedin />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors">
                  Web Design
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors">
                  Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors">
                  Growth Marketing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors">
                  Branding
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-pink-400 transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-sm">
            © 2024 ProductJoy Inc. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-zinc-500">
            <span>Made with 💜 in San Francisco</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function HomePage() {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-pink-500/30 font-sans antialiased">
      <Navbar />
      <HeroSection />
      <LogoMarquee />
      <ServicesSection />
      <ProcessSection />
      <ImpactSection />
      <FAQSection />
      <Footer />
    </div>
  );
}


