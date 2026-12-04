# eventsisus

An India-first event planning platform: describe an event in a sentence and get an indicative cost sheet, a plan and the right partners.

Operated by Matrix 360 Pvt Ltd. Matrix Events is a separately operated division and the founding planning provider; it gets no preference in search or routing.

## Run it

```
npm install
cp .env.example .env.local   # optional: OpenAI, Supabase, WhatsApp
npm run dev
```

## What is where
- `src/data`: event types and guides, places and destination write-ups, cost model, talent fee bands, audiences, planning documents
- `src/lib/parse.ts`: turns a sentence into a brief
- `src/lib/estimate.ts`: turns a brief into a line-by-line indicative cost sheet
- `src/lib/assistant.ts`: the built-in events engine, and grounding for OpenAI when a key is set
- `src/app/api`: assistant, enquiry, lead, partner and callback endpoints
- `supabase/migrations`: database schema with RLS
- `OPEN_QUESTIONS.md`: decisions needed before launch
- `docs/revenue-model.md`: how the platform earns
