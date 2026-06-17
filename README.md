# Bhanu Tex — Website

🔗 **Live site: [bhanutex.com](https://bhanutex.com/)**

Marketing website for **Bhanu Tex**, a wholesale manufacturer of sustainable textile bags (organic cotton, recycled cotton, hemp, jute and non-woven fabric) with custom branding for B2B clients worldwide.

The site showcases the company's story, product range and manufacturing capability, and lets prospective buyers send inquiries directly from the browser.

## Tech stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui** (Radix UI primitives)
- **Framer Motion** for animation
- **React Router** for routing
- **React Hook Form** + **Zod** for form handling and validation
- **EmailJS** for the contact form (sends inquiries without a backend)
- Deployed via **Firebase Hosting**

## Getting started

Requires [Node.js](https://nodejs.org/) 18+.

```sh
# Install dependencies
npm install

# Start the dev server (http://localhost:8080)
npm run dev
```

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Environment variables

The contact form uses EmailJS. Create a `.env` file in the project root with:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## Project structure

```
src/
  components/
    sections/   Page sections (Hero, Story, Products, Manufacturing, Mission, Contact)
    ui/         shadcn/ui components
  pages/        Index, Customize, NotFound
  assets/       Logos and product/gallery images
```

## Deployment

```sh
npm run build
firebase deploy
```
