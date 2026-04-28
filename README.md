# Legal-Bridge — Figma to Next.js scaffold

This branch (feat/figma-integration) contains an initial Next.js + TypeScript + Tailwind scaffold based on the Figma design you provided.

How to run locally:

1. Clone the repo and switch to the branch:

   git clone git@github.com:ematex32/Legal-Bridge.git
   cd Legal-Bridge
   git fetch origin feat/figma-integration
   git checkout feat/figma-integration

2. Install dependencies:

   npm install

3. Run the dev server:

   npm run dev

What I implemented in this commit:

- Next.js App Router scaffold (TypeScript)
- Tailwind + PostCSS config
- Basic Header and Hero components matching the Figma layout structure
- Global styles and design token placeholders

Next steps I will take on this branch:

- Inspect your Figma file, extract exact colors, typography, spacing and export assets (SVGs/images)
- Implement the remaining sections (features, cards, footer) and responsive behavior
- Add design-tokens file and small component library (Button, Card, Icon)
- Open a PR with screenshots and notes

If you want me to proceed now, I'll extract assets from the Figma file and continue implementing the exact layout.
