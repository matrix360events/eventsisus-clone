# eventsisus: open questions and assumptions

Decisions the preview makes with a sensible default. Each needs a yes, a change or a number before launch.

## Needs a decision
1. **Minimum planning fee.** The site says "15 to 20% of managed spend, with a minimum fee" but shows no amount. What is the minimum?
2. **Partner fee triggers.** Commission ranges are shown as indicative minimums "set in your partner agreement". When does each fee apply (on booking, on event completion, on payment received)?
3. **Emergency helpline.** The emergency desk is a callback form that sends a WhatsApp alert. Is there a phone number to publish, and who is on call?
4. **Brand name.** eventsisus is treated as a working name. The footer says the brand may change before launch; remove that line once confirmed.
5. **Verified partner listings.** The directory shows categories only; Matrix Events is the only named provider. Which partners are ready to go live first?
6. **Territory partner terms.** Shown as "a share of platform revenue from your territory, set out in the territory agreement". Percentage and exclusivity?
7. **Matrix Events wording.** Disclosed as "a separately operated division of Matrix 360 Pvt Ltd, which operates eventsisus; founding planning provider; no preference in search or routing". Confirm the wording legal is happy with.

## Assumptions made in the preview
- Costs are indicative ranges built from a tier (Essential, Premium, Luxe) and a city factor; production and contingency is 6 to 9%; GST at 18% is shown as a note, not added.
- Artiste and speaker fee bands are category-level (no named artistes).
- Destinations use typographic cards, not photos, because the event photos are not of those places.
- Planning documents are unlocked by a registration that sets a one-year cookie on that browser. Full accounts and proposal packs are a second round.
- Privacy notice and terms are drafts for legal review (DPDP Act 2023).
- Search engines are told not to index the preview.

## Needs credentials (works without them, in a reduced way)
- `OPENAI_API_KEY`: the assistant uses a built-in events engine until this is set.
- `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`: forms work and return a reference, but nothing is stored until set. Schema is in `supabase/migrations/0001_init.sql`.
- `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_NOTIFY_TO`: alerts are logged until set.
