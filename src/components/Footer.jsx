import {
  GithubLogo,
  LinkedinLogo,
  Globe,
  Article,
  WarningCircle,
} from "@phosphor-icons/react";

export default function Footer({ onOpenPrivacy, onOpenTerms }) {
  function handleAnchorClick(event, href) {
    if (href.startsWith("#")) {
      event.preventDefault();
      const targetId = href.substring(1);
      const element = document.getElementById(targetId);
      if (element) {
        const navOffset = 84;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - navOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
        window.history.pushState(null, "", href);
      }
    }
  }

  return (
    <footer
      aria-label="Site footer"
      className="w-full bg-[#181818] border-t border-[#272727] pt-12 pb-16 px-4 sm:px-6 mt-16"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-10">
        {/* Top Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#272727]">
          {/* Brand info */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-[#272727] bg-[#181818] shrink-0">
              <img
                src="/assets/logo/InnerLogo-Main.png"
                alt="Project Varna emblem logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="title-2 text-[#FFFFFF] font-semibold block leading-snug">
                Project Varna
              </span>
              <span className="caption-2 text-[#9B9B9B] block">
                Offline skin screening for Android
              </span>
            </div>
          </div>

          {/* External Profile Links with accessible 44px min touch targets */}
          <div className="flex items-center gap-2 flex-wrap">
            <a
              href="https://github.com/VedantKulkarni05/Project-Varna"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 rounded-xl bg-[#1F1F1F] hover:bg-[#272727] text-[#9B9B9B] hover:text-[#FFFFFF] border border-[#272727] active:scale-[0.98] transition-all focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40"
            >
              <GithubLogo size={18} weight="bold" />
            </a>
            <a
              href="https://www.linkedin.com/in/vedantkulkarni5/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 rounded-xl bg-[#1F1F1F] hover:bg-[#272727] text-[#9B9B9B] hover:text-[#FFFFFF] border border-[#272727] active:scale-[0.98] transition-all focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40"
            >
              <LinkedinLogo size={18} weight="bold" />
            </a>
            <a
              href="https://vedant-kulkarni.medium.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Medium articles"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 rounded-xl bg-[#1F1F1F] hover:bg-[#272727] text-[#9B9B9B] hover:text-[#FFFFFF] border border-[#272727] active:scale-[0.98] transition-all focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40"
            >
              <Article size={18} weight="bold" />
            </a>
            <a
              href="https://vedantkulkarni.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Developer portfolio website"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 rounded-xl bg-[#1F1F1F] hover:bg-[#272727] text-[#9B9B9B] hover:text-[#FFFFFF] border border-[#272727] active:scale-[0.98] transition-all focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40"
            >
              <Globe size={18} weight="bold" />
            </a>
          </div>
        </div>

        {/* Navigation & Legal Links */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Page anchors */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-4 sm:gap-6 caption-1">
            <a
              href="#features"
              onClick={(e) => handleAnchorClick(e, "#features")}
              className="text-[#9B9B9B] hover:text-[#FFFFFF] transition-colors"
            >
              Features
            </a>
            <a
              href="#categories"
              onClick={(e) => handleAnchorClick(e, "#categories")}
              className="text-[#9B9B9B] hover:text-[#FFFFFF] transition-colors"
            >
              Categories
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => handleAnchorClick(e, "#how-it-works")}
              className="text-[#9B9B9B] hover:text-[#FFFFFF] transition-colors"
            >
              How it works
            </a>
            <a
              href="#privacy"
              onClick={(e) => handleAnchorClick(e, "#privacy")}
              className="text-[#9B9B9B] hover:text-[#FFFFFF] transition-colors"
            >
              Privacy
            </a>
            <a
              href="#specs"
              onClick={(e) => handleAnchorClick(e, "#specs")}
              className="text-[#9B9B9B] hover:text-[#FFFFFF] transition-colors"
            >
              Specs
            </a>
            <a
              href="#faq"
              onClick={(e) => handleAnchorClick(e, "#faq")}
              className="text-[#9B9B9B] hover:text-[#FFFFFF] transition-colors"
            >
              FAQ
            </a>
            <a
              href="#download"
              onClick={(e) => handleAnchorClick(e, "#download")}
              className="text-[#9B9B9B] hover:text-[#FFFFFF] transition-colors"
            >
              Download
            </a>
          </nav>

          {/* Legal triggers */}
          <div className="flex items-center gap-4 caption-1">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-[#9B9B9B] hover:text-[#FFFFFF] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40 rounded-md"
            >
              Privacy policy
            </button>
            <span className="text-[#313131]">•</span>
            <button
              type="button"
              onClick={onOpenTerms}
              className="text-[#9B9B9B] hover:text-[#FFFFFF] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FFFFFF]/40 rounded-md"
            >
              Terms of service
            </button>
          </div>
        </div>

        {/* Bottom Disclaimer Banner */}
        <div className="pt-6 border-t border-[#272727] flex items-start gap-2.5 text-[#9B9B9B]">
          <WarningCircle size={16} weight="bold" className="text-[#9B9B9B] shrink-0 mt-0.5" />
          <p className="caption-2 text-[#9B9B9B]">
            <strong className="text-[#FFFFFF] font-medium">Screening disclaimer:</strong> Varna is a screening aid, not a diagnosis. It cannot confirm or rule out skin cancer. Only a dermatologist can evaluate skin conditions.
          </p>
        </div>
      </div>
    </footer>
  );
}

