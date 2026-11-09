import { useEffect, useRef } from "react";
import { X, ShieldCheck, FileText } from "@phosphor-icons/react";
import { motion, AnimatePresence } from "framer-motion";

export default function LegalModal({ isOpen, onClose, docType }) {
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      document.body.style.overflow = "hidden";
      setTimeout(() => closeButtonRef.current?.focus(), 50);

      const handleKeyDown = (event) => {
        if (event.key === "Escape") {
          onClose();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
        previousFocusRef.current.focus();
      }
    }
  }, [isOpen, onClose]);

  const isPrivacy = docType === "privacy";

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isPrivacy ? "Privacy policy" : "Terms of service"}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-[#000000]/85 backdrop-blur-md"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl bg-[#181818] border border-[#272727] rounded-2xl overflow-hidden shadow-2xl max-h-[85vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#272727] bg-[#1F1F1F] shrink-0">
              <div className="flex items-center gap-2.5">
                {isPrivacy ? (
                  <ShieldCheck size={20} weight="bold" className="text-[#FFFFFF]" />
                ) : (
                  <FileText size={20} weight="bold" className="text-[#FFFFFF]" />
                )}
                <span className="title-2 text-[#FFFFFF] font-semibold">
                  {isPrivacy ? "Privacy policy" : "Terms of service"}
                </span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="p-1.5 rounded-lg text-[#9B9B9B] hover:text-[#FFFFFF] hover:bg-[#272727] active:scale-90 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1F1F1F]"
              >
                <X size={20} weight="bold" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 overflow-y-auto space-y-5 text-[#9B9B9B] body-5 leading-relaxed">
              {isPrivacy ? (
                <>
                  <div>
                    <h3 className="title-3 text-[#FFFFFF] font-semibold mb-1">
                      1. On device photo and scan processing
                    </h3>
                    <p>
                      Project Varna executes neural model screening directly on your Android phone using TensorFlow Lite. Photographs taken within the application and symptom records are saved strictly in app private storage on your device. Your lesion images are not uploaded to remote cloud servers.
                    </p>
                  </div>

                  <div>
                    <h3 className="title-3 text-[#FFFFFF] font-semibold mb-1">
                      2. Optional account authentication
                    </h3>
                    <p>
                      Using an account is completely optional; guest mode allows full offline screening without registration. If you choose to create an account, authentication is managed by Clerk, which collects your name and email address for identity verification and login code delivery. Your scans remain stored on your physical device.
                    </p>
                  </div>

                  <div>
                    <h3 className="title-3 text-[#FFFFFF] font-semibold mb-1">
                      3. Local records and permanent data erasure
                    </h3>
                    <p>
                      All scan history and notes are saved locally using an on device SQLite database. You can export a structured JSON archive of your records whenever you wish, or permanently erase all scans, photos, and notes with one tap from the profile screen.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h3 className="title-3 text-[#FFFFFF] font-semibold mb-1">
                      1. Final year project status
                    </h3>
                    <p>
                      Project Varna is an open source engineering research application created as a final year Bachelor of Engineering capstone project at R. H. Sapat COE, Nashik. It is made available free of charge during its beta period.
                    </p>
                  </div>

                  <div>
                    <h3 className="title-3 text-[#FFFFFF] font-semibold mb-1">
                      2. Medical screening disclaimer
                    </h3>
                    <p>
                      Varna is an automated screening aid intended for risk awareness only. It is not a clinical diagnostic device, does not provide medical advice, and cannot confirm or rule out skin cancer or any dermatological condition.
                    </p>
                  </div>

                  <div>
                    <h3 className="title-3 text-[#FFFFFF] font-semibold mb-1">
                      3. Professional consultation
                    </h3>
                    <p>
                      Never disregard or delay seeking professional medical evaluation from a qualified physician or dermatologist because of a result provided by this application. In case of any changing, bleeding, itching, or concerning skin lesion, schedule an in person appointment with a dermatologist.
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Footer action */}
            <div className="p-4 border-t border-[#272727] bg-[#1F1F1F] flex justify-end shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-[#272727] hover:bg-[#313131] text-[#FFFFFF] button-sm active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1F1F1F]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

