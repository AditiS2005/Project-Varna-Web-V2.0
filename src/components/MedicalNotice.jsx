import { WarningCircle } from "@phosphor-icons/react";

export default function MedicalNotice() {
  return (
    <aside
      aria-label="Medical disclaimer notice"
      className="w-full bg-[#181818] border-b border-[#272727] px-4 py-2 text-center"
    >
      <div className="max-w-5xl mx-auto flex items-center justify-center gap-2 text-[#9B9B9B] caption-1">
        <WarningCircle size={16} weight="bold" className="text-[#FFFFFF] shrink-0" aria-hidden="true" />
        <span>
          <strong className="text-[#FFFFFF] font-medium">Medical notice:</strong> Varna is a screening aid and not a substitute for professional medical diagnosis. If you notice a changing spot, consult a dermatologist.
        </span>
      </div>
    </aside>
  );
}

