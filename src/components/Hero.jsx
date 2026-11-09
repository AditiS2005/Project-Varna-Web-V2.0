import { useState, useEffect } from "react";
import { Play, GithubLogo, WifiSlash, ShieldCheck, LockSimple } from "@phosphor-icons/react";
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function Hero({ onOpenDemo }) {
  const isReducedMotion = useReducedMotion();
  const [isPointerDevice, setIsPointerDevice] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const handleChange = (e) => setIsPointerDevice(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Subtle pointer parallax / tilt physics for desktop devices
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateX = useTransform(springY, [-1, 1], [3, -3]);
  const rotateY = useTransform(springX, [-1, 1], [-3, 3]);

  function handleMouseMove(e) {
    if (!isPointerDevice || isReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x * 2);
    mouseY.set(y * 2);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="w-full max-w-5xl mx-auto relative pt-6 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center"
    >
      {/* Trust chips */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-wrap items-center justify-center gap-2 mb-6"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#181818] border border-[#272727] text-[#9B9B9B] caption-4">
          <WifiSlash size={14} weight="bold" className="text-[#FFFFFF]" />
          Works offline
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#181818] border border-[#272727] text-[#9B9B9B] caption-4">
          <ShieldCheck size={14} weight="bold" className="text-[#FFFFFF]" />
          8 lesion categories
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#181818] border border-[#272727] text-[#9B9B9B] caption-4">
          <LockSimple size={14} weight="bold" className="text-[#FFFFFF]" />
          Zero cloud uploads
        </span>
      </motion.div>

      {/* Main heading: max width 680px, left to right gradient per B5, meaningful line breaks */}
      <motion.h1
        id="hero-heading"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="heading-1 hero-gradient-text max-w-[680px] tracking-tight mb-6"
      >
        Skin screening that<br />stays on your phone
      </motion.h1>

      {/* Subheadline: max width 680px per B5 */}
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="body-2 text-[#9B9B9B] max-w-[680px] mb-8"
      >
        Varna checks a photo of a skin lesion on your device and shows a risk level with clear next steps. No internet needed for scanning. No photo is uploaded.
      </motion.p>

      {/* Action buttons */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-lg mb-6"
      >
        {/* Primary CTA (disabled per user instruction) */}
        <button
          type="button"
          disabled
          aria-disabled="true"
          title="Official APK will be published on GitHub Releases after testing"
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#272727] text-[#9B9B9B] border border-[#313131] button-md cursor-not-allowed opacity-80 select-none"
        >
          Download APK (coming soon)
        </button>

        {/* Secondary CTA: Watch demo */}
        <button
          type="button"
          onClick={onOpenDemo}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#181818] hover:bg-[#272727] text-[#FFFFFF] border border-[#272727] hover:border-[#3A3A3A] button-md active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000]"
        >
          <Play size={18} weight="fill" className="text-[#FFFFFF]" />
          <span>Watch demo</span>
        </button>

        {/* Working secondary link to GitHub */}
        <a
          href="https://github.com/VedantKulkarni05/Project-Varna"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#181818] hover:bg-[#272727] text-[#9B9B9B] hover:text-[#FFFFFF] border border-[#272727] hover:border-[#3A3A3A] button-md active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000]"
        >
          <GithubLogo size={18} weight="bold" />
          <span>View source on GitHub</span>
        </a>
      </motion.div>

      {/* Proof line */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="caption-2 text-[#9B9B9B] mb-12"
      >
        Free, offline, and open source
      </motion.p>

      {/* Hero Visual: Smartphone Chassis Mockup with subtle pointer parallax on pointer devices */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        whileHover={isReducedMotion || !isPointerDevice ? {} : { y: -4, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          perspective: 1000,
          rotateX: isPointerDevice && !isReducedMotion ? rotateX : 0,
          rotateY: isPointerDevice && !isReducedMotion ? rotateY : 0,
        }}
        className="w-full max-w-[310px] sm:max-w-[340px] mx-auto relative group will-change-transform"
      >
        {/* Device Outer Chassis */}
        <div className="relative rounded-[3rem] bg-[#181818] p-3 border border-[#272727] shadow-2xl shadow-black/80 transition-all duration-500 group-hover:border-[#383838]">
          {/* Hardware buttons simulation */}
          <div className="absolute -left-[3px] top-24 w-[3px] h-12 bg-[#272727] rounded-l-sm" />
          <div className="absolute -left-[3px] top-40 w-[3px] h-12 bg-[#272727] rounded-l-sm" />
          <div className="absolute -right-[3px] top-28 w-[3px] h-14 bg-[#272727] rounded-r-sm" />

          {/* Top Camera Notch Pill */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-4 bg-[#000000] rounded-full z-20 flex items-center justify-center border border-[#181818]">
            <span className="w-2 h-2 rounded-full bg-[#181818] border border-[#272727]" />
          </div>

          {/* Screen Container (strict nested radius: 48px outer - 12px gap = 36px) */}
          <div className="relative rounded-[2.25rem] overflow-hidden bg-[#000000] border border-[#272727] aspect-[1272/2772]">
            {/* Authentic App Screenshot */}
            <img
              src="/assets/appScreenshots/MainScreen.png"
              alt="Project Varna on device dashboard screenshot"
              className="w-full h-full object-cover object-top select-none transition-transform duration-500 group-hover:scale-[1.02]"
            />

            {/* Subtle Scanning Hairline (single entrance sweep on view per B7) */}
            {!isReducedMotion && (
              <motion.div
                initial={{ y: "15%", opacity: 0 }}
                whileInView={{
                  y: ["15%", "85%"],
                  opacity: [0, 0.6, 0],
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 2.2,
                  delay: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FFFFFF]/50 to-transparent pointer-events-none z-10"
              />
            )}

            {/* Bottom Home Indicator Bar */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-1 bg-[#272727] rounded-full z-20 pointer-events-none" />

            {/* Interactive Play Overlay Button */}
            <button
              type="button"
              onClick={onOpenDemo}
              aria-label="Watch recording demo in video player"
              className="absolute inset-0 bg-[#000000]/25 group-hover:bg-[#000000]/40 flex flex-col items-center justify-center gap-3 transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFFFFF]/50"
            >
              {/* Play Trigger Circle */}
              <div className="relative flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-[#181818]/90 backdrop-blur-md border border-[#272727] group-hover:border-[#FFFFFF]/60 flex items-center justify-center text-[#FFFFFF] shadow-2xl transition-all duration-300 group-hover:scale-110 group-active:scale-95">
                  <Play size={24} weight="fill" className="ml-1 text-[#FFFFFF]" />
                </div>
              </div>

              {/* Interactive Label Pill */}
              <span className="caption-3 px-3.5 py-1.5 rounded-full bg-[#181818]/90 backdrop-blur-md text-[#FFFFFF] border border-[#272727] group-hover:border-[#383838] shadow-lg transition-all duration-300">
                Watch recording demo
              </span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
