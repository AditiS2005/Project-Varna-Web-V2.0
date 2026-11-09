import { GithubLogo, LinkedinLogo, User } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";

const teamMembers = [
  {
    name: "Vedant Kulkarni",
    role: "Team Member",
    github: "https://github.com/VedantKulkarni05",
    linkedin: "https://www.linkedin.com/in/vedantkulkarni5/",
  },
  {
    name: "Aditi Gite",
    role: "Team Member",
    github: "https://github.com/AditiS2005",
    linkedin: null,
  },
  {
    name: "Aniket Kothawade",
    role: "Team Member",
    github: "https://github.com/Aniket-515",
    linkedin: null,
  },
  {
    name: "Yogeshwar Kumbhar",
    role: "Team Member",
    github: "https://github.com/yogeshwar0303",
    linkedin: null,
  },
];

export default function Team() {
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
      id="team"
      aria-labelledby="team-heading"
      className="w-full max-w-5xl mx-auto py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <div className="text-center max-w-[680px] mx-auto mb-10">
        <h2 id="team-heading" className="heading-3 sm:heading-2 mb-3 text-[#FFFFFF]">
          Academic team and project credits
        </h2>
        <p className="body-2 text-[#9B9B9B]">
          Developed as a final year Bachelor of Engineering capstone project.
        </p>
      </div>

      <motion.div {...motionProps} className="w-full">
        {/* Student Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="relative overflow-hidden rounded-2xl bg-[#181818] border border-[#272727] p-5 flex flex-col justify-between before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-[#FFFFFF]/20 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:pointer-events-none hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-[#1F1F1F] border border-[#272727] flex items-center justify-center text-[#FFFFFF] mb-3">
                  <User size={18} weight="bold" />
                </div>
                <strong className="title-3 text-[#FFFFFF] block mb-0.5">
                  {member.name}
                </strong>
                <span className="caption-2 text-[#9B9B9B] block">
                  {member.role}
                </span>
              </div>

              {/* Social Links: GitHub and LinkedIn with accessible active states */}
              <div className="pt-3 mt-4 border-t border-[#272727] flex items-center gap-3">
                {/* Working GitHub Link */}
                <a
                  href={member.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} GitHub profile`}
                  className="inline-flex items-center gap-1.5 caption-3 text-[#9B9B9B] hover:text-[#FFFFFF] active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818] rounded-md"
                >
                  <GithubLogo size={16} weight="bold" />
                  <span>GitHub</span>
                </a>

                <span className="text-[#313131]">•</span>

                {/* LinkedIn Link or Placeholder */}
                {member.linkedin ? (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} LinkedIn profile`}
                    className="inline-flex items-center gap-1.5 caption-3 text-[#9B9B9B] hover:text-[#FFFFFF] active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818] rounded-md"
                  >
                    <LinkedinLogo size={16} weight="fill" />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <span
                    title="LinkedIn profile link coming soon"
                    className="inline-flex items-center gap-1.5 caption-3 text-[#9B9B9B]/50 cursor-not-allowed select-none"
                  >
                    <LinkedinLogo size={16} weight="fill" />
                    <span>LinkedIn</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
