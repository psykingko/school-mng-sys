/**
 * Features — displays four feature cards in a responsive grid.
 *
 * Layout:
 *   Desktop (≥1024px): 4-column grid
 *   Tablet  (768–1023px): 2-column grid
 *   Mobile  (<768px): single column
 *
 * Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8
 */

import { features } from "../data/features";
import Card from "../components/Card";
import Section from "../components/Section";

export default function Features() {
  return (
    <Section id="features" className="bg-blue-50">
      {/* Section heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Everything your school needs
        </h2>
        <p className="mt-3 text-gray-600 text-lg max-w-2xl mx-auto">
          A complete toolkit for administrators, teachers, and parents — all in
          one place.
        </p>
      </div>

      {/* Responsive feature grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature) => (
          <Card key={feature.id} hover={true}>
            {/* Icon */}
            <div className="mb-4">{feature.icon}</div>

            {/* Title */}
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {feature.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              {feature.description}
            </p>

            {/* Learn more link */}
            <a
              href={feature.link}
              className="text-blue-600 text-sm font-semibold hover:text-blue-700 hover:underline transition-colors duration-150"
            >
              Learn more →
            </a>
          </Card>
        ))}
      </div>
    </Section>
  );
}
