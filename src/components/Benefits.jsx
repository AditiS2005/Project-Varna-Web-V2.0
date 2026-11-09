import {
  WifiSlash,
  EyeSlash,
  ChartPieSlice,
  GitDiff,
  MapPin,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";

const primaryBenefits = [
  {
    icon: WifiSlash,
    badge: "Offline architecture",
    title: "Scan anywhere without internet",
    description:
      "Runs a MobileNetV3 model on your phone with no cellular or wireless connection required.",
  },
  {
    icon: EyeSlash,
    badge: "Input quality control",
    title: "Filter bad photos immediately",
    description:
      "A multilayer gatekeeper rejects blur, missing skin, and poor framing before running the model.",
  },
  {
    icon: ChartPieSlice,
    badge: "8 categories",
    title: "Understand your risk level",
    description:
      "Maps each spot to one of 8 categories with a calibrated risk assessment.",
  },
  {
    icon: GitDiff,
    badge: "Visual timeline",
    title: "Track spot changes over time",
    description:
      "Compare baseline and current photos side by side to review how a lesion evolves.",
  },
  {
    icon: MapPin,
    badge: "Care finder",
    title: "Find dermatologists near you",
    description:
      "Locate specialists through Google Maps with registry filters and an appointment preparation guide.",
  },
];

export default function Benefits() {
  const isReducedMotion = useReducedMotion();

  const spotlightCards = primaryBenefits.slice(0, 2);
  const secondaryCards = primaryBenefits.slice(2);

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="w-full max-w-5xl mx-auto py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Section Header: Exactly one headline and one supporting sentence */}
      <div className="text-center max-w-[680px] mx-auto mb-10">
        <h2 id="features-heading" className="heading-3 sm:heading-2 mb-3 text-[#FFFFFF]">
          Features built for private screening
        </h2>
        <p className="body-2 text-[#9B9B9B]">
          Run calibrated neural network assessments on your phone without waiting for appointments.
        </p>
      </div>

      {/* Bento Grid Hierarchy: Top 2 Spotlight Cards, Bottom 3 Secondary Cards */}
      <div className="flex flex-col gap-4 sm:gap-5">
        {/* Top Spotlight Row: 2 wide feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {spotlightCards.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                whileInView={isReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative overflow-hidden rounded-2xl bg-[#181818] border border-[#272727] p-6 sm:p-7 flex flex-col justify-between before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-[#FFFFFF]/25 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:pointer-events-none hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#1F1F1F] border border-[#272727] flex items-center justify-center text-[#FFFFFF] group-hover:scale-105 transition-transform duration-300">
                      <Icon size={22} weight="bold" />
                    </div>
                    <span className="caption-5 font-mono px-2.5 py-1 rounded-full bg-[#1F1F1F] border border-[#272727] text-[#9B9B9B]">
                      {benefit.badge}
                    </span>
                  </div>
                  <h3 className="title-1 text-[#FFFFFF] mb-2 font-semibold">
                    {benefit.title}
                  </h3>
                  <p className="body-4 text-[#9B9B9B] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Secondary Row: 3 compact cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {secondaryCards.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                whileInView={isReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: 0.2 + index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative overflow-hidden rounded-2xl bg-[#181818] border border-[#272727] p-5 sm:p-6 flex flex-col justify-between before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-[#FFFFFF]/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:pointer-events-none hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group"
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-[#1F1F1F] border border-[#272727] flex items-center justify-center text-[#FFFFFF] mb-4 group-hover:scale-105 transition-transform duration-300">
                    <Icon size={18} weight="bold" />
                  </div>
                  <h3 className="title-3 text-[#FFFFFF] mb-1.5 font-semibold">
                    {benefit.title}
                  </h3>
                  <p className="caption-1 text-[#9B9B9B] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
