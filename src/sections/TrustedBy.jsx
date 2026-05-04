/**
 * TrustedBy — infinite horizontal marquee of academy/learning centre logos.
 * Scrolls right-to-left, fades out on both edges, respects reduced motion.
 */

import { useReducedMotion } from "../hooks/useReducedMotion";

const LOGOS = [
  {
    id: "sava",
    name: "Sava Online School",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <rect width="28" height="28" rx="6" fill="#6366F1" />
        <path
          d="M8 14l4 4 8-8"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "academia",
    name: "Academia Británica",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <rect width="28" height="28" rx="6" fill="#1D4ED8" />
        <text
          x="14"
          y="19"
          textAnchor="middle"
          fill="white"
          fontSize="11"
          fontWeight="bold"
          fontFamily="system-ui"
        >
          AB
        </text>
      </svg>
    ),
  },
  {
    id: "nottingham",
    name: "Nottingham School",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <rect width="28" height="28" rx="6" fill="#0F172A" />
        <path
          d="M7 10h14M7 14h10M7 18h12"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "crearte",
    name: "Crearte Academy",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <rect width="28" height="28" rx="6" fill="#059669" />
        <circle cx="14" cy="14" r="5" stroke="white" strokeWidth="2" />
        <path
          d="M14 9v2M14 17v2M9 14h2M17 14h2"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "ipsm",
    name: "IPSM Institute",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <rect width="28" height="28" rx="6" fill="#7C3AED" />
        <text
          x="14"
          y="19"
          textAnchor="middle"
          fill="white"
          fontSize="9"
          fontWeight="bold"
          fontFamily="system-ui"
        >
          IPSM
        </text>
      </svg>
    ),
  },
  {
    id: "followin",
    name: "Followin Coaching",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <rect width="28" height="28" rx="6" fill="#0EA5E9" />
        <path
          d="M8 14h12M15 10l5 4-5 4"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "mygermanway",
    name: "MyGermanWay",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <rect width="28" height="28" rx="6" fill="#DC2626" />
        <text
          x="14"
          y="19"
          textAnchor="middle"
          fill="white"
          fontSize="10"
          fontWeight="bold"
          fontFamily="system-ui"
        >
          MGW
        </text>
      </svg>
    ),
  },
  {
    id: "brightpath",
    name: "BrightPath Learning",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <rect width="28" height="28" rx="6" fill="#F59E0B" />
        <path
          d="M14 7l1.8 5.4H22l-4.9 3.6 1.8 5.4L14 18l-4.9 3.4 1.8-5.4L6 12.4h6.2L14 7z"
          fill="white"
        />
      </svg>
    ),
  },
  {
    id: "learnhub",
    name: "LearnHub Global",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <rect width="28" height="28" rx="6" fill="#0D9488" />
        <path
          d="M9 18l5-10 5 10M11 15h6"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "classbase",
    name: "ClassBase",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <rect width="28" height="28" rx="6" fill="#4F46E5" />
        <rect x="7" y="8" width="14" height="3" rx="1.5" fill="white" />
        <rect x="7" y="13" width="10" height="3" rx="1.5" fill="white" />
        <rect x="7" y="18" width="12" height="2" rx="1" fill="white" />
      </svg>
    ),
  },
];

// Duplicate the list so the marquee loops seamlessly
const TRACK = [...LOGOS, ...LOGOS];

export default function TrustedBy() {
  const reduced = useReducedMotion();

  return (
    <div className="bg-white border-y border-gray-100 py-8 overflow-hidden">
      {/* Label */}
      <p className="text-center text-xs font-semibold text-gray-400 tracking-widest uppercase mb-7">
        Trusted by academies, learning centres, and education businesses
        worldwide
      </p>

      {/* Marquee wrapper — fade masks on left & right */}
      <div
        className="relative"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        {/* Scrolling track */}
        <div
          className="flex items-center gap-6"
          style={
            reduced
              ? {
                  justifyContent: "center",
                  flexWrap: "wrap",
                  padding: "0 1rem",
                }
              : {
                  display: "flex",
                  width: "max-content",
                  animation: "marquee 32s linear infinite",
                }
          }
        >
          {TRACK.map((logo, i) => (
            <div
              key={`${logo.id}-${i}`}
              className="flex items-center gap-2.5 px-5 py-3 rounded-xl border border-gray-100 bg-white shadow-sm flex-shrink-0 select-none"
              style={{ minWidth: "max-content" }}
            >
              {logo.icon}
              <span className="text-sm font-semibold text-gray-500 whitespace-nowrap">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Keyframe injected via a style tag — avoids needing a CSS file edit */}
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
