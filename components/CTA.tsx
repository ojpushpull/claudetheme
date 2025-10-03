/**
 * CALL TO ACTION (CTA) COMPONENT
 *
 * A bold section to encourage users to take action.
 * Typically placed before the form or at the end of the page.
 *
 * HOW TO CUSTOMIZE:
 * - headline: Main CTA headline
 * - subheadline: Supporting text
 * - buttonText: Text on the CTA button
 * - buttonLink: Where the button links to
 * - backgroundColor: Section background color (use Tailwind classes)
 * - textColor: Text color (use Tailwind classes)
 * - buttonStyle: Customize button appearance
 */

interface CTAProps {
  headline: string;
  subheadline?: string;
  buttonText: string;
  buttonLink: string;
  backgroundColor?: string;
  textColor?: string;
  buttonBackgroundColor?: string;
  buttonTextColor?: string;
}

export default function CTA({
  headline,
  subheadline,
  buttonText,
  buttonLink,
  backgroundColor = 'bg-blue-600',
  textColor = 'text-white',
  buttonBackgroundColor = 'bg-white',
  buttonTextColor = 'text-blue-600'
}: CTAProps) {
  return (
    <section className={`py-20 ${backgroundColor}`}>
      <div className="max-w-4xl mx-auto px-6 text-center">

        {/* CTA Headline - adjust text size for impact */}
        <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${textColor}`}>
          {headline}
        </h2>

        {/* CTA Subheadline - optional supporting text */}
        {subheadline && (
          <p className={`text-xl md:text-2xl mb-10 ${textColor} opacity-90`}>
            {subheadline}
          </p>
        )}

        {/* CTA Button - customize size and hover effects */}
        <a
          href={buttonLink}
          className={`inline-block ${buttonBackgroundColor} ${buttonTextColor} font-semibold px-10 py-5 rounded-lg text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105`}
        >
          {buttonText}
        </a>
      </div>
    </section>
  );
}
