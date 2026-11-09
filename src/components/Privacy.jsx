import {
  LockSimple,
  CloudSlash,
  CheckCircle,
  Info,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";

const privacyChecklist = [
  {
    title: "Zero cloud uploads",
    detail: "Scans and lesion photos never leave your device.",
  },
  {
    title: "App private storage",
    detail: "Photos are stored in app private storage on your device.",
  },
  {
    title: "Local database history",
    detail: "All scans and notes are saved to an on device SQLite database.",
  },
  {
    title: "Export records anytime",
    detail: "Download a complete copy of your scan history as a JSON file.",
  },
  {
    title: "Erase everything anytime",
    detail: "Delete all scans, notes, and photos from your device permanently.",
  },
];

export default function Privacy() {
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
      id="privacy"
      aria-labelledby="privacy-heading"
      className="w-full max-w-5xl mx-auto py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Section Header: exactly one headline and one supporting sentence */}
      <div className="text-center max-w-[680px] mx-auto mb-10">
        <h2 id="privacy-heading" className="heading-3 sm:heading-2 mb-3 text-[#FFFFFF]">
          Private by design
        </h2>
        <p className="body-2 text-[#9B9B9B]">
          Varna keeps your scans and photos on your phone.
        </p>
      </div>

      {/* Two column layout: Left icon visual, Right plain checklist */}
      <motion.div
        {...motionProps}
        className="relative overflow-hidden rounded-2xl bg-[#181818] border border-[#272727] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-[#FFFFFF]/15 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:pointer-events-none"
      >
        {/* Left Side: Phosphor Icon Visual */}
        <div className="relative overflow-hidden md:col-span-5 flex flex-col items-center justify-center p-6 sm:p-8 rounded-xl bg-[#1F1F1F] border border-[#272727] text-center before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-[#FFFFFF]/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:pointer-events-none hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
          <div className="relative mb-5 flex items-center justify-center">
            {/* Phone with lock visual */}
            <div className="w-16 h-28 rounded-2xl bg-[#181818] border border-[#272727] flex flex-col items-center justify-center p-2 shadow-xl">
              <div className="w-6 h-1 rounded-full bg-[#272727] mb-auto" />
              <div className="w-8 h-8 rounded-full bg-[#1F1F1F] border border-[#313131] flex items-center justify-center text-[#FFFFFF] my-auto">
                <LockSimple size={18} weight="fill" />
              </div>
              <div className="w-8 h-1 rounded-full bg-[#272727] mt-auto" />
            </div>

            {/* Cloud crossed out badge */}
            <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-[#181818] border border-[#272727] flex items-center justify-center text-[#FFFFFF] shadow-lg">
              <CloudSlash size={20} weight="bold" />
            </div>
          </div>

          <span className="title-4 text-[#FFFFFF] font-semibold mb-1">
            Local hardware boundary
          </span>
          <span className="caption-2 text-[#9B9B9B]">
            Scans execute on the neural processing units of your phone.
          </span>
        </div>

        {/* Right Side: Plain Checklist */}
        <div className="md:col-span-7 flex flex-col justify-center">
          <ul className="space-y-4 mb-6">
            {privacyChecklist.map((item, index) => (
              <motion.li
                key={item.title}
                initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, x: 12 }}
                whileInView={isReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: 0.15 + index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-start gap-3"
              >
                <CheckCircle
                  size={18}
                  weight="fill"
                  className="text-[#FFFFFF] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <strong className="body-4 text-[#FFFFFF] block mb-0.5 font-semibold">
                    {item.title}
                  </strong>
                  <span className="caption-1 text-[#9B9B9B] block leading-snug">
                    {item.detail}
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>

          {/* Account clarification note per instruction 5 */}
          <div className="pt-4 border-t border-[#272727] flex items-start gap-2.5 text-[#9B9B9B]">
            <Info size={16} weight="bold" className="text-[#9B9B9B] shrink-0 mt-0.5" />
            <p className="caption-2 text-[#9B9B9B]">
              Creating an account uses Clerk for sign in. Your scans stay on your device.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
