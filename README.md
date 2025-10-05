# Musify — AI Music Blueprint Studio

Visit the app here: https://musify-1qsl7xtd5-vans-projects-e37cab04.vercel.app/

Musify is a web experience where musicians, producers, and creative technologists can sketch bold music concepts with help from Google's Gemini. Describe the mood, sonic palette, and the story you want to tell; Musify returns a full creative deck with playlist seeds, lyric fragments, staging ideas, and next experiments.

## ✨ Features
- Gemini-powered blueprint that blends music, visuals, and live experience ideas.
- Beautiful, responsive interface with ambient gradients and glassmorphism touches.
- Quick suggestion chips to iterate on moods, instrumentation, and narratives.
- Server-side API route that enforces a structured JSON response from Gemini for reliable UI rendering.

## 🛠️ Stack
- [Next.js 15 (App Router)](https://nextjs.org/)
- [React 19](https://react.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Google Gemini API](https://ai.google.dev/)
- TypeScript throughout

## ⚙️ Setup
1. Install dependencies (already done if you ran `create-next-app`):
   ```bash
   npm install
   ```
2. Copy the example environment file and add your Gemini API key:
   ```bash
   cp .env.local.example .env.local
   ```
   Update the value of `GEMINI_API_KEY` with a key from [Google AI Studio](https://aistudio.google.com/app/apikey).
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Visit [http://localhost:3000](http://localhost:3000) and start composing.

## 📁 Key Files
- `src/app/page.tsx` — Creative workspace UI and client-side logic.
- `src/app/api/generate/route.ts` — API route calling Gemini and returning structured blueprints.
- `src/lib/gemini.ts` — Gemini client configuration and schema definition.
- `src/types/creative.ts` — Shared type for creative blueprint responses.

## 💡 Prompting Tips
- Pair unlikely instruments or genres to nudge Gemini toward fresh ideas.
- Describe how the audience should feel at each moment; mention sensory cues (light, visuals, touch).
- Ask for collaborators (visual artists, technologists, choreographers) to broaden the blueprint.
- Iterate quickly—finish one run, tweak a field or add a new constraint, and run again.
<!-- 
## 🚀 Deploy
When you're ready to ship, run a production build and deploy to your preferred hosting provider (Vercel recommended):
```bash
npm run build
npm run start
``` -->

Enjoy crafting futuristic music experiences with Musify!
