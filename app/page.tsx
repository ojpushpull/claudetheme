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
      icon: '🐀',
      title: 'Rodent Control & Removal',
      description: 'Expert elimination of rats and mice throughout NYC. We use proven methods to remove infestations and prevent future invasions in your home or business.'
    },
    {
      icon: '🛏️',
      title: 'Bed Bug Treatments',
      description: 'Comprehensive bed bug extermination using heat treatments and chemical solutions. We guarantee complete elimination of all life stages.'
    },
    {
      icon: '🪳',
      title: 'Cockroach Extermination',
      description: 'Safe and effective cockroach removal for residential and commercial properties. Fast-acting treatments that target nests and entry points.'
    },
    {
      icon: '🐜',
      title: 'Ant & Insect Control',
      description: 'Professional solutions for ants, spiders, wasps, and other insects. Eco-friendly options available for families with children and pets.'
    },
    {
      icon: '🏢',
      title: 'Commercial Services',
      description: 'Customized pest management for restaurants, offices, and retail spaces. Regular inspections and treatments to maintain health code compliance.'
    },
    {
      icon: '🛡️',
      title: 'Prevention Plans',
      description: 'Year-round protection with scheduled maintenance visits. Stop pests before they become a problem with our proactive prevention programs.'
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
      name: 'phone',
      label: 'Phone Number',
      type: 'tel' as const,
      placeholder: '(555) 123-4567',
      required: true
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email' as const,
      placeholder: 'john@example.com',
      required: false
    },
    {
      name: 'address',
      label: 'Address / Borough',
      type: 'text' as const,
      placeholder: 'Manhattan, Brooklyn, Queens, Bronx, or Staten Island',
      required: true
    },
    {
      name: 'pest_type',
      label: 'Type of Pest Problem',
      type: 'text' as const,
      placeholder: 'Rodents, Bed Bugs, Cockroaches, Ants, etc.',
      required: true
    },
    {
      name: 'message',
      label: 'Additional Details',
      type: 'textarea' as const,
      placeholder: 'Please describe your pest problem and urgency level...',
      required: false
    }
  ];

  // FOOTER LINKS - Add your footer navigation
  const footerLinks = [
    { label: 'Services', href: '#services' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '#lead-form' },
    { label: 'Reviews', href: '/reviews' },
    { label: 'Privacy Policy', href: '/privacy' }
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
        headline="NYC's Trusted Pest Control Experts"
        subheadline="Professional pest elimination for homes and businesses across all five boroughs. Licensed, insured, and available 24/7 for emergency service."
        ctaText="Get Free Inspection"
        ctaLink="#lead-form"
        backgroundColor="bg-gradient-to-r from-green-700 to-blue-700"
        // Optional: Add background image
        // backgroundImage="/hero-bg.jpg"
      />

      {/*
        FEATURES SECTION
        Showcase your key benefits or features
        Customize: title, subtitle, features array, number of columns
      */}
      <Features
        title="Complete Pest Control Solutions"
        subtitle="Protecting NYC homes and businesses from unwanted pests for over 20 years. Fast, effective, and guaranteed results."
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
        headline="Licensed & Insured NYC Exterminators"
        subheadline="Same-day service available • 24/7 emergency response • Serving all five boroughs • 100% satisfaction guarantee"
        buttonText="Call Now: (555) NYC-PEST"
        buttonLink="#lead-form"
        backgroundColor="bg-green-700"
        textColor="text-white"
        buttonBackgroundColor="bg-white"
        buttonTextColor="text-green-700"
      />

      {/*
        LEAD FORM SECTION
        Capture visitor information
        Customize: title, subtitle, form fields, submit button text
        Connect to your backend in LeadForm.tsx
      */}
      <LeadForm
        title="Schedule Your Free Inspection"
        subtitle="Fast response across Manhattan, Brooklyn, Queens, Bronx, and Staten Island. We'll contact you within 2 hours during business hours."
        fields={formFields}
        submitButtonText="Request Free Inspection"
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
        companyName="Charlie's Pest Control"
        links={footerLinks}
        backgroundColor="bg-gray-900"
        textColor="text-gray-300"
      />
    </main>
  );
}
