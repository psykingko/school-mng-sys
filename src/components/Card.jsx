/**
 * Card — reusable content card component.
 *
 * Props:
 *   children  — card content                    (required)
 *   className — additional Tailwind overrides   (optional)
 *   hover     — enable lift-on-hover effect     (default: false)
 */

const DEFAULT_CLASSES = "rounded-2xl shadow-sm bg-white p-6";
const HOVER_CLASSES =
  "transition-transform duration-200 ease-in-out hover:-translate-y-1 hover:shadow-md";

export default function Card({ children, className = "", hover = false }) {
  const classes = [DEFAULT_CLASSES, hover ? HOVER_CLASSES : "", className]
    .filter(Boolean)
    .join(" ");

  return <div className={classes}>{children}</div>;
}
