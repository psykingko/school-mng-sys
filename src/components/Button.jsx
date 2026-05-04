/**
 * Button — reusable CTA and action button component.
 *
 * Props:
 *   variant  — "primary" | "secondary" | "ghost"  (required)
 *   size     — "sm" | "md" | "lg"                 (default: "md")
 *   onClick  — click handler                       (optional)
 *   className — additional Tailwind overrides      (optional)
 *   children — button label / content             (required)
 */

const VARIANT_CLASSES = {
  primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
  secondary: "bg-white text-blue-600 border border-blue-600 hover:bg-blue-50",
  ghost: "bg-transparent text-gray-600 hover:text-blue-600 hover:bg-gray-100",
};

const SIZE_CLASSES = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5 text-base",
  lg: "px-7 py-3.5 text-lg",
};

const SHARED_CLASSES =
  "rounded-full font-semibold transition duration-200 ease-in-out " +
  "focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 min-h-[44px]";

export default function Button({
  variant = "primary",
  size = "md",
  onClick,
  className = "",
  children,
  ...rest
}) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary;
  const sizeClass = SIZE_CLASSES[size] ?? SIZE_CLASSES.md;

  return (
    <button
      onClick={onClick}
      className={`${SHARED_CLASSES} ${variantClass} ${sizeClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
