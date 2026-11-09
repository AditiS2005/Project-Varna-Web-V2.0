import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

const line1 = "Your skin photos never leave your phone.";
const line2 = "Scanning, history and comparisons all happen on your device.";

function Word({ word, index, total, scrollYProgress, isReducedMotion }) {
  const start = index / total;
  const end = Math.min(start + 1 / total, 1);

  // Scroll driven word transition from 28% opacity to 100%
  const opacity = useTransform(scrollYProgress, [start, end], [0.28, 1]);
  const color = useTransform(
    scrollYProgress,
    [start, end],
    ["#9B9B9B", "#FFFFFF"]
  );

  if (isReducedMotion) {
    return (
      <span className="text-[#FFFFFF] inline-block mr-[0.28em] last:mr-0">
        {word}
      </span>
    );
  }

  return (
    <motion.span
      style={{ opacity, color }}
      transition={{ ease: [0.22, 1, 0.36, 1] }}
      className="inline-block mr-[0.28em] last:mr-0 transition-colors duration-300"
    >
      {word}
    </motion.span>
  );
}

export default function TaglineReveal() {
  const containerRef = useRef(null);
  const isReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "center 0.45"],
  });

  const words1 = line1.split(" ");
  const words2 = line2.split(" ");
  const allWords = [...words1, ...words2];
  const total = allWords.length;

  return (
    <section
      ref={containerRef}
      aria-label="Core privacy benefit"
      className="w-full max-w-5xl mx-auto py-16 sm:py-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center"
    >
      <div className="max-w-[680px] mx-auto flex flex-col items-center">
        <span className="caption-4 px-3 py-1 rounded-full bg-[#181818] border border-[#272727] text-[#9B9B9B] uppercase tracking-wider mb-4">
          Privacy guarantee
        </span>

        {/* Mandatory Tagline Reveal Statement */}
        <h2 className="heading-3 sm:heading-2 tracking-tight leading-tight select-none">
          <span className="block mb-2">
            {words1.map((word, i) => (
              <Word
                key={`line1-${i}`}
                word={word}
                index={i}
                total={total}
                scrollYProgress={scrollYProgress}
                isReducedMotion={isReducedMotion}
              />
            ))}
          </span>
          <span className="block">
            {words2.map((word, i) => (
              <Word
                key={`line2-${i}`}
                word={word}
                index={words1.length + i}
                total={total}
                scrollYProgress={scrollYProgress}
                isReducedMotion={isReducedMotion}
              />
            ))}
          </span>
        </h2>

        {/* Problem folded into one short line per instruction */}
        <p className="body-4 text-[#9B9B9B] max-w-[540px] mt-6">
          Getting a skin spot evaluated can take weeks, while personal photos should remain private on your phone.
        </p>
      </div>
    </section>
  );
}
