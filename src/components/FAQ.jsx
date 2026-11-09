import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";

const faqData = [
  {
    question: "Does Varna need internet?",
    answer:
      "Scanning, history and comparisons work offline. Signing in with an account uses an online service, and guest mode works without one.",
  },
  {
    question: "Is this a diagnosis?",
    answer:
      "No. Varna is a screening aid that shows a risk level. Only a dermatologist can diagnose a skin condition.",
  },
  {
    question: "Where are my photos stored?",
    answer:
      "On your phone, in app private storage. Scans are not uploaded to the cloud.",
  },
  {
    question: "Is Varna free?",
    answer: "Yes. It is completely free during beta.",
  },
  {
    question: "Which phones does it run on?",
    answer: "Android 12 and above.",
  },
  {
    question: "How do I install the APK?",
    answer:
      "Download it, allow installs from your browser or file manager when Android asks, then open the file and tap Install.",
  },
  {
    question: "Can I use it without an account?",
    answer:
      "Yes. Guest mode lets you scan and keep history. If you create an account later, your guest scans merge into it.",
  },
  {
    question: "Can I delete my data?",
    answer:
      "Yes. You can export your data as JSON, or erase everything permanently, including photos, from the profile screen.",
  },
  {
    question: "What does Varna look for?",
    answer:
      "It sorts a photo into 8 categories: melanoma, basal cell carcinoma, squamous cell carcinoma, actinic keratosis, melanocytic nevi, benign keratosis, dermatofibroma and vascular lesions.",
  },
  {
    question: "Is the code open source?",
    answer: "Yes. The source is public on GitHub.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  function toggleQuestion(index) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full max-w-3xl mx-auto py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Section Header: exactly one headline and one supporting sentence */}
      <div className="text-center max-w-[680px] mx-auto mb-10">
        <h2 id="faq-heading" className="heading-3 sm:heading-2 mb-3 text-[#FFFFFF]">
          Frequently asked questions
        </h2>
        <p className="body-2 text-[#9B9B9B]">
          Clear answers on device scanning, privacy, and installing the beta APK.
        </p>
      </div>

      {/* Accordion List: Clean static container with zero height/layout transitions */}
      <div className="w-full flex flex-col gap-3">
        {faqData.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={item.question}
              className="relative overflow-hidden rounded-2xl bg-[#181818] border border-[#272727] before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-[#FFFFFF]/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:pointer-events-none transition-colors duration-300"
            >
              <button
                type="button"
                id={`faq-question-${index}`}
                onClick={() => toggleQuestion(index)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                className="w-full py-4 px-5 sm:px-6 flex items-center justify-between gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFFFFF]/50 active:scale-[0.99] select-none cursor-pointer transition-transform duration-150"
              >
                <span className="title-3 text-[#FFFFFF] font-semibold">
                  {item.question}
                </span>
                <div
                  className={`w-7 h-7 rounded-lg bg-[#1F1F1F] border border-[#272727] flex items-center justify-center text-[#9B9B9B] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                  aria-hidden="true"
                >
                  <CaretDown size={14} weight="bold" />
                </div>
              </button>

              {/* Instant mount / unmount with opacity + translateY animation only per rule B7 */}
              {isOpen && (
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  className="border-t border-[#272727]"
                >
                  <p className="faq-answer-anim px-5 sm:px-6 py-4 text-[#9B9B9B] body-5 leading-relaxed m-0">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
