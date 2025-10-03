# Lead Capture Landing Page Theme

A modern, customizable Next.js TypeScript theme with Tailwind CSS, specifically designed for building high-converting lead capture websites.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site.

### 3. Build for Production
```bash
npm run build
npm start
```

## 📁 Project Structure

```
claudetheme/
├── app/
│   ├── page.tsx              # Main landing page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── Hero.tsx              # Hero section component
│   ├── Features.tsx          # Features grid component
│   ├── CTA.tsx               # Call-to-action component
│   ├── LeadForm.tsx          # Lead capture form
│   └── Footer.tsx            # Footer component
├── tailwind.config.ts        # Tailwind CSS configuration
└── theme.config.ts           # Central theme configuration
```

## 🎨 How to Customize

### Option 1: Using theme.config.ts (Recommended)
Edit `theme.config.ts` to change colors, content, and settings in one place:

```typescript
export const themeConfig = {
  brandColors: {
    primary: '#3b82f6',    // Your brand color
    secondary: '#a855f7',  // Secondary color
    // ...
  },
  companyInfo: {
    name: 'Your Company',
    email: 'contact@yourcompany.com',
    // ...
  },
  // ...
};
```

### Option 2: Direct Component Editing
Edit `app/page.tsx` to customize page content:

```typescript
<Hero
  headline="Your Custom Headline"
  subheadline="Your custom subheadline"
  ctaText="Your CTA Button"
  ctaLink="#lead-form"
/>
```

### Option 3: Tailwind Configuration
Edit `tailwind.config.ts` to customize colors, fonts, and more:

```typescript
colors: {
  primary: {
    500: '#3b82f6',  // Main primary color
    // ...
  },
  // ...
}
```

## 🧩 Components

### Hero Component
The top section with headline and CTA button.

**Props:**
- `headline` - Main headline text
- `subheadline` - Supporting text
- `ctaText` - Button text
- `ctaLink` - Button link (use "#lead-form" for form)
- `backgroundImage` - Optional background image URL
- `backgroundColor` - Tailwind background color class

### Features Component
Grid layout for features/benefits.

**Props:**
- `title` - Section title
- `subtitle` - Section subtitle
- `features` - Array of feature objects
- `columns` - Number of columns (2, 3, or 4)
- `backgroundColor` - Tailwind background color class

### CTA Component
Call-to-action section.

**Props:**
- `headline` - CTA headline
- `subheadline` - CTA subheadline
- `buttonText` - Button text
- `buttonLink` - Button link
- `backgroundColor` - Section background color
- `buttonBackgroundColor` - Button background color

### LeadForm Component
Customizable form to capture leads.

**Props:**
- `title` - Form section title
- `subtitle` - Form subtitle
- `fields` - Array of form fields
- `submitButtonText` - Submit button text
- `onSubmit` - Optional custom submit handler

**To connect to your backend:**
Edit the `handleSubmit` function in `components/LeadForm.tsx`:

```typescript
// Replace console.log with your API call
await fetch('/api/leads', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
});
```

### Footer Component
Bottom section with links and copyright.

**Props:**
- `companyName` - Your company name
- `links` - Array of footer links
- `backgroundColor` - Footer background color
- `textColor` - Footer text color

## 🎯 Common Customizations

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    500: '#your-color-here',
  }
}
```

### Add/Remove Features
Edit the `features` array in `app/page.tsx`:
```typescript
const features = [
  {
    icon: '🚀',
    title: 'Your Feature',
    description: 'Your description'
  },
  // Add more features...
];
```

### Customize Form Fields
Edit the `formFields` array in `app/page.tsx`:
```typescript
const formFields = [
  {
    name: 'company',
    label: 'Company Name',
    type: 'text',
    placeholder: 'Acme Inc.',
    required: true
  },
  // Add more fields...
];
```

### Change Layout Order
Rearrange components in `app/page.tsx`:
```typescript
return (
  <main>
    <Hero {...} />
    <CTA {...} />      {/* Moved CTA before Features */}
    <Features {...} />
    <LeadForm {...} />
    <Footer {...} />
  </main>
);
```

## 📱 Responsive Design

All components are fully responsive and work on:
- Mobile phones (< 640px)
- Tablets (640px - 1024px)
- Desktops (> 1024px)

Tailwind breakpoints:
- `sm:` - 640px and up
- `md:` - 768px and up
- `lg:` - 1024px and up
- `xl:` - 1280px and up

## 🔗 Integrations

### Email Service (e.g., SendGrid, Mailgun)
Add API route in `app/api/leads/route.ts`:
```typescript
export async function POST(request: Request) {
  const data = await request.json();
  // Send email or store in database
  return Response.json({ success: true });
}
```

### CRM Integration (e.g., HubSpot, Salesforce)
Use the `onSubmit` prop in LeadForm:
```typescript
<LeadForm
  onSubmit={async (data) => {
    await fetch('https://api.yourcrm.com/leads', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }}
/>
```

### Analytics (Google Analytics, Mixpanel)
Add tracking code in `app/layout.tsx`.

## 📦 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload .next folder to Netlify
```

### Deploy to Your Server
```bash
npm run build
npm start
```

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Emoji (easily replaceable with React Icons)

## 📝 License

MIT License - feel free to use for personal and commercial projects.

## 🤝 Support

For issues or questions, please open an issue on GitHub or contact support.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
