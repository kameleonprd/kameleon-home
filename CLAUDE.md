# Kameleon Home

Public landing page for Kameleon PRD Assistant.

## Tech Stack

| Component | Technology |
|-----------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Hosting | AWS Amplify |

## Project Structure

```
kameleon-home/
├── src/
│   ├── app/
│   │   ├── page.tsx             # Landing page
│   │   ├── pricing/page.tsx     # Pricing page
│   │   ├── features/page.tsx    # Features page
│   │   ├── layout.tsx           # Root layout
│   │   └── globals.css          # Global styles
│   └── components/              # Reusable components
└── public/                      # Static assets
```

## Commands

```bash
# Install dependencies
npm install

# Development (runs on port 3001)
npm run dev

# Build
npm run build

# Start production
npm start

# Lint
npm run lint
```

## Routes

| Route | Description |
|-------|-------------|
| / | Landing page |
| /pricing | Pricing plans |
| /features | Features overview |
| /login | Redirect to dashboard |
| /register | Signup page |
| /terms | Terms of service |
| /privacy | Privacy policy |

## Deployment

Deployed via AWS Amplify with branch-based environments:
- `dev` branch → dev.kameleon.com
- `main` branch → kameleon.com
