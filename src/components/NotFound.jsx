import { ArrowLeft } from "@phosphor-icons/react";

export default function NotFound({ onReturnHome }) {
  return (
    <div
      role="main"
      aria-labelledby="not-found-heading"
      className="min-h-[70vh] flex items-center justify-center px-4 py-16"
    >
      <div className="relative overflow-hidden max-w-md w-full rounded-2xl bg-[#181818] border border-[#272727] p-8 text-center flex flex-col items-center shadow-2xl before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-[#FFFFFF]/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:pointer-events-none">
        <div className="w-14 h-14 rounded-full overflow-hidden border border-[#272727] bg-[#181818] mb-5">
          <img
            src="/assets/logo/InnerLogo-Main.png"
            alt="Project Varna emblem"
            className="w-full h-full object-cover"
          />
        </div>

        <span className="caption-4 font-mono uppercase tracking-wider text-[#9B9B9B] px-3 py-1 rounded-full bg-[#1F1F1F] border border-[#272727] mb-3">
          Error 404
        </span>

        <h1 id="not-found-heading" className="heading-4 text-[#FFFFFF] mb-3 font-semibold">
          Page not found
        </h1>

        <p className="body-5 text-[#9B9B9B] mb-8 leading-relaxed">
          The page or resource you are looking for does not exist or has been relocated.
        </p>

        <button
          type="button"
          onClick={onReturnHome}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1F1F1F] hover:bg-[#272727] text-[#FFFFFF] border border-[#272727] button-md active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
        >
          <ArrowLeft size={18} weight="bold" />
          <span>Back to Project Varna</span>
        </button>
      </div>
    </div>
  );
}
