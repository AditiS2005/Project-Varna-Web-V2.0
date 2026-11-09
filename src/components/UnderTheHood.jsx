import {
  Camera,
  ShieldCheck,
  Cpu,
  Database,
  ArrowRight,
  GithubLogo,
  ArrowSquareOut,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";

const pipelineSteps = [
  {
    name: "Camera",
    detail: "Vision camera capture with zoom",
    icon: Camera,
  },
  {
    name: "Gatekeeper",
    detail: "Checks skin presence, blur, and lighting",
    icon: ShieldCheck,
  },
  {
    name: "Model",
    detail: "MobileNetV3 inference on device",
    icon: Cpu,
  },
  {
    name: "Local storage",
    detail: "Stored in app private storage with SQLite",
    icon: Database,
  },
];

const techStack = [
  "React Native",
  "Expo",
  "TypeScript",
  "TensorFlow Lite",
  "MobileNetV3",
  "SQLite",
  "Clerk",
  "Vision Camera",
];

export default function UnderTheHood() {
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
      id="specs"
      aria-labelledby="specs-heading"
      className="w-full max-w-5xl mx-auto py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Section Header: exactly one headline and one supporting sentence */}
      <div className="text-center max-w-[680px] mx-auto mb-10">
        <h2 id="specs-heading" className="heading-3 sm:heading-2 mb-3 text-[#FFFFFF]">
          Under the hood
        </h2>
        <p className="body-2 text-[#9B9B9B]">
          A compact engineering breakdown built for academic evaluators, judges, and developers.
        </p>
      </div>

      <motion.div
        {...motionProps}
        className="rounded-2xl bg-[#181818] border border-[#272727] p-6 sm:p-8 flex flex-col gap-8"
      >
        {/* Pipeline Strip: Camera -> Gatekeeper -> Model -> Local storage */}
        <div>
          <span className="caption-4 uppercase tracking-wider text-[#9B9B9B] block mb-4">
            Processing pipeline
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 relative">
            {pipelineSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.name}
                  initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  whileInView={isReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative overflow-hidden rounded-xl bg-[#1F1F1F] border border-[#272727] p-4 flex flex-col justify-between before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-[#FFFFFF]/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:pointer-events-none hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-8 h-8 rounded-lg bg-[#181818] border border-[#272727] flex items-center justify-center text-[#FFFFFF]">
                        <Icon size={16} weight="bold" />
                      </div>
                      <span className="caption-5 font-mono text-[#9B9B9B]">
                        0{index + 1}
                      </span>
                    </div>
                    <span className="title-3 text-[#FFFFFF] font-semibold block mb-1">
                      {step.name}
                    </span>
                    <span className="caption-2 text-[#9B9B9B] block leading-snug">
                      {step.detail}
                    </span>
                  </div>

                  {index < pipelineSteps.length - 1 && (
                    <div className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 z-10 text-[#9B9B9B] pointer-events-none">
                      <ArrowRight size={14} weight="bold" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Tech Stack Chips */}
        <div>
          <span className="caption-4 uppercase tracking-wider text-[#9B9B9B] block mb-3">
            Technology stack
          </span>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech, index) => (
              <motion.span
                key={tech}
                initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
                whileInView={isReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.35,
                  delay: 0.3 + index * 0.03,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="px-3 py-1.5 rounded-lg bg-[#1F1F1F] border border-[#272727] caption-2 font-mono text-[#FFFFFF]"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>

        {/* One GitHub Button */}
        <div className="pt-4 border-t border-[#272727] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="caption-1 text-[#9B9B9B]">
            Public repository with source code and setup instructions.
          </span>
          <a
            href="https://github.com/VedantKulkarni05/Project-Varna"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1F1F1F] hover:bg-[#272727] text-[#FFFFFF] border border-[#272727] button-md active:scale-[0.98] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40 shrink-0"
          >
            <GithubLogo size={18} weight="bold" />
            <span>View source on GitHub</span>
            <ArrowSquareOut size={16} weight="bold" className="text-[#9B9B9B]" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
