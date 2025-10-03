/**
 * THEME CONFIGURATION FILE
 *
 * This central configuration file makes it easy to customize your entire site from one location.
 * Instead of editing multiple files, change your brand colors, fonts, and content here.
 *
 * HOW TO USE:
 * 1. Update the values below to match your brand
 * 2. Import this config in your components as needed
 * 3. Use the ThemeProvider wrapper (optional) for global access
 *
 * QUICK START:
 * - Change brandColors to your company colors
 * - Update companyInfo with your details
 * - Customize defaultContent for your landing page
 */

export const themeConfig = {
  /**
   * BRAND COLORS
   * These colors are used throughout the site.
   * They map to your Tailwind config for consistency.
   */
  brandColors: {
    primary: '#3b82f6',      // Main brand color (blue)
    secondary: '#a855f7',    // Secondary brand color (purple)
    accent: '#ef4444',       // Accent color for highlights (red)
    success: '#10b981',      // Success messages (green)
    warning: '#f59e0b',      // Warnings (amber)
    error: '#ef4444',        // Error messages (red)
    background: '#ffffff',   // Main background
    text: '#1f2937',         // Primary text color
  },

  /**
   * TYPOGRAPHY
   * Font families and sizes
   */
  typography: {
    fontFamily: {
      heading: 'system-ui, -apple-system, sans-serif',
      body: 'system-ui, -apple-system, sans-serif',
      mono: 'ui-monospace, monospace',
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
    },
  },

  /**
   * COMPANY INFORMATION
   * Your business details
   */
  companyInfo: {
    name: 'Your Company',
    tagline: 'Your Tagline Here',
    email: 'contact@yourcompany.com',
    phone: '(555) 123-4567',
    address: '123 Main St, City, State 12345',
    social: {
      facebook: 'https://facebook.com/yourcompany',
      twitter: 'https://twitter.com/yourcompany',
      linkedin: 'https://linkedin.com/company/yourcompany',
      instagram: 'https://instagram.com/yourcompany',
    },
  },

  /**
   * DEFAULT PAGE CONTENT
   * Content for the main landing page
   * You can override these in individual pages
   */
  defaultContent: {
    hero: {
      headline: 'Build Beautiful Landing Pages in Minutes',
      subheadline: 'A customizable Next.js theme designed for high-converting lead capture websites. No coding required to get started.',
      ctaText: 'Get Started Free',
      ctaLink: '#lead-form',
      backgroundImage: '', // Optional: '/hero-bg.jpg'
    },

    features: {
      title: 'Everything You Need to Succeed',
      subtitle: 'Powerful features designed to help you capture more leads and grow your business',
      items: [
        {
          icon: '🚀',
          title: 'Fast Setup',
          description: 'Get your landing page up and running in minutes with our pre-built components and clear documentation.',
        },
        {
          icon: '🎨',
          title: 'Fully Customizable',
          description: 'Every color, font, and layout can be easily adjusted to match your brand identity perfectly.',
        },
        {
          icon: '📱',
          title: 'Mobile Responsive',
          description: 'Looks great on all devices - from smartphones to desktop computers, ensuring the best user experience.',
        },
      ],
    },

    cta: {
      headline: 'Ready to Get Started?',
      subheadline: 'Join thousands of businesses already using our platform',
      buttonText: 'Start Your Free Trial',
      buttonLink: '#lead-form',
    },

    form: {
      title: "Let's Talk",
      subtitle: "Fill out the form below and we'll get back to you within 24 hours",
      submitButtonText: 'Send Message',
      fields: [
        {
          name: 'name',
          label: 'Full Name',
          type: 'text' as const,
          placeholder: 'John Doe',
          required: true,
        },
        {
          name: 'email',
          label: 'Email Address',
          type: 'email' as const,
          placeholder: 'john@example.com',
          required: true,
        },
        {
          name: 'phone',
          label: 'Phone Number',
          type: 'tel' as const,
          placeholder: '(555) 123-4567',
          required: false,
        },
        {
          name: 'message',
          label: 'Message',
          type: 'textarea' as const,
          placeholder: 'Tell us about your project...',
          required: false,
        },
      ],
    },
  },

  /**
   * SEO DEFAULTS
   * Default meta tags for SEO
   */
  seo: {
    title: 'Your Company - Tagline Here',
    description: 'Your company description for search engines and social media.',
    keywords: 'landing page, lead capture, nextjs, typescript, tailwind',
    ogImage: '/og-image.jpg', // Open Graph image for social sharing
  },

  /**
   * LAYOUT SETTINGS
   * Global layout configurations
   */
  layout: {
    maxWidth: '1280px',           // Max content width
    containerPadding: '1.5rem',   // Default padding
    sectionSpacing: '5rem',       // Space between sections
  },

  /**
   * ANIMATION SETTINGS
   * Control transitions and animations
   */
  animations: {
    transitionDuration: '300ms',
    transitionTiming: 'ease-in-out',
    hoverScale: 1.05,
  },
};

// Type export for TypeScript support
export type ThemeConfig = typeof themeConfig;

export default themeConfig;
