/**
 * FAQ — accordion-style section with expandable/collapsible question-answer pairs.
 *
 * Behavior:
 *   - openIndex state (integer; -1 = all collapsed)
 *   - Clicking a collapsed item sets openIndex to its index
 *   - Clicking the open item sets openIndex to -1
 *   - Clicking a different item while one is open sets openIndex to the new index
 *
 * Animation:
 *   Answer panel height animates via CSS max-height transition:
 *   max-h-0 overflow-hidden → max-h-96 with transition-[max-height] duration-300 ease-in-out
 *
 * Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8
 */

import { useState } from "react";
import { faq } from "../data/faq";
import Section from "../components/Section";

/** Chevron icon — rotates 180° when the item is open */
function ChevronIcon({ isOpen }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-300 ease-in-out ${
        isOpen ? "rotate-180" : "rotate-0"
      }`}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(-1);

  /**
   * Toggle handler:
   *   - If clicking the currently open item → collapse (set to -1)
   *   - Otherwise → expand the clicked item (previous one collapses automatically)
   */
  function handleToggle(index) {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  }

  return (
    <Section id="faq" className="bg-gray-50">
      {/* Section heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Frequently Asked Questions
        </h2>
        <p className="mt-3 text-gray-600 text-lg max-w-2xl mx-auto">
          Everything you need to know about SchoolMS. Can't find the answer
          you're looking for?{" "}
          <a
            href="#contact"
            className="text-blue-600 hover:underline font-medium"
          >
            Contact our team
          </a>
          .
        </p>
      </div>

      {/* FAQ accordion list */}
      <div className="max-w-3xl mx-auto flex flex-col gap-3">
        {faq.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={item.id}
              className="rounded-2xl border border-gray-200 bg-white overflow-hidden"
            >
              {/* Toggle button — always visible */}
              <button
                type="button"
                onClick={() => handleToggle(index)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left min-h-[44px] hover:bg-gray-50 transition-colors duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-400"
              >
                <span className="text-gray-900 font-semibold text-base leading-snug">
                  {item.question}
                </span>
                <ChevronIcon isOpen={isOpen} />
              </button>

              {/* Answer panel — animates via max-height transition */}
              <div
                className={`transition-[max-height] duration-300 ease-in-out overflow-hidden ${
                  isOpen ? "max-h-96" : "max-h-0"
                }`}
              >
                <p className="px-6 pb-5 text-gray-600 leading-relaxed text-base">
                  {item.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
