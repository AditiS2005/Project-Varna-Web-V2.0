import { useState } from "react";
import {
  Camera,
  ChartDonut,
  ShieldWarning,
  ClockCounterClockwise,
  MapPin,
} from "@phosphor-icons/react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const screens = [
  {
    id: "scan",
    title: "Guided camera capture",
    subtitle: "Live framing with macro zoom and body map zone selection",
    icon: Camera,
    src: "/assets/appScreenshots/ScanSkinScreen.png",
  },
  {
    id: "result",
    title: "Risk level evaluation",
    subtitle: "Calibrated risk score with breakdown and suggested next steps",
    icon: ChartDonut,
    src: "/assets/appScreenshots/ScanResult.png",
  },
  {
    id: "gatekeeper",
    title: "Quality gatekeeper",
    subtitle: "Early rejection for blurry images and non skin photos",
    icon: ShieldWarning,
    src: "/assets/appScreenshots/GatekeeperRejection.png",
  },
  {
    id: "history",
    title: "Local scan history",
    subtitle: "Chronological log with risk filters and body zone markers",
    icon: ClockCounterClockwise,
    src: "/assets/appScreenshots/ScanHistory.png",
  },
  {
    id: "dermat",
    title: "Dermatologist locator",
    subtitle: "One tap specialist search through Google Maps",
    icon: MapPin,
    src: "/assets/appScreenshots/FindDermatsNearMe.png",
  },
];

export default function AppScreenshots() {
  const [activeTab, setActiveTab] = useState(0);
  const isReducedMotion = useReducedMotion();

  const activeScreen = screens[activeTab];

  return (
    <section
      id="screens"
      aria-labelledby="screens-heading"
      className="w-full max-w-5xl mx-auto py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Section Header: exactly one headline and one supporting sentence */}
      <div className="text-center max-w-[680px] mx-auto mb-10">
        <h2 id="screens-heading" className="heading-3 sm:heading-2 mb-3 text-[#FFFFFF]">
          Real app screens
        </h2>
        <p className="body-2 text-[#9B9B9B]">
          Real screens from the app, from camera capture to scan history.
        </p>
      </div>

      {/* Main 5 items selector and display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Navigation list (5 items) */}
        <div className="lg:col-span-5 flex flex-col gap-2.5">
          {screens.map((screen, index) => {
            const Icon = screen.icon;
            const isActive = activeTab === index;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => setActiveTab(index)}
                aria-pressed={isActive}
                className={`relative overflow-hidden w-full text-left p-3.5 rounded-xl border transition-all duration-300 flex items-start gap-3.5 cursor-pointer active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000] ${
                  isActive
                    ? "bg-[#181818] border-[#3A3A3A] shadow-lg shadow-black/40"
                    : "bg-[#181818]/60 border-[#272727] hover:bg-[#181818] hover:border-[#313131] text-[#9B9B9B]"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border transition-all duration-300 ${
                    isActive
                      ? "bg-[#1F1F1F] border-[#383838] text-[#FFFFFF] scale-105"
                      : "bg-[#181818] border-[#272727] text-[#9B9B9B]"
                  }`}
                >
                  <Icon size={18} weight="bold" />
                </div>
                <div className="flex-1">
                  <span
                    className={`block title-3 font-semibold mb-0.5 transition-colors ${
                      isActive ? "text-[#FFFFFF]" : "text-[#9B9B9B]"
                    }`}
                  >
                    {screen.title}
                  </span>
                  <span className="block caption-2 text-[#9B9B9B] leading-snug">
                    {screen.subtitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Screen Showcase Display */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="w-full max-w-[280px] sm:max-w-[310px] rounded-[2.5rem] bg-[#181818] p-3 border border-[#272727] shadow-2xl relative">
            {/* Top pill notch */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-[#000000] rounded-full z-20 flex items-center justify-center border border-[#181818]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#181818] border border-[#272727]" />
            </div>

            {/* Screen container with true crossfade */}
            <div className="relative rounded-[2rem] overflow-hidden bg-[#000000] border border-[#272727] aspect-[1272/2772]">
              <AnimatePresence initial={false}>
                <motion.img
                  key={activeScreen.id}
                  src={activeScreen.src}
                  alt={activeScreen.title}
                  decoding="async"
                  initial={isReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                  animate={isReducedMotion ? { opacity: 1 } : { opacity: 1 }}
                  exit={isReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover object-top select-none"
                />
              </AnimatePresence>

              {/* Bottom gesture line */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-[#272727] rounded-full z-20 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
