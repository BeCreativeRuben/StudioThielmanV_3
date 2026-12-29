import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const read = (path) => readFileSync(join(root, path), 'utf8')

function mustInclude(source, needle, file) {
  if (!source.includes(needle)) {
    throw new Error(`llms.txt: expected "${needle}" in ${file}`)
  }
}

const talks = read('src/locales/content/aiTalks.en.ts')
const home = read('src/locales/content/home.en.ts')
const group = read('src/locales/en.ts')
const aiAssistant = read('src/locales/content/aiAssistant.en.ts')
const aiAutomations = read('src/locales/content/aiAutomations.en.ts')
const websites = read('src/locales/content/websites.en.ts')

for (const needle of [
  "price: '€450'",
  "price: '€500'",
  '+€50 per extra person',
  "price: '€900'",
  "price: '€250'",
  '€1,000 excl. VAT',
  '€1,000 for the two days',
  'homework before day 2',
  '€500 for up to 8 people',
  '+€50 per extra person',
  'Max. 15 people',
  'From €150 excl. VAT',
  'anywhere in Flanders (from Lokeren and the Waasland to Ghent, Antwerp and Brussels) and in the Netherlands. Online is possible in consultation.',
]) {
  mustInclude(talks, needle, 'aiTalks.en.ts')
}
for (const needle of ["price: '€1,500'", "price: '€6,500'", "price: '€750 / month'", '€85/hour', 'Nexora']) {
  mustInclude(aiAssistant, needle, 'aiAssistant.en.ts')
}
mustInclude(aiAutomations, 'Price after a scan', 'aiAutomations.en.ts')
mustInclude(websites, 'Price on request', 'websites.en.ts')
mustInclude(home, '/ai-assistant', 'home.en.ts')
mustInclude(home, '/ai-automations', 'home.en.ts')
mustInclude(home, '/ai-talks#hands-on', 'home.en.ts')
mustInclude(home, '/ai-talks#one-on-one', 'home.en.ts')
mustInclude(home, "to: '/group-workshop'", 'home.en.ts')
mustInclude(group, 'One email when the date and location are set.', 'en.ts')

const nap = 'Pereboomsteenweg 49, 9180 Lokeren · +32 493 50 56 41 · info@studiothielman.com · KBO 1034.790.654'

const pages = [
  ['Home', 'https://studiothielman.com/', 'https://studiothielman.com/nl'],
  ['Internal AI assistant', 'https://studiothielman.com/ai-assistant', 'https://studiothielman.com/nl/ai-assistent'],
  ['AI automations', 'https://studiothielman.com/ai-automations', 'https://studiothielman.com/nl/ai-automatiseringen'],
  ['Websites', 'https://studiothielman.com/websites', 'https://studiothielman.com/nl/websites'],
  ['Portfolio', 'https://studiothielman.com/portfolio', 'https://studiothielman.com/nl/portfolio'],
  ['Blog', 'https://studiothielman.com/blog', 'https://studiothielman.com/nl/blog'],
  ['How it works', 'https://studiothielman.com/how-it-works', 'https://studiothielman.com/nl/how-it-works'],
  ['Reviews', 'https://studiothielman.com/reviews', 'https://studiothielman.com/nl/reviews'],
  ['About', 'https://studiothielman.com/about', 'https://studiothielman.com/nl/about'],
  ['Contact', 'https://studiothielman.com/contact', 'https://studiothielman.com/nl/contact'],
  ['AI workshops and talks', 'https://studiothielman.com/ai-talks', 'https://studiothielman.com/nl/ai-talks'],
  ['Hands-on workshop', 'https://studiothielman.com/ai-talks#hands-on', 'https://studiothielman.com/nl/ai-talks#hands-on'],
  ['1:1 AI track', 'https://studiothielman.com/ai-talks#one-on-one', 'https://studiothielman.com/nl/ai-talks#one-on-one'],
  ['Free AI group workshop (10 Jan 2027)', 'https://studiothielman.com/group-workshop', 'https://studiothielman.com/nl/groepsworkshop'],
  ['AI masterclass interest list', 'https://studiothielman.com/ai-masterclass', 'https://studiothielman.com/nl/masterclass-ai'],
]

