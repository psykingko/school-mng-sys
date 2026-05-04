/**
 * DetailedFeatures — four detailed feature blocks with bullet lists.
 * Covers: Scheduling, Multilingual experience, Admin reduction, Visibility.
 */

import Section from "../components/Section";

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5"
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

const FEATURE_BLOCKS = [
  {
    id: "scheduling",
    label: "Scheduling & Operations",
    title: "Hassle-free scheduling and operations",
    description:
      "Build class schedules quickly and keep everything organized. Avoid clashes with conflict checks and clear availability. Keep staff and students aligned with one shared timetable.",
    features: [
      "Recurring classes and terms",
      "Teacher availability and assignments",
      "Attendance linked to sessions",
      "Bookings and capacity limits",
    ],
    accent: "bg-blue-50",
    iconBg: "bg-blue-100",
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
          d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
        />
      </svg>
    ),
  },
  {
    id: "multilingual",
    label: "Language & Accessibility",
    title: "A multilingual experience for your community",
    description:
      "Support office teams and teachers with a localised interface. Shorten onboarding time for new staff members. Make communication and updates easier to follow for your school community.",
    features: [
      "Interface in 24+ languages",
      "Student portal access",
      "Messaging and announcements",
      "Per-user language preference",
    ],
    accent: "bg-indigo-50",
    iconBg: "bg-indigo-100",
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
          d="m10.5 21 5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 0 1 6-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 0 1-3.827-5.802"
        />
      </svg>
    ),
  },
  {
    id: "admin",
    label: "Admin Efficiency",
    title: "Reduce admin time (without complexity)",
    description:
      "Replace manual work with simple, repeatable workflows. Keep records consistent across classes, students, and payments. Spend more time teaching and supporting learners.",
    features: [
      "Central student records",
      "Reports and visibility",
      "Payments and receipts",
      "Automated reminders",
    ],
    accent: "bg-green-50",
    iconBg: "bg-green-100",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6 text-green-600"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5m.75-9 3-3 2.148 2.148A12.061 12.061 0 0 1 16.5 7.605"
        />
      </svg>
    ),
  },
  {
    id: "visibility",
    label: "Real-time Visibility",
    title: "Always know what's happening",
    description:
      "See who's teaching, who's absent, and what's scheduled. Track attendance, activity, and payments in one place. Access SchoolMS from anywhere.",
    features: [
      "Teacher schedules",
      "Attendance history",
      "Billing overview",
      "Mobile access",
    ],
    accent: "bg-blue-50",
    iconBg: "bg-blue-100",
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
          d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
        />
      </svg>
    ),
  },
];

export default function DetailedFeatures() {
  return (
    <Section id="detailed-features" className="bg-gray-50">
      {/* Heading */}
      <div className="text-center mb-14">
        <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">
          Built for schools
        </p>
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          A more structured way to manage your school
        </h2>
        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
          Manage lessons, staff coordination, and student administration in one
          place.
        </p>
      </div>

      {/* Feature blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {FEATURE_BLOCKS.map((block) => (
          <div
            key={block.id}
            className={`rounded-2xl p-8 ${block.accent} border border-white`}
          >
            {/* Icon + label */}
            <div className="flex items-center gap-3 mb-4">
              <div className={`${block.iconBg} rounded-xl p-2`}>
                {block.icon}
              </div>
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                {block.label}
              </span>
            </div>

            {/* Title + description */}
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              {block.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              {block.description}
            </p>

            {/* Feature list */}
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                Features include:
              </p>
              <ul className="space-y-2">
                {block.features.map((feat) => (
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
