/**
 * Benefits — displays a list of system benefits with check icons.
 *
 * Layout:
 *   Desktop (≥768px): two-column grid
 *   Mobile  (<768px): single column
 *
 * Each item: green check icon (SVG) + benefit text, with gap-3 between items.
 *
 * Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6
 */

import { benefits } from "../data/benefits";
import Section from "../components/Section";

/** Green check icon SVG */
function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function Benefits() {
  return (
    <Section id="benefits">
      {/* Section heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Why Choose SchoolMS?
        </h2>
        <p className="mt-3 text-gray-600 text-lg max-w-2xl mx-auto">
          Built for the realities of modern schools — SchoolMS helps
          administrators, teachers, and parents work together more effectively,
          with less effort.
        </p>
      </div>

      {/* Responsive benefits grid: single column on mobile, two columns on md+ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {benefits.map((benefit) => (
          <div key={benefit.id} className="flex items-start gap-3">
            <CheckIcon />
            <p className="text-gray-700 leading-relaxed">{benefit.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
