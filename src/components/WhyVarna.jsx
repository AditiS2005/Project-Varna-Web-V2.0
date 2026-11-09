import { ClockCountdown, ShieldCheck } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";

export default function WhyVarna() {
  const isReducedMotion = useReducedMotion();

  const motionProps = isReducedMotion
    ? {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: { once: true },
        transition: { duration: 0.4 },
      }
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="why-varna"
      aria-labelledby="why-varna-heading"
      className="w-full max-w-5xl mx-auto py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Section Header: exactly one headline and one supporting sentence */}
      <div className="text-center max-w-[680px] mx-auto mb-10">
        <h2 id="why-varna-heading" className="heading-3 sm:heading-2 mb-3 text-[#FFFFFF]">
          Why on device screening matters
        </h2>
        <p className="body-2 text-[#9B9B9B]">
          Bridging the gap between noticing a spot and consulting a dermatologist.
        </p>
      </div>

      {/* 2 Column Problem to Solution Contrast Block */}
      <motion.div {...motionProps} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* The Challenge Card */}
        <div className="relative overflow-hidden rounded-2xl bg-[#181818] border border-[#272727] p-6 sm:p-8 flex flex-col justify-between before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-[#FFFFFF]/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:pointer-events-none hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
          <div>
            <div className="w-10 h-10 rounded-xl bg-[#1F1F1F] border border-[#272727] flex items-center justify-center text-[#9B9B9B] mb-5">
              <ClockCountdown size={20} weight="bold" />
            </div>
            <span className="caption-4 uppercase tracking-wider text-[#9B9B9B] block mb-2 font-mono">
              The barrier
            </span>
            <h3 className="title-2 text-[#FFFFFF] font-semibold mb-3">
              Weeks of waiting and cloud privacy doubts
            </h3>
            <p className="body-5 text-[#9B9B9B] leading-relaxed">
              Getting an in person skin evaluation often takes months, while many people hesitate to upload photos of their personal skin spots to remote cloud servers.
            </p>
          </div>
        </div>

        {/* The Solution Card */}
        <div className="relative overflow-hidden rounded-2xl bg-[#181818] border border-[#313131] p-6 sm:p-8 flex flex-col justify-between shadow-lg shadow-black/40 before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-[#FFFFFF]/25 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:pointer-events-none hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
          <div>
            <div className="w-10 h-10 rounded-xl bg-[#1F1F1F] border border-[#313131] flex items-center justify-center text-[#FFFFFF] mb-5">
              <ShieldCheck size={20} weight="bold" />
            </div>
            <span className="caption-4 uppercase tracking-wider text-[#FFFFFF] block mb-2 font-mono">
              The Varna approach
            </span>
            <h3 className="title-2 text-[#FFFFFF] font-semibold mb-3">
              Private screening on the phone you carry
            </h3>
            <p className="body-5 text-[#9B9B9B] leading-relaxed">
              Varna runs a calibrated neural network evaluation entirely on your device in seconds, keeping all photos private and directing you to a specialist when caution is needed.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

