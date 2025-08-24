# GoodSpot 🌟

**Do one good thing every day. Right where you are.**

GoodSpot is a web application that suggests one local good deed per day based on your current location. No more wondering "how can I help today?" – we'll tell you exactly what you can do, right now, right where you are.

## Why GoodSpot?

We all want to make a difference, but often get stuck on the "what" and "where." GoodSpot removes that friction by giving you:

- **Specific, actionable suggestions** instead of vague ideas
- **Location-aware recommendations** that work where you actually are
- **Time-smart suggestions** that fit your current moment
- **Immediate impact** – every action matters and builds up

## The Problem We're Solving

That familiar feeling: *"I want to do something good today... but what exactly?"*

Most people want to help their community but face:
- **Decision paralysis** – too many options, unclear impact
- **Disconnection** – not knowing what's needed locally  
- **Timing issues** – good intentions but wrong moment
- **Overwhelm** – thinking it needs to be big to matter

## Our Approach

**Small actions, local impact, daily habit.**

GoodSpot believes that:
- 🎯 **Specific beats generic** – "Buy coffee at Miller's Café" vs "support local business"
- 📍 **Local beats distant** – help your actual neighborhood first
- ⏰ **Timely beats eventually** – do it now while you're thinking about it
- 🔄 **Daily beats sporadic** – small consistent actions create lasting change

## How It Feels to Use GoodSpot

1. **Open app** → "What good can I do right now?"
2. **Allow location** → We find where you are
3. **Get suggestion** → One clear, doable action
4. **Take action** → Go do the thing (usually takes 5-30 minutes)
5. **Mark complete** → Feel good, see your impact grow
6. **Repeat tomorrow** → Build your streak

## Types of Good Deeds

**Local Business Support**
- "Buy lunch at the family-owned restaurant on Main St instead of a chain"
- "Leave a 5-star review for the bookstore you visited last month"

**Environmental**  
- "Pick up 10 pieces of litter on your morning walk"
- "Use the stairs instead of elevator today (good for you and the planet)"

**Community Connection**
- "Compliment three strangers genuinely today"
- "Check on your elderly neighbor Mrs. Johnson"

**Social Impact**
- "Text someone you haven't spoken to in months"
- "Donate the clothes in your 'maybe pile' to the shelter on Oak Ave"

## The Impact

Every completed action contributes to:
- **Your personal streak** – building a habit of daily good
- **Community total** – seeing collective impact with other users
- **Local ecosystem** – strengthening businesses and connections near you
- **Ripple effects** – inspiring others through your visible actions

## Who This Is For

- **Busy people** who want to help but don't have time to research
- **New residents** wanting to connect with their community
- **Anyone** who's ever thought "I should do something good today" but didn't know what
- **Habit builders** who want to make kindness a daily practice
- **Local community supporters** who believe small actions add up

---

## Tech Stack
- Next.js 14
- TypeScript
- Tailwind CSS
- Browser Geolocation API
- Local storage for data persistence
- Google Gemini AI API for dynamic good deed suggestions

## Getting Started

### Prerequisites
- Node.js 18.17 or later
- npm or yarn

### Installation
1. Clone the repository
```bash
git clone https://github.com/yourusername/goodspot.git
cd goodspot
```

2. Install dependencies
```bash
npm install
# or
yarn install
```

3. Set up environment variables
Create a `.env.local` file in the root directory with the following content:
```
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```
Replace `your_gemini_api_key_here` with your actual Google Gemini API key. You can get one from the [Google AI Studio](https://ai.google.dev/).

4. Run the development server
```bash
npm run dev
# or
yarn dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to see the app.

## Deployment
This app is ready for deployment on Vercel:
```bash
npm run build
# or
yarn build
```

## How It Works
1. User grants location access
2. App determines location type (urban/suburban)
3. Combines with time of day to suggest a relevant good deed using Google Gemini AI
4. Gemini uses web search to find contextually relevant suggestions
5. User can mark deed as complete or request a different suggestion
6. Completed deeds are tracked in local storage and used to avoid repetitive suggestions

## License
MIT