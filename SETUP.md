# Mavly Growth Plan Generator - Setup Guide

## What this is
A lead magnet tool where remodeling contractors fill out a short form about their business, and AI generates a personalized growth plan instantly. You capture their info as a lead, they get value upfront.

## How to deploy (5 minutes)

### 1. Get your API keys
- **Gemini API key**: https://aistudio.google.com/apikey (free tier, Gemini Flash generates the plans)
- **Resend API key**: https://resend.com (free tier = 3,000 emails/month, for emailing the plan)

### 2. Set up environment
Copy `.env.example` to `.env.local` and fill in your keys:
```
cp .env.example .env.local
```

### 3. Install and run locally
```
npm install
npm run dev
```
Open http://localhost:3000

### 4. Deploy to Vercel (free)
1. Push this folder to a GitHub repo
2. Go to https://vercel.com and import the repo
3. Add your environment variables in Vercel's dashboard (Settings > Environment Variables)
4. Deploy. Done.

### 5. Update the Calendly link
Search for "calendly.com/mavly" in the code and replace with your actual booking link.

## How it works
1. Contractor fills out 3-step form (business info, details, contact)
2. Their info hits the /api/generate endpoint
3. Gemini Flash generates a personalized growth plan as JSON
4. Plan displays instantly on screen + emails a copy
5. You get a notification email with all their lead info
6. They can download it as a PDF

## Customization
- **Prompt**: Edit `src/lib/prompt.ts` to change what Gemini generates
- **Styling**: Tailwind classes throughout, brand colors in `tailwind.config.ts`
- **Email template**: In `src/app/api/generate/route.ts` (buildEmailHtml function)
- **Form fields**: In `src/app/page.tsx`

## Cost per lead
- Gemini Flash: Free tier (generous limits, no cost per generation)
- Resend: Free for first 3,000 emails/month
- Vercel: Free tier handles thousands of visitors/month
- Total: Basically free until you're doing serious volume
