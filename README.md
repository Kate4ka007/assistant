# English Assistant

English Assistant is a Next.js chat app for practicing English:
- conversational tutor responses via OpenRouter
- soft grammar correction guidance
- optional text-to-speech playback via Speechify
- inline formatting in assistant messages (`*italic*`, `**bold**`, `***bold+italic***`, escaped `\*`)

## Tech Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- OpenAI SDK (configured for OpenRouter)
- Speechify API client

## Requirements

- Node.js 20+ (recommended)
- npm
- OpenRouter API key
- Speechify token (optional, only for audio playback)

## Environment Variables

Create `.env.local` in the project root:

```env
OPEN_ROUTER=your_openrouter_api_key
NEXT_PUBLIC_SPEECHIFY_TOKEN=your_speechify_token
```

Notes:
- `OPEN_ROUTER` is used by `app/api/chat/route.ts`.
- `NEXT_PUBLIC_SPEECHIFY_TOKEN` is read on the client for TTS.
- If Speechify token is missing, text chat still works; audio playback is disabled.

## Install and Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` - start development server
- `npm run build` - build for production
- `npm run start` - run production server
- `npm run lint` - run ESLint

## Project Structure

```text
app/
  api/chat/
    route.ts             # OpenRouter chat endpoint
    prompts.ts           # System and helper prompts
  components/chat/
    ChatHeader.tsx
    ChatMessages.tsx
    ChatInput.tsx
    AudioToggle.tsx
  hooks/
    useChat.ts           # Main chat/composable logic
    useSpeechifyTTS.ts   # Speechify playback logic
  types/
    chat.ts
  utils/
    renderInlineMarkup.tsx
  page.tsx               # Chat page composition
```

## Behavior

- `Enter` sends a message, `Shift+Enter` adds a new line.
- Assistant messages can be auto-played when audio is enabled.
- Audio can be toggled from the top-right corner; preference is saved in `localStorage`.
- Replay plays the most recent generated audio clip.

## Troubleshooting

- `500` from `/api/chat`: verify `OPEN_ROUTER` key and account limits.
- No audio: verify `NEXT_PUBLIC_SPEECHIFY_TOKEN` and browser autoplay permissions.
- Empty model reply: check OpenRouter model availability and server logs.
