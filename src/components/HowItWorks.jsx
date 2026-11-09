import {
  ChatCircleText,
  Camera,
  ChartDonut,
  MapPinArea,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Describe your symptoms",
    description:
      "Answer three short questions about the spot location, duration, and any recent physical changes.",
    icon: ChatCircleText,
  },
  {
    step: "02",
    title: "Scan the lesion",
    description:
      "Use the guided camera with macro zoom, mark the body map, or pick an image from your gallery.",
    icon: Camera,
  },
  {
    step: "03",
    title: "See your risk level",
    description:
      "Receive an immediate risk breakdown with a calibrated score and suggested next steps.",
    icon: ChartDonut,
  },
  {
    step: "04",
    title: "Take action",
    description:
      "Save the scan to your device, compare it over time, or locate a dermatologist near you.",
    icon: MapPinArea,
  },
];

export default function HowItWorks() {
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
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="w-full max-w-5xl mx-auto py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <div className="text-center max-w-[680px] mx-auto mb-14">
        <h2
          id="how-it-works-heading"
          className="heading-3 sm:heading-2 mb-3 text-[#FFFFFF]"
        >
          How it works
        </h2>
        <p className="body-2 text-[#9B9B9B]">
          Four steps from describing a spot to finding a dermatologist.
        </p>
      </div>

      {/* Connected Timeline: horizontal on desktop, vertical on mobile */}
      <motion.div {...motionProps} className="w-full">
        {/* Desktop Horizontal Timeline (md and up) */}
        <div className="hidden md:block relative">
          {/* Continuous horizontal track line with draw reveal */}
          <motion.div
            initial={isReducedMotion ? { opacity: 1 } : { scaleX: 0, opacity: 0 }}
            whileInView={isReducedMotion ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left" }}
            className="absolute top-5 left-[12%] right-[12%] h-[1px] bg-[#313131] z-0"
            aria-hidden="true"
          />

          <div className="grid grid-cols-4 gap-6 relative z-10">
            {steps.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  whileInView={isReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Numbered Node that fills in as it enters viewport */}
                  <div className="relative w-10 h-10 rounded-full bg-[#181818] border border-[#272727] group-hover:border-[#FFFFFF]/60 flex items-center justify-center text-[#FFFFFF] shadow-lg mb-5 overflow-hidden transition-all duration-300">
                    <motion.div
                      initial={isReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.2 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.45,
                        delay: isReducedMotion ? 0 : 0.2 + index * 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-1 rounded-full bg-[#272727] border border-[#3A3A3A] z-0"
                    />
                    <span className="relative z-10 caption-3 font-mono text-[#FFFFFF]">
                      {item.step}
                    </span>
                  </div>

                  {/* Icon chip */}
                  <div className="w-8 h-8 rounded-lg bg-[#1F1F1F] border border-[#272727] flex items-center justify-center text-[#9B9B9B] group-hover:text-[#FFFFFF] mb-3 transition-colors">
                    <Icon size={16} weight="bold" />
                  </div>

                  <h3 className="title-3 text-[#FFFFFF] font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="body-5 text-[#9B9B9B] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile Vertical Timeline (under md) */}
        <div className="md:hidden relative pl-6">
          {/* Vertical track line with draw reveal */}
          <motion.div
            initial={isReducedMotion ? { opacity: 1 } : { scaleY: 0, opacity: 0 }}
            whileInView={isReducedMotion ? { opacity: 1 } : { scaleY: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute top-4 bottom-4 left-[1.125rem] w-[1px] bg-[#313131] z-0"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-8 relative z-10">
            {steps.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  whileInView={isReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-start gap-4"
                >
                  {/* Vertical Node that fills in as it enters viewport */}
                  <div className="relative w-9 h-9 rounded-full bg-[#181818] border border-[#272727] flex items-center justify-center text-[#FFFFFF] shrink-0 -ml-4 shadow-md overflow-hidden">
                    <motion.div
                      initial={isReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.2 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: isReducedMotion ? 0 : 0.15 + index * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-0.5 rounded-full bg-[#272727] border border-[#3A3A3A] z-0"
                    />
                    <span className="relative z-10 caption-4 font-mono text-[#FFFFFF]">
                      {item.step}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-0.5">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-6 h-6 rounded bg-[#1F1F1F] border border-[#272727] flex items-center justify-center text-[#9B9B9B]">
                        <Icon size={14} weight="bold" />
                      </div>
                      <h3 className="title-3 text-[#FFFFFF] font-semibold">
                        {item.title}
                      </h3>
                    </div>
                    <p className="body-5 text-[#9B9B9B] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
