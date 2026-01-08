# Next.js Project

A modern React application built with Next.js, Tailwind CSS, and shadcn/ui components.

## Features

- ⚡ Next.js 14 with App Router
- 🎨 Tailwind CSS for styling
- 🧩 shadcn/ui components
- 🎯 Lucide React icons
- 📱 Responsive design
- 🔒 Legal pages (Terms, Privacy, Cookies)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── legal/
│   │   ├── terms/page.tsx
│   │   ├── cookies/page.tsx
│   │   └── privacy/page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   └── ui/
│       ├── button.tsx
│       └── card.tsx
└── lib/
    └── utils.ts
```

## Legal Pages

The project includes three legal pages:

- `/legal/terms` - Terms of Service
- `/legal/privacy` - Privacy Policy
- `/legal/cookies` - Cookie Policy

## Technologies Used

- **Next.js** - React framework
- **React** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Re-usable components
- **Lucide React** - Icon library
- **TypeScript** - Type safety