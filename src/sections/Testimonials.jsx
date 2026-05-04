/**
 * Testimonials — social proof with real quotes from school administrators.
 * "What do schools think about SchoolMS?"
 */

import Section from "../components/Section";

const TESTIMONIALS = [
  {
    id: "diana",
    quote:
      "When we used to use Google Sheets, it was very easy to make mistakes with things like attendance and lesson management. With SchoolMS, we now have a clear overview — and the time spent on tedious admin work has decreased immensely.",
    summary: "Full oversight across classes, students, and attendance.",
    name: "Diana Izu",
    role: "Program Manager",
    school: "Specialist Language Courses (UK)",
    initials: "DI",
    color: "bg-blue-600",
  },
  {
    id: "eva",
    quote:
      "Compared to the previous system we were using, SchoolMS is very user-friendly and helps us manage our operations more efficiently on a daily basis. We're excited to keep streamlining our processes and saving even more time.",
    summary: "Very user-friendly and helps us manage operations efficiently.",
    name: "Eva Correa",
    role: "Administrator",
    school: "Diagonal English (Spain)",
    initials: "EC",
    color: "bg-indigo-600",
  },
  {
    id: "gorana",
    quote:
      "I must commend the SchoolMS team for how willing they have been to help tailor the system to our needs. They listened to us, understood what we needed, and worked hard to make those changes happen.",
    summary: "They listened to what we needed and made it happen.",
    name: "Gorana T.",
    role: "Administrator",
    school: "Sava Online School (Serbia)",
    initials: "GT",
    color: "bg-green-600",
  },
];

function QuoteIcon() {
  return (
    <svg
      className="w-8 h-8 text-blue-200 mb-4"
      fill="currentColor"
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
    </svg>
  );
}

export default function Testimonials() {
  return (
    <Section
      id="testimonials"
      className="bg-gradient-to-br from-blue-50 via-indigo-50 to-white"
    >
      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">
          Customer stories
        </p>
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          What do schools think about SchoolMS?
        </h2>
        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
          Real stories from teams who replaced spreadsheets and reduced admin
          time.
        </p>
      </div>

      {/* Testimonial cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-2xl shadow-sm p-8 flex flex-col"
          >
            <QuoteIcon />
            {/* Summary badge */}
            <p className="text-blue-600 font-semibold text-sm mb-4 italic">
              "{t.summary}"
            </p>
            {/* Full quote */}
            <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-6">
              {t.quote}
            </p>
            {/* Author */}
            <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
              <div
                className={`w-10 h-10 rounded-full ${t.color} text-white text-sm font-bold flex items-center justify-center flex-shrink-0`}
              >
                {t.initials}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                <p className="text-xs text-gray-500">
                  {t.role} · {t.school}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Trust stat */}
      <div className="text-center">
        <p className="text-gray-500 text-sm font-medium">
          Trusted by schools in{" "}
          <span className="text-blue-600 font-bold text-base">55+</span>{" "}
          countries
        </p>
      </div>
    </Section>
  );
}
