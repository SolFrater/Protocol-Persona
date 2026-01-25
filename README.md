# Protocol Persona

**Decode your team's cognitive protocol**

AI-powered psychological profiling platform for Web3 teams. Understand team dynamics, optimize collaboration, and build stronger crypto/blockchain organizations.

## Features

- **HEXACO Personality Assessment** - Scientific personality profiling
- **Behavioral Styles Analysis** - Work style and communication patterns
- **Role-Specific Insights** - Tailored analysis for Web3 roles
- **Multi-Language Support** - PT, ES, EN, AR, FR, DE
- **AI-Powered Reports** - Comprehensive personality reports via Claude AI

## Roles Supported

- Developer (Smart contracts & dApps)
- Security Auditor
- AI/Web3 Engineer
- Project/Programme Manager
- Community Manager
- Marketing/Growth Specialist
- Legal/Compliance Officer
- Product Manager
- KOL (Key Opinion Leader)
- Content Creator
- Writer/Copywriter

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Backend**: Vercel Serverless Functions
- **AI**: Claude 3.5 Haiku (Anthropic)
- **Auth**: Supabase
- **Styling**: Tailwind CSS

## Setup

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Add your ANTHROPIC_API_KEY to .env

# Run development server
npm run dev

# Run with API routes (recommended)
npm run dev:api
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `ANTHROPIC_API_KEY` | Claude API key (required, NO VITE_ prefix) |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key |

## Deployment

Deploy to Vercel:
```bash
vercel
```

## License

MIT
