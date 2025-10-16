/**
 * LEAD FORM COMPONENT
 *
 * A customizable form to capture lead information.
 *
 * HOW TO CUSTOMIZE:
 * - title: Form section title
 * - subtitle: Supporting text above the form
 * - fields: Array of form fields (name, email, phone, etc.)
 * - submitButtonText: Text on the submit button
 * - backgroundColor: Section background color
 * - onSubmit: Function to handle form submission (connect to your backend/API)
 *
 * TO ADD/REMOVE FIELDS:
 * Edit the fields array to include the inputs you need.
 * Supported types: text, email, tel, textarea
 *
 * TO CONNECT TO YOUR BACKEND:
 * Replace the handleSubmit function with your API call or form service.
 */

'use client';

import { useState } from 'react';

interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea';
  placeholder: string;
  required?: boolean;
}

interface LeadFormProps {
  title: string;
  subtitle?: string;
  fields: FormField[];
  submitButtonText?: string;
  backgroundColor?: string;
  onSubmit?: (data: Record<string, string>) => Promise<void>;
}

export default function LeadForm({
  title,
  subtitle,
  fields,
  submitButtonText = 'Submit',
  backgroundColor = 'bg-white',
  onSubmit
}: LeadFormProps) {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      if (onSubmit) {
        // Use custom submit handler if provided
        await onSubmit(formData);
      } else {
        // Default behavior - log to console
        // REPLACE THIS with your actual form handling (API call, email service, etc.)
        console.log('Form submitted:', formData);

        // Example: Send to your API
        // await fetch('/api/leads', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(formData)
        // });
      }

      setSubmitMessage('Thank you! We\'ll be in touch soon.');
      setFormData({}); // Clear form
    } catch (error) {
      setSubmitMessage('Something went wrong. Please try again.');
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Update form data as user types
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="lead-form" className={`py-20 ${backgroundColor}`}>
      <div className="max-w-3xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xl text-gray-600">
              {subtitle}
            </p>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {fields.map((field) => (
            <div key={field.name}>
              {/* Field Label */}
              <label
                htmlFor={field.name}
                className="block text-gray-700 font-medium mb-2"
              >
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>

              {/* Input Field - adjust styling here */}
              {field.type === 'textarea' ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  value={formData[field.name] || ''}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  required={field.required}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition"
                />
              ) : (
                <input
                  type={field.type}
                  id={field.name}
                  name={field.name}
                  value={formData[field.name] || ''}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  required={field.required}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition"
                />
              )}
            </div>
          ))}

          {/* Submit Button - customize colors and hover effects */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-green-700 text-white font-semibold px-8 py-4 rounded-lg text-lg hover:bg-green-800 transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : submitButtonText}
          </button>

          {/* Success/Error Message */}
          {submitMessage && (
            <p className={`text-center font-medium ${
              submitMessage.includes('wrong') ? 'text-red-600' : 'text-green-600'
            }`}>
              {submitMessage}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
