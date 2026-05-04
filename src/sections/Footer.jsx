/**
 * Footer — site footer with grouped navigation links, logo, tagline, and copyright.
 *
 * Layout:
 *   - Desktop: logo/tagline on the left + 4 link columns on the right
 *   - Mobile: stacked single column
 *
 * Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6
 */

const LINK_COLUMNS = [
  {
    label: "Product",
    links: [
      { text: "Features", href: "#features" },
      { text: "Pricing", href: "#pricing" },
      { text: "Changelog", href: "#" },
      { text: "Roadmap", href: "#" },
    ],
  },
  {
    label: "Company",
    links: [
      { text: "About Us", href: "#" },
      { text: "Careers", href: "#" },
      { text: "Blog", href: "#" },
      { text: "Press", href: "#" },
    ],
  },
  {
    label: "Resources",
    links: [
      { text: "Documentation", href: "#" },
      { text: "Help Center", href: "#" },
      { text: "Community", href: "#" },
      { text: "Webinars", href: "#" },
    ],
  },
  {
    label: "Legal",
    links: [
      { text: "Privacy Policy", href: "#" },
      { text: "Terms of Service", href: "#" },
      { text: "Cookie Policy", href: "#" },
      { text: "GDPR", href: "#" },
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-gray-100 border-t border-gray-200">
      {/* Main footer content */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          {/* Logo + tagline */}
          <div className="flex-shrink-0 lg:w-56">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-blue-600 font-bold text-xl"
              aria-label="SchoolMS home"
            >
              {/* Simple inline SVG logo mark */}
              <svg
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="28" height="28" rx="6" fill="#2563EB" />
                <path
                  d="M7 10h14M7 14h10M7 18h12"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              SchoolMS
            </a>
            <p className="mt-3 text-sm text-gray-500 leading-relaxed max-w-xs">
              The all-in-one school management platform built for modern
              educators and administrators.
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:flex-1">
            {LINK_COLUMNS.map((column) => (
              <div key={column.label}>
                <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4">
                  {column.label}
                </h3>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.text}>
                      <a
                        href={link.href}
                        className="text-sm text-gray-500 hover:text-blue-600 transition duration-150 ease-in-out"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar — copyright */}
      <div className="border-t border-gray-200">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-400">
            &copy; {currentYear} SchoolMS. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-sm text-gray-400 hover:text-blue-600 transition duration-150 ease-in-out"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-sm text-gray-400 hover:text-blue-600 transition duration-150 ease-in-out"
            >
              Terms
            </a>
            <a
              href="#"
              className="text-sm text-gray-400 hover:text-blue-600 transition duration-150 ease-in-out"
            >
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
