/**
 * GetStarted — dual CTA section: free trial + book a demo.
 */

import Button from "../components/Button";
import Section from "../components/Section";

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5"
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

const TRIAL_BULLETS = [
  "Build schedules quickly with a simple, intuitive setup",
  "Keep teachers, rooms, and classes organised in one place",
  "See updates instantly as changes are made",
];

const DEMO_BULLETS = [
  "See the full workflow from setup to day-to-day use",
  "Learn how schools reduce admin work and avoid confusion",
  "Ask questions and get answers tailored to your needs",
];

export default function GetStarted() {
  return (
    <Section id="get-started" className="bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Free trial card */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
          <p className="text-blue-200 text-xs font-semibold uppercase tracking-widest mb-3">
            No credit card required
          </p>
          <h3 className="text-2xl font-bold mb-3">Start a free trial today</h3>
          <p className="text-blue-100 text-sm leading-relaxed mb-6">
            In minutes, build your first class and share it with your teachers.
          </p>
          <ul className="space-y-3 mb-8">
            {TRIAL_BULLETS.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4 text-blue-200 flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm text-blue-100">{b}</span>
              </li>
            ))}
          </ul>
          <Button
            variant="secondary"
            size="lg"
            className="w-full justify-center"
          >
            Get started free
          </Button>
        </div>

        {/* Book a demo card */}
        <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
          <p className="text-indigo-600 text-xs font-semibold uppercase tracking-widest mb-3">
            Prefer a walkthrough?
          </p>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Book a live demo
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            In 30 minutes, we'll show you how SchoolMS can transform your school
            or training centre.
          </p>
          <ul className="space-y-3 mb-8">
            {DEMO_BULLETS.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <CheckIcon />
                <span className="text-sm text-gray-700">{b}</span>
              </li>
            ))}
          </ul>
          <Button variant="primary" size="lg" className="w-full justify-center">
            Book a free demo
          </Button>
        </div>
      </div>
    </Section>
  );
}
