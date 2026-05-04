/**
 * Section — reusable page-section wrapper component.
 *
 * Provides consistent max-width, horizontal padding, and vertical padding
 * across all page sections. Full-width background colors can be applied
 * via `className` on the outer <section> element.
 *
 * Props:
 *   children  — section content                 (required)
 *   id        — anchor-link target id           (optional)
 *   className — additional classes on <section> (optional)
 */

const INNER_CLASSES =
  "w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20";

export default function Section({ children, id, className = "" }) {
  return (
    <section id={id} className={className}>
      <div className={INNER_CLASSES}>{children}</div>
    </section>
  );
}
