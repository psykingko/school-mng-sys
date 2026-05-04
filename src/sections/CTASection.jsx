import Section from "../components/Section";
import Button from "../components/Button";

/**
 * CTASection — final call-to-action section.
 *
 * Centered H2 heading + primary CTA button on a soft indigo gradient background.
 * Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6
 */
export default function CTASection() {
  return (
    <Section
      id="cta"
      className="bg-gradient-to-br from-indigo-50 via-blue-50 to-white"
    >
      <div className="flex flex-col items-center text-center gap-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight max-w-2xl">
          Ready to transform your school today?
        </h2>
        <p className="text-lg text-gray-600 max-w-xl">
          Join thousands of schools already using SchoolMS to streamline
          administration, engage students, and empower educators.
        </p>
        <Button variant="primary" size="lg">
          Get Started Free
        </Button>
        <p className="text-sm text-gray-500">
          No credit card required · Free for 30 days
        </p>
      </div>
    </Section>
  );
}
