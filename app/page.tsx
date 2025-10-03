/**
 * MAIN LANDING PAGE
 *
 * This is your home page that combines all components into a complete lead capture website.
 *
 * HOW TO CUSTOMIZE THIS PAGE:
 * 1. Edit the content in the sections below (headlines, text, features, etc.)
 * 2. Rearrange components by moving their JSX code
 * 3. Remove components you don't need
 * 4. Add new sections by creating new components in /components
 *
 * STRUCTURE:
 * - Hero: Top section with main headline and CTA
 * - Features: Grid of benefits/features
 * - CTA: Call-to-action section
 * - LeadForm: Form to capture leads
 * - Footer: Bottom section with links
 */

import Hero from '@/components/Hero';
import Features from '@/components/Features';
import CTA from '@/components/CTA';
import LeadForm from '@/components/LeadForm';
import Footer from '@/components/Footer';

export default function Home() {
  // ============================================
  // CUSTOMIZE YOUR CONTENT BELOW
  // ============================================

  // FEATURES DATA - Add, remove, or edit features
  const features = [
    {
      icon: '🚀',
      title: 'Fast Setup',
      description: 'Get your landing page up and running in minutes with our pre-built components and clear documentation.'
    },
    {
      icon: '🎨',
      title: 'Fully Customizable',
      description: 'Every color, font, and layout can be easily adjusted to match your brand identity perfectly.'
    },
    {
      icon: '📱',
      title: 'Mobile Responsive',
      description: 'Looks great on all devices - from smartphones to desktop computers, ensuring the best user experience.'
    },
    {
      icon: '⚡',
      title: 'High Performance',
      description: 'Built with Next.js and optimized for speed, your site will load fast and rank well in search engines.'
    },
    {
      icon: '🔒',
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security and reliability to protect your leads and maintain your reputation.'
    },
    {
      icon: '📊',
      title: 'Easy Integration',
      description: 'Connect with your favorite tools and services - CRM, email marketing, analytics, and more.'
    }
  ];

  // FORM FIELDS DATA - Customize what information you collect
  const formFields = [
    {
      name: 'name',
      label: 'Full Name',
      type: 'text' as const,
      placeholder: 'John Doe',
      required: true
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email' as const,
      placeholder: 'john@example.com',
      required: true
    },
    {
      name: 'phone',
      label: 'Phone Number',
      type: 'tel' as const,
      placeholder: '(555) 123-4567',
      required: false
    },
    {
      name: 'message',
      label: 'Message',
      type: 'textarea' as const,
      placeholder: 'Tell us about your project...',
      required: false
    }
  ];

  // FOOTER LINKS - Add your footer navigation
  const footerLinks = [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Contact', href: '#lead-form' }
  ];

  // ============================================
  // PAGE STRUCTURE
  // ============================================

  return (
    <main>
      {/*
        HERO SECTION
        First thing visitors see - make it compelling!
        Customize: headline, subheadline, button text, colors
      */}
      <Hero
        headline="Build Beautiful Landing Pages in Minutes"
        subheadline="A customizable Next.js theme designed for high-converting lead capture websites. No coding required to get started."
        ctaText="Get Started Free"
        ctaLink="#lead-form"
        backgroundColor="bg-gradient-to-r from-blue-600 to-purple-600"
        // Optional: Add background image
        // backgroundImage="/hero-bg.jpg"
      />

      {/*
        FEATURES SECTION
        Showcase your key benefits or features
        Customize: title, subtitle, features array, number of columns
      */}
      <Features
        title="Everything You Need to Succeed"
        subtitle="Powerful features designed to help you capture more leads and grow your business"
        features={features}
        columns={3}
        backgroundColor="bg-gray-50"
      />

      {/*
        CTA SECTION
        Encourage action before the form
        Customize: headline, subheadline, button text, colors
      */}
      <CTA
        headline="Ready to Get Started?"
        subheadline="Join thousands of businesses already using our platform"
        buttonText="Start Your Free Trial"
        buttonLink="#lead-form"
        backgroundColor="bg-blue-600"
        textColor="text-white"
        buttonBackgroundColor="bg-white"
        buttonTextColor="text-blue-600"
      />

      {/*
        LEAD FORM SECTION
        Capture visitor information
        Customize: title, subtitle, form fields, submit button text
        Connect to your backend in LeadForm.tsx
      */}
      <LeadForm
        title="Let's Talk"
        subtitle="Fill out the form below and we'll get back to you within 24 hours"
        fields={formFields}
        submitButtonText="Send Message"
        backgroundColor="bg-white"
        // Optional: Add custom submit handler
        // onSubmit={async (data) => {
        //   await fetch('/api/leads', {
        //     method: 'POST',
        //     body: JSON.stringify(data)
        //   });
        // }}
      />

      {/*
        FOOTER SECTION
        Bottom of the page with links and copyright
        Customize: company name, links, colors
      */}
      <Footer
        companyName="Your Company"
        links={footerLinks}
        backgroundColor="bg-gray-900"
        textColor="text-gray-300"
      />
    </main>
  );
}
