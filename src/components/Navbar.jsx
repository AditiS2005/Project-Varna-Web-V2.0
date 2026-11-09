import { useState, useEffect } from "react";
import { List, X, GithubLogo } from "@phosphor-icons/react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const navLinks = [
  { name: "Features", href: "#features" },
  { name: "Categories", href: "#categories" },
  { name: "How it works", href: "#how-it-works" },
  { name: "Privacy", href: "#privacy" },
  { name: "Specs", href: "#specs" },
  { name: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const isReducedMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Scroll position detection for navbar surface elevation
  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section scrollspy via IntersectionObserver per Rule B9
  useEffect(() => {
    const sectionIds = [
      "features",
      "categories",
      "how-it-works",
      "privacy",
      "specs",
      "faq",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 250) {
          setActiveSection("");
          return;
        }
        const visibleEntries = entries.filter((e) => e.isIntersecting);
        if (visibleEntries.length > 0) {
          const topEntry = visibleEntries.reduce((prev, curr) =>
            Math.abs(curr.boundingClientRect.top) < Math.abs(prev.boundingClientRect.top) ? curr : prev
          );
          setActiveSection(topEntry.target.id);
        }
      },
      {
        rootMargin: "-15% 0px -40% 0px",
        threshold: [0, 0.2, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    function handleScrollSpy() {
      if (window.scrollY < 250) {
        setActiveSection("");
      }
    }
    window.addEventListener("scroll", handleScrollSpy, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollSpy);
    };
  }, []);

  // Lock body scroll and listen for Escape key when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (event) => {
        if (event.key === "Escape") {
          setMobileMenuOpen(false);
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileMenuOpen]);

  // Smooth scroll handler for anchor links with sticky navbar offset
  function handleAnchorClick(event, href) {
    if (href === "#") {
      event.preventDefault();
      setMobileMenuOpen(false);
      document.body.style.overflow = "";
      window.scrollTo({ top: 0, behavior: isReducedMotion ? "auto" : "smooth" });
      return;
    }
    if (href.startsWith("#")) {
      event.preventDefault();
      setMobileMenuOpen(false);
      document.body.style.overflow = "";
      const targetId = href.substring(1);
      const element = document.getElementById(targetId);
      if (element) {
        const navOffset = 84;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - navOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: isReducedMotion ? "auto" : "smooth",
        });
        window.history.pushState(null, "", href);
      }
    }
  }

  return (
    <>
      <header className="sticky top-3 sm:top-4 lg:top-5 z-40 w-full px-3 sm:px-6 lg:px-8 pointer-events-none">
        <nav
          aria-label="Main navigation"
          className={`pointer-events-auto max-w-5xl xl:max-w-6xl mx-auto flex items-center justify-between gap-3 lg:gap-6 px-3.5 sm:px-5 py-2 rounded-full border transition-all duration-300 ${
            scrolled
              ? "bg-[#181818]/95 border-[#272727] shadow-2xl shadow-black/60 backdrop-blur-lg"
              : "bg-[#181818]/80 border-[#272727] shadow-lg shadow-black/30 backdrop-blur-md"
          }`}
        >
          {/* Brand Logo & Title */}
          <a
            href="#"
            onClick={(e) => handleAnchorClick(e, "#")}
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40 rounded-full pr-1 shrink-0 whitespace-nowrap"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border border-[#272727] bg-[#181818] shrink-0">
              <img
                src="/assets/logo/InnerLogo-Main.png"
                alt="Project Varna emblem logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="title-3 text-[#FFFFFF] group-hover:text-[#9B9B9B] transition-colors duration-300">
                Project Varna
              </span>
              <span className="caption-5 px-2 py-0.5 rounded-full bg-[#272727] text-[#9B9B9B] border border-[#313131]">
                Beta
              </span>
            </div>
          </a>

          {/* Desktop Nav Links with Active Sliding Pill per Rule B9 */}
          <div className="hidden md:flex items-center justify-center gap-0.5 lg:gap-1 xl:gap-1.5 shrink-0">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className={`relative caption-1 px-2.5 lg:px-3 py-1.5 rounded-full whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40 ${
                    isActive
                      ? "text-[#FFFFFF] font-medium"
                      : "text-[#9B9B9B] hover:text-[#FFFFFF] hover:bg-[#272727]/60"
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-[#272727] border border-[#3A3A3A] rounded-full shadow-sm z-0"
                      transition={
                        isReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                      }
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <a
              href="https://github.com/VedantKulkarni05/Project-Varna"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View source repository on GitHub"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[#9B9B9B] hover:text-[#FFFFFF] hover:bg-[#272727] border border-[#272727] transition-all duration-300 button-sm whitespace-nowrap shrink-0 focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40 active:scale-[0.98]"
            >
              <GithubLogo size={16} weight="bold" />
              <span>Source</span>
            </a>

            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Official APK will be published on GitHub Releases after testing"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#272727] text-[#9B9B9B] border border-[#313131] button-sm whitespace-nowrap shrink-0 cursor-not-allowed opacity-80"
            >
              <span>Download APK</span>
              <span className="caption-5 px-1.5 py-0.5 rounded-full bg-[#181818] text-[#9B9B9B] border border-[#313131] text-[11px] font-mono leading-none">
                Soon
              </span>
            </button>
          </div>

          {/* Mobile menu toggle with min 44x44px touch target */}
          <div className="flex md:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 rounded-full text-[#9B9B9B] hover:text-[#FFFFFF] hover:bg-[#272727] active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40"
            >
              <motion.div
                initial={false}
                animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {mobileMenuOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
              </motion.div>
            </button>
          </div>
        </nav>
      </header>

      {/* Full-height Mobile menu panel with Escape key handling */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 md:hidden bg-[#000000]/95 backdrop-blur-2xl pt-24 px-6 flex flex-col justify-between pb-10"
          >
            <div className="flex flex-col gap-2">
              <span className="caption-4 text-[#9B9B9B] uppercase tracking-wider px-3 mb-2">
                Page sections
              </span>
              {navLinks.map((link, index) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
                    animate={isReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: isReducedMotion ? 0 : Math.min(index * 0.05, 0.3),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`title-1 py-3 px-3 rounded-xl border transition-all ${
                      isActive
                        ? "text-[#FFFFFF] bg-[#181818] border-[#313131]"
                        : "text-[#9B9B9B] hover:text-[#FFFFFF] hover:bg-[#181818] border-transparent"
                    }`}
                  >
                    {link.name}
                  </motion.a>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 pt-6 border-t border-[#272727]">
              <a
                href="https://github.com/VedantKulkarni05/Project-Varna"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#181818] border border-[#272727] text-[#FFFFFF] button-md hover:bg-[#272727] active:scale-[0.98] transition-all"
              >
                <GithubLogo size={20} weight="bold" />
                <span>View source on GitHub</span>
              </a>

              <button
                type="button"
                disabled
                className="w-full py-3 rounded-xl bg-[#272727] text-[#9B9B9B] border border-[#313131] button-md cursor-not-allowed opacity-80"
              >
                Download APK (coming soon)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
