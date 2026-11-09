import {
  AndroidLogo,
  GithubLogo,
  ShieldCheck,
  Info,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";

const installSteps = [
  {
    step: "1",
    title: "Download APK",
    instruction: "Download the APK file on your Android phone once published.",
  },
  {
    step: "2",
    title: "Allow installation",
    instruction:
      'Allow "Install unknown apps" for your browser or file manager when asked by Android.',
  },
  {
    step: "3",
    title: "Open and install",
    instruction: "Open the downloaded file and tap Install to complete setup.",
  },
];

export default function Download() {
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
      id="download"
      aria-labelledby="download-heading"
      className="w-full max-w-4xl mx-auto py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <div className="text-center max-w-[680px] mx-auto mb-10">
        <h2 id="download-heading" className="heading-3 sm:heading-2 mb-3 text-[#FFFFFF]">
          Get Varna for Android
        </h2>
        <p className="body-2 text-[#9B9B9B]">
          Beta. Free. Android 12 or above.
        </p>
      </div>

      <motion.div
        {...motionProps}
        className="relative overflow-hidden rounded-2xl bg-[#181818] border border-[#272727] p-6 sm:p-8 flex flex-col gap-8 shadow-2xl before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-[#FFFFFF]/15 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:pointer-events-none"
      >
        {/* Top Action Box */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-[#272727]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <AndroidLogo size={22} weight="bold" className="text-[#FFFFFF]" />
              <span className="title-3 text-[#FFFFFF] font-semibold">
                Android installation package
              </span>
              <span className="caption-5 px-2 py-0.5 rounded-full bg-[#1F1F1F] text-[#9B9B9B] border border-[#272727]">
                Android 12+
              </span>
            </div>
            <p className="caption-1 text-[#9B9B9B]">
              Varna is in beta. The official APK will be published on GitHub Releases after testing.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto shrink-0">
            {/* Primary Download Button: disabled and labelled Coming soon */}
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Official APK will be published on GitHub Releases after testing"
              className="px-4 py-2.5 rounded-xl bg-[#272727] text-[#9B9B9B] border border-[#313131] button-md cursor-not-allowed opacity-80 select-none"
            >
              Coming soon
            </button>

            {/* Secondary working link */}
            <a
              href="https://github.com/VedantKulkarni05/Project-Varna"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1F1F1F] hover:bg-[#272727] hover:border-[#383838] text-[#FFFFFF] border border-[#272727] button-md active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
            >
              <GithubLogo size={18} weight="bold" />
              <span>View source on GitHub</span>
            </a>
          </div>
        </div>

        {/* Explicit Risk Reversal Line per instruction 4 */}
        <div className="p-4 rounded-xl bg-[#1F1F1F] border border-[#272727] flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2 text-[#FFFFFF] caption-2 font-medium">
            <ShieldCheck size={18} weight="bold" className="text-[#FFFFFF] shrink-0" />
            <span>Risk reversal guarantee:</span>
          </div>
          <span className="caption-2 text-[#9B9B9B]">
            Free, open source, works without an account, delete all your data anytime.
          </span>
        </div>

        {/* Install Steps */}
        <div>
          <span className="caption-4 uppercase tracking-wider text-[#9B9B9B] block mb-4">
            Three setup steps
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {installSteps.map((step) => (
              <div
                key={step.step}
                className="relative overflow-hidden rounded-xl bg-[#1F1F1F] border border-[#272727] p-4 flex flex-col justify-between before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-[#FFFFFF]/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:pointer-events-none hover:-translate-y-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <div>
                  <div className="w-7 h-7 rounded-lg bg-[#181818] border border-[#272727] flex items-center justify-center text-[#FFFFFF] font-mono caption-3 mb-3">
                    0{step.step}
                  </div>
                  <strong className="title-4 text-[#FFFFFF] block mb-1">
                    {step.title}
                  </strong>
                  <p className="caption-2 text-[#9B9B9B] leading-relaxed">
                    {step.instruction}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Safety Note */}
        <div className="pt-4 border-t border-[#272727] flex items-start gap-2.5 text-[#9B9B9B]">
          <Info size={16} weight="bold" className="text-[#9B9B9B] shrink-0 mt-0.5" />
          <p className="caption-2 text-[#9B9B9B]">
            Android may show a warning because the app is installed outside the Play Store. The source code is public so you can check it.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
