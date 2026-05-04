import { useState, useEffect } from "react";
import Button from "../components/Button";

const NAV_LINKS = [
  { label: "Solutions", href: "#features" },
  { label: "Platform", href: "#benefits" },
  { label: "Languages", href: "#features" },
  { label: "Pricing", href: "#cta" },
  { label: "Contact", href: "#footer" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={
        "sticky top-0 z-50 bg-white transition-shadow duration-200" +
        (scrolled ? " shadow-md" : "")
      }
    >
      {/* Desktop row */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#"
            className="font-bold text-blue-600 text-xl flex-shrink-0 min-h-[44px] inline-flex items-center"
          >
            SchoolMS
          </a>

          {/* Desktop nav links */}
          <ul
            className="hidden md:flex items-center list-none m-0 p-0"
            style={{ gap: "1.3rem" }}
          >
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-gray-600 hover:text-blue-600 font-medium transition duration-150 py-2 px-2 min-h-[44px] inline-flex items-center"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop action buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm">
              Login
            </Button>
            <Button variant="primary" size="sm">
              Start free trial
            </Button>
          </div>

          {/* Hamburger button (mobile only) */}
          <button
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-gray-600 hover:text-blue-600 hover:bg-gray-100 transition duration-150 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              /* X icon */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              /* Hamburger icon */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4">
          <ul className="list-none m-0 p-0 flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-gray-600 hover:text-blue-600 font-medium transition duration-150 py-3 px-1 min-h-[44px] flex items-center border-b border-gray-50"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 mt-4">
            <Button variant="ghost" size="md" className="w-full justify-center">
              Login
            </Button>
            <Button
              variant="primary"
              size="md"
              className="w-full justify-center"
            >
              Start free trial
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
