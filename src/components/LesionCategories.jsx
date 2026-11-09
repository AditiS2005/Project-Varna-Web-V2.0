import { Info, WarningCircle, ShieldCheck } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";

const ladderTiers = [
  {
    tier: "Critical",
    description: "Immediate specialist evaluation advised",
    headerBg: "bg-[#272727]",
    headerBorder: "border-[#313131]",
    textColor: "text-[#FFFFFF]",
    icon: WarningCircle,
    categories: [{ name: "Melanoma", code: "MEL" }],
  },
  {
    tier: "High",
    description: "Urgent dermatologist visit",
    headerBg: "bg-[#1F1F1F]",
    headerBorder: "border-[#272727]",
    textColor: "text-[#FFFFFF]",
    icon: null,
    categories: [
      { name: "Basal cell carcinoma", code: "BCC" },
      { name: "Squamous cell carcinoma", code: "SCC" },
    ],
  },
  {
    tier: "Moderate",
    description: "Professional evaluation advised",
    headerBg: "bg-[#1F1F1F]",
    headerBorder: "border-[#272727]",
    textColor: "text-[#9B9B9B]",
    icon: null,
    categories: [{ name: "Actinic keratosis", code: "AK" }],
  },
  {
    tier: "Benign",
    description: "Routine spot monitoring",
    headerBg: "bg-[#181818]",
    headerBorder: "border-[#272727]",
    textColor: "text-[#9B9B9B]",
    icon: ShieldCheck,
    categories: [
      { name: "Melanocytic nevi", code: "NV" },
      { name: "Benign keratosis", code: "BKL" },
      { name: "Dermatofibroma", code: "DF" },
      { name: "Vascular lesions", code: "VASC" },
    ],
  },
];

export default function LesionCategories() {
  const isReducedMotion = useReducedMotion();

  const motionProps = isReducedMotion
    ? {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: { once: true },
        transition: { duration: 0.4 },
      }
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="w-full max-w-5xl mx-auto py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <div className="text-center max-w-[680px] mx-auto mb-10">
        <h2 id="categories-heading" className="heading-3 sm:heading-2 mb-3 text-[#FFFFFF]">
          8 lesion categories
        </h2>
        <p className="body-2 text-[#9B9B9B]">
          Every scan maps to one of four calibrated risk levels.
        </p>
      </div>

      {/* Risk Ladder Container */}
      <motion.div {...motionProps} className="w-full mb-6">
        {/* On desktop: horizontal ladder with 4 segments side by side; On mobile: stacked vertically */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {ladderTiers.map((step, stepIndex) => {
            const TierIcon = step.icon;
            const isCritical = stepIndex === 0;
            return (
              <motion.div
                key={step.tier}
                initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                whileInView={isReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: stepIndex * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative overflow-hidden flex flex-col rounded-2xl bg-[#181818] border p-4 justify-between before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-[#FFFFFF]/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:pointer-events-none hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isCritical ? "border-[#3A3A3A] shadow-md shadow-black/40" : "border-[#272727]"
                }`}
              >
                {/* Segment Header Bar */}
                <div
                  className={`w-full py-2.5 px-3 rounded-xl ${step.headerBg} border ${step.headerBorder} flex items-start justify-between mb-4`}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="caption-5 font-mono text-[#9B9B9B]">
                        Tier 0{stepIndex + 1}
                      </span>
                      <span className={`title-4 font-semibold ${step.textColor}`}>
                        {step.tier}
                      </span>
                    </div>
                    <span className="caption-4 text-[#9B9B9B] block leading-snug">
                      {step.description}
                    </span>
                  </div>
                  {TierIcon && (
                    <TierIcon size={16} weight="bold" className={`${step.textColor} shrink-0 mt-0.5`} />
                  )}
                </div>

                {/* Category Chips under each segment */}
                <div className="flex flex-col gap-2 flex-1">
                  {step.categories.map((cat) => (
                    <div
                      key={cat.code}
                      className="relative overflow-hidden rounded-xl bg-[#1F1F1F] border border-[#272727] p-3 flex items-center justify-between gap-2 before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-[#FFFFFF]/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:pointer-events-none hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    >
                      <span className="caption-1 text-[#FFFFFF] font-medium leading-snug">
                        {cat.name}
                      </span>
                      <span className="caption-4 font-mono text-[#9B9B9B] px-1.5 py-0.5 rounded bg-[#181818] border border-[#272727] shrink-0">
                        {cat.code}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Screening Note in a full four-sided bordered box per rule B4 */}
      <div className="rounded-xl bg-[#181818] border border-[#272727] p-4 max-w-4xl mx-auto flex items-start sm:items-center gap-3">
        <Info size={18} weight="bold" className="text-[#9B9B9B] shrink-0 mt-0.5 sm:mt-0" />
        <p className="caption-2 text-[#9B9B9B]">
          <strong className="text-[#FFFFFF] font-medium">Screening note:</strong> The risk level is a screening signal, not a diagnosis. Only a dermatologist can confirm what a lesion is.
        </p>
      </div>
    </section>
  );
}
