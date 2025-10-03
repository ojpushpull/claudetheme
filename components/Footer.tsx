/**
 * FOOTER COMPONENT
 *
 * The bottom section of your page with links and company info.
 *
 * HOW TO CUSTOMIZE:
 * - companyName: Your company/brand name
 * - links: Array of footer links
 * - socialLinks: Social media links (optional)
 * - backgroundColor: Footer background color
 * - textColor: Footer text color
 *
 * TO ADD SOCIAL LINKS:
 * Uncomment the social links section and add your URLs.
 */

interface FooterLink {
  label: string;
  href: string;
}

interface FooterProps {
  companyName: string;
  links?: FooterLink[];
  backgroundColor?: string;
  textColor?: string;
}

export default function Footer({
  companyName,
  links = [],
  backgroundColor = 'bg-gray-900',
  textColor = 'text-gray-300'
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`${backgroundColor} ${textColor} py-12`}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Footer Links - remove this section if not needed */}
        {links.length > 0 && (
          <div className="flex flex-wrap justify-center gap-8 mb-8">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="hover:text-white transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}

        {/* Social Links - Uncomment and customize as needed */}
        {/* <div className="flex justify-center gap-6 mb-8">
          <a href="https://facebook.com" className="hover:text-white transition-colors">
            Facebook
          </a>
          <a href="https://twitter.com" className="hover:text-white transition-colors">
            Twitter
          </a>
          <a href="https://linkedin.com" className="hover:text-white transition-colors">
            LinkedIn
          </a>
        </div> */}

        {/* Copyright - automatically updates year */}
        <div className="text-center border-t border-gray-700 pt-8">
          <p>
            © {currentYear} {companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
