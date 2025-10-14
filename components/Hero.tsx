/**
 * HERO COMPONENT
 *
 * This is the top section of your landing page with a headline, subheadline, and CTA button.
 *
 * HOW TO CUSTOMIZE:
 * - headline: Change the main headline text
 * - subheadline: Change the supporting text below the headline
 * - ctaText: Change the button text
 * - ctaLink: Change where the button links to (use "#lead-form" to scroll to form)
 * - backgroundImage: Add a background image URL (optional)
 * - backgroundColor: Change the background color using Tailwind classes
 */

interface HeroProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage?: string;
  backgroundColor?: string;
}

export default function Hero({
  headline,
  subheadline,
  ctaText,
  ctaLink,
  backgroundImage,
  backgroundColor = 'bg-gradient-to-r from-green-700 to-blue-700'
}: HeroProps) {
  return (
    <section
      className={`relative min-h-screen flex items-center justify-center ${backgroundColor}`}
      style={backgroundImage ? {
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      } : {}}
    >
      {/* Overlay for better text readability when using background images */}
      {backgroundImage && (
        <div className="absolute inset-0 bg-black/50" />
      )}

      {/* Content Container - keeps content centered and readable */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center text-white">

        {/* Main Headline - adjust text size in className */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          {headline}
        </h1>

        {/* Subheadline - adjust text size and spacing */}
        <p className="text-xl md:text-2xl mb-10 text-gray-100 max-w-3xl mx-auto">
          {subheadline}
        </p>

        {/* CTA Button - customize colors, size, and hover effects */}
        <a
          href={ctaLink}
          className="inline-block bg-white text-green-700 font-semibold px-8 py-4 rounded-lg text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl"
        >
          {ctaText}
        </a>
      </div>
    </section>
  );
}
