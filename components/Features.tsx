/**
 * FEATURES COMPONENT
 *
 * Displays key features or benefits in a grid layout.
 *
 * HOW TO CUSTOMIZE:
 * - title: Main section title
 * - subtitle: Supporting text below the title
 * - features: Array of feature objects with icon, title, and description
 * - columns: Number of columns in the grid (2, 3, or 4)
 * - backgroundColor: Change section background color
 *
 * TO ADD/REMOVE FEATURES:
 * Edit the features array in the page where this component is used.
 * Each feature needs: icon (emoji or icon component), title, and description.
 */

interface Feature {
  icon: string; // Can be emoji or replace with an icon library like React Icons
  title: string;
  description: string;
}

interface FeaturesProps {
  title: string;
  subtitle?: string;
  features: Feature[];
  columns?: 2 | 3 | 4;
  backgroundColor?: string;
}

export default function Features({
  title,
  subtitle,
  features,
  columns = 3,
  backgroundColor = 'bg-gray-50'
}: FeaturesProps) {
  // Grid column classes based on the columns prop
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4'
  };

  return (
    <section className={`py-20 ${backgroundColor}`}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* Features Grid - adjust gap and padding as needed */}
        <div className={`grid grid-cols-1 ${gridCols[columns]} gap-8`}>
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              {/* Icon - change text size to adjust icon size */}
              <div className="text-5xl mb-4">
                {feature.icon}
              </div>

              {/* Feature Title - adjust text size and color */}
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>

              {/* Feature Description - adjust text size and color */}
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
