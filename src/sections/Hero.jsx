import { useEffect, useRef, useState } from "react";
import Button from "../components/Button";
import Section from "../components/Section";
import { useReducedMotion } from "../hooks/useReducedMotion";
import heroIllustration from "../assets/hero-illustration.svg";

/**
 * Hero — full-width landing page hero section.
 *
 * Layout:
 *   Desktop (≥1024px): two-column grid — text left, illustration right
 *   Mobile/tablet: single column, text above illustration
 *
 * Features:
 *   - Gradient background: from-blue-50 via-indigo-50 to-white
 *   - H1 headline (≤12 words)
 *   - Supporting paragraph (1–3 sentences)
 *   - Primary CTA Button
 *   - Trust line
 *   - SVG illustration
 *   - Fade-in + slide-up entrance animation via Intersection Observer
 *   - Respects prefers-reduced-motion via useReducedMotion hook
 *
 * Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 11.2, 11.6
 */
export default function Hero() {
  const reducedMotion = useReducedMotion();
  const contentRef = useRef(null);
  const illustrationRef = useRef(null);

  // Animation state: start hidden unless reduced motion is preferred
  const [contentVisible, setContentVisible] = useState(reducedMotion);
  const [illustrationVisible, setIllustrationVisible] = useState(reducedMotion);

  useEffect(() => {
    // If reduced motion is preferred, skip animation entirely — show immediately
    if (reducedMotion) {
      setContentVisible(true);
      setIllustrationVisible(true);
      return;
    }

    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const contentObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setContentVisible(true);
          contentObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const illustrationObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIllustrationVisible(true);
          illustrationObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    if (contentRef.current) contentObserver.observe(contentRef.current);
    if (illustrationRef.current)
      illustrationObserver.observe(illustrationRef.current);

    return () => {
      contentObserver.disconnect();
      illustrationObserver.disconnect();
    };
  }, [reducedMotion]);

  // Base animation classes
  const animationBase = "transition duration-500 ease-in-out";
  const hiddenClasses = "opacity-0 translate-y-4";
  const visibleClasses = "opacity-100 translate-y-0";

  const contentAnimClass = reducedMotion
    ? ""
    : `${animationBase} ${contentVisible ? visibleClasses : hiddenClasses}`;

  const illustrationAnimClass = reducedMotion
    ? ""
    : `${animationBase} ${illustrationVisible ? visibleClasses : hiddenClasses}`;

  return (
    <Section
      id="hero"
      className="bg-gradient-to-br from-blue-50 via-indigo-50 to-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Text content — left column on desktop, top on mobile */}
        <div ref={contentRef} className={contentAnimClass}>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight mb-6">
            Manage Your School{" "}
            <span className="text-blue-600">Smarter, Faster, Together</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8 max-w-lg">
            SchoolMS brings attendance, grades, communication, and scheduling
            into one intuitive platform — so administrators and teachers can
            focus on what matters most: the students.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Button variant="primary" size="lg">
              Start Free Trial
            </Button>

            <p className="text-sm text-gray-500">
              No credit card required · Free for 30 days
            </p>
          </div>
        </div>

        {/* SVG illustration — right column on desktop, bottom on mobile */}
        <div
          ref={illustrationRef}
          className={`flex justify-center lg:justify-end ${illustrationAnimClass}`}
          style={!reducedMotion ? { transitionDelay: "150ms" } : {}}
        >
          <img
            src={heroIllustration}
            alt="School management illustration showing a school building with students"
            className="w-full max-w-sm lg:max-w-md xl:max-w-lg"
            width="500"
            height="400"
          />
        </div>
      </div>
    </Section>
  );
}
