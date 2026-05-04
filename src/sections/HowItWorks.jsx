/**
 * HowItWorks — step-by-step process section.
 * "Set up your school, build schedules, and keep everyone aligned."
 */

import Section from "../components/Section";

const STEPS = [
  {
    id: 1,
    title: "Set up your school",
    description:
      "Add teachers, students, classes, and rooms — then build conflict-free schedules with automatic checks.",
  },
  {
    id: 2,
    title: "Share timetables instantly",
    description:
      "Share timetables with your team and students, and keep everyone on track with reminders and notifications.",
  },
  {
    id: 3,
    title: "Keep everyone aligned",
    description:
      "Keep lessons, communication, and records aligned. Give staff, students, and parents a clearer day-to-day experience with fewer missed updates.",
  },
];

const COMMUNITY_ITEMS = [
  {
    id: "portal",
    title: "Foster strong relationships",
    description:
      "Engage students (and parents when needed) in the learning experience. Give students a portal with clear schedules and updates.",
    features: ["Student portal", "Group messaging", "Announcements"],
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6 text-indigo-600"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
        />
      </svg>
    ),
  },
  {
    id: "notifications",
    title: "Keep everybody on the same page",
    description:
      "Send notifications that keep students informed. Let students (and parents) see payments and receipts clearly.",
    features: [
      "Push notifications",
      "Payment visibility",
      "Receipts & history",
    ],
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6 text-blue-600"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
        />
      </svg>
    ),
  },
];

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

export default function HowItWorks() {
  return (
    <Section id="how-it-works" className="bg-white">
      {/* Heading */}
      <div className="text-center mb-14">
        <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">
          How it works
        </p>
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Set up your school, build schedules, and keep everyone aligned
        </h2>
        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
          SchoolMS helps schools run scheduling, attendance, payments, and
          communication in one place — without admin chaos.
        </p>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {STEPS.map((step) => (
          <div key={step.id} className="relative">
            {/* Step number */}
            <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-sm flex items-center justify-center mb-4">
              {step.id}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {step.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>

      {/* Community / engagement blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {COMMUNITY_ITEMS.map((item) => (
          <div
            key={item.id}
            className="bg-gray-50 rounded-2xl p-8 border border-gray-100"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white rounded-xl p-2 shadow-sm">
                {item.icon}
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              {item.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              {item.description}
            </p>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Features include:
              </p>
              <ul className="space-y-2">
                {item.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckIcon />
                    <span className="text-sm text-gray-700">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