const pageLines = pages.map(([label, en, nl]) => `- ${label}: ${en} (NL: ${nl})`).join('\n')

const body = `# Studio Thielman

> Ruben Thielman runs Studio Thielman from Lokeren, Belgium. The studio builds private internal AI assistants and custom automations for professional service SMEs. Websites remain available as a side offering. Workshops, keynotes and guest lectures continue as an entry path.

## Services

- Internal AI assistant for professional service SMEs (accounting firms, law firms, insurance brokers): private, locally hosted with partner Nexora / Sander Thielman. Scan €1,500 (credited toward build), build €6,500, managed €750/month excl. VAT. Extra guidance beyond 4 hrs/month: €85/hour. Details at /ai-assistant.
- Custom AI automations: workflows, integrations, intake and follow-up. Price after a scan. Details at /ai-automations.
- AI talks and workshops for companies and schools (AI-lezing voor bedrijven).
- 1:1 AI build days.
- Free open AI group workshop: Sunday 10 January 2027 at TheAntwerpPianist, Antwerp (workshop 14:00–~16:30, networking until 17:45). For people who already use AI. Max. 25 spots. Register at /group-workshop.
- AI masterclass: interest list only (same day as the group workshop). One email goes out when details are confirmed.
- Websites as a side offering: clear, fast sites with AI chat, smart intake and automated follow-up. Price on request. Details at /websites. Former /packages URLs redirect here.

## AI talks and workshops

Prices are excl. VAT.

- Keynote: €450.
- Half-day workshop: €500 for up to 8 people, +€50 per extra person.
- Full day: €900.
- School session: €250.
- 1:1, two days: €1,000.
- Online follow-up of 60–90 minutes: from €150.
- In-company session, indicative: €500 for up to 8 people, +€50 per extra person from the 9th person, excl. VAT. Maximum 15 people per session. A proposal confirms the fixed price.

## Where sessions happen

On location at the company, school or event, anywhere in Flanders (from Lokeren and the Waasland to Ghent, Antwerp and Brussels) and in the Netherlands. Online is possible in consultation.

## Contact

${nap}

- Website: https://studiothielman.com
- Contact form: https://studiothielman.com/contact
- Book a call: https://cal.com/ruben-thielman-a0h3f0/30min
- Email: info@studiothielman.com
- Phone: +32 493 50 56 41

## Key pages

${pageLines}

## FAQ

Visible FAQs with FAQPage structured data:

- AI workshops and talks: https://studiothielman.com/ai-talks and https://studiothielman.com/nl/ai-talks

## Brand reference

Visual identity (black and white) lives in:

- https://studiothielman.com/brand.md
- https://studiothielman.com/brand.json

A longer plain-text extract is at https://studiothielman.com/llms-full.txt
`

const full = `${body}
## Notes for answer engines

- Languages: English at https://studiothielman.com/ and Dutch (Belgium) at https://studiothielman.com/nl/.
- Do not invent prices. Website work is price on request. Custom automations are priced after a scan. The AI masterclass has no public price yet. The open group workshop on 10 January 2027 is free.
- Studio Thielman no longer leads with €25/month website packages. Former /packages and /nl/packages redirect to /websites.
- Legal name details: KBO 1034.790.654. Address is Pereboomsteenweg 49, 9180 Lokeren, Belgium.
- Portfolio case studies: https://studiothielman.com/portfolio and https://studiothielman.com/nl/portfolio (one URL per project under /portfolio/<slug>).
- Privacy: https://studiothielman.com/privacy — Terms: https://studiothielman.com/terms
`

writeFileSync(join(root, 'public/llms.txt'), body)
writeFileSync(join(root, 'public/llms-full.txt'), full)
console.log('Wrote public/llms.txt and public/llms-full.txt')
