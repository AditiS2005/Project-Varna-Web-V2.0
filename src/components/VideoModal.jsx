import { useEffect, useRef } from "react";
import { X } from "@phosphor-icons/react";
import { motion, AnimatePresence } from "framer-motion";

export default function VideoModal({ isOpen, onClose }) {
  const closeButtonRef = useRef(null);
  const videoRef = useRef(null);
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);

  // Focus management & Escape key handling
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      document.body.style.overflow = "hidden";

      // Focus close button on open
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);

      const handleKeyDown = (event) => {
        if (event.key === "Escape") {
          onClose();
        }

        // Focus trap inside modal
        if (event.key === "Tab" && modalRef.current) {
          const focusableElements = modalRef.current.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"]), video'
          );
          const firstElement = focusableElements[0];
          const lastElement = focusableElements[focusableElements.length - 1];

          if (event.shiftKey) {
            if (document.activeElement === firstElement) {
              lastElement.focus();
              event.preventDefault();
            }
          } else {
            if (document.activeElement === lastElement) {
              firstElement.focus();
              event.preventDefault();
            }
          }
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
      if (videoRef.current) {
        videoRef.current.pause();
      }
      // Return focus to trigger button
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
        previousFocusRef.current.focus();
      }
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Project Varna application walkthrough recording"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop with backdrop-blur per B7 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-[#000000]/85 backdrop-blur-md"
          />

          {/* Vertical Modal Container sized to portrait mobile recording (1080x2352) */}
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[360px] sm:max-w-[400px] bg-[#181818] border border-[#272727] rounded-[1.75rem] overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#272727] bg-[#1F1F1F] shrink-0">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#272727] border border-[#313131]" />
                <span className="title-4 text-[#FFFFFF] truncate">App walkthrough recording</span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="p-1.5 rounded-lg text-[#9B9B9B] hover:text-[#FFFFFF] hover:bg-[#272727] active:scale-90 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1F1F1F]"
              >
                <X size={20} weight="bold" />
              </button>
            </div>

            {/* Video content: Portrait aspect matching mobile recording */}
            <div className="relative flex-1 bg-[#000000] flex items-center justify-center overflow-hidden aspect-[1080/2352] max-h-[80vh]">
              <video
                ref={videoRef}
                controls
                autoPlay
                muted
                playsInline
                preload="metadata"
                poster="/assets/appScreenshots/MainScreen.png"
                className="w-full h-full object-contain"
                src="/assets/Video/ProjectVarnaRecording.mp4"
              >
                <track kind="captions" />
                Your browser does not support the video tag.
              </video>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
