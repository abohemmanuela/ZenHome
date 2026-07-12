# ZenHome Chatbot

A customer-facing chatbot prototype built for [ZenHome](https://zenhome.co) — a home repair, renovation, and maintenance company serving Rhode Island and Massachusetts. The chatbot helps homeowners explore ZenHome's services, understand how the company works, and get guided toward booking, all in plain, non-technical language, without needing to dig through the website themselves. It's built with Next.js, TypeScript, and Tailwind CSS, and uses the Vercel AI SDK with Vercel's AI Gateway to power real, streaming responses from Claude, grounded in ZenHome's actual service catalog, pricing, and contact information so it never invents information beyond what's provided. This project was built as a fast, functional prototype — prioritizing speed and learning over polish — as part of an Ember Fellowship placement at ZenHome.
 
**Live demo:** [zen-home-aboh.vercel.app](https://zen-home-aboh.vercel.app/)

---
 
## Features
 
- **Full-screen chat interface**, responsive across desktop and mobile
- **Real AI responses** via Claude (Claude Sonnet 5), streamed token-by-token
- **Grounded in real ZenHome content** — services, pricing, service area, contact info, and trust signals — via a system prompt built directly from a structured content file, so the bot only answers from verified information
- **Category-based service browsing** (Exterior, Interior, Systems, Grounds, Property Services), matching the structure of ZenHome's actual services page
- **Quick-reply starter questions** for the most common things a customer would want to know
- **Graceful failure handling** — if the AI call fails for any reason, the bot falls back to a friendly message with ZenHome's phone number (401-407-5678) rather than breaking
- **Basic typo tolerance** and conversation memory for natural follow-up questions

## Tech Stack
 
- [Next.js](https://nextjs.org/) (App Router) + [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Vercel AI SDK](https://sdk.vercel.ai/) (`ai`, `@ai-sdk/gateway`, `@ai-sdk/react`)
- [Vercel AI Gateway](https://vercel.com/docs/ai-gateway) — routes requests to Claude without requiring a separately managed provider API key in production
- Deployed on [Vercel](https://vercel.com/), auto-deploying from `main`
## Project Structure
 
```
zenhome-chatbot/
├── app/
│   ├── api/chat/route.ts     # Streaming API endpoint (Vercel AI Gateway + Claude)
│   ├── page.tsx              # Renders the chat widget as the full page
│   └── ChatWidget.tsx        # Main chat UI component
├── lib/
│   ├── content.ts            # Source of truth for all ZenHome content (services, pricing, contact info, etc.)
│   ├── system-prompt.ts      # Builds the AI system prompt from content.ts
│   └── resolve-claude-model.ts  # Resolves the current Claude model via the AI Gateway
└── ...
```

## Testing
 
A full testing plan covering core functionality, booking guidance, edge cases, failure handling, hallucination checks, security/abuse attempts, and conversation flow is maintained separately (see `ZenHome Chatbot Testing Plan.md`).
 
## Known Limitations
 
- Content (services, pricing, contact info) is currently maintained in a static file rather than pulled live from ZenHome's actual systems
- Accessibility (screen readers, keyboard navigation, and broader accommodation needs) has not yet been fully audited
