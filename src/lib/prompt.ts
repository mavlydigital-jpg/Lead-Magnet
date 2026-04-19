export function buildPrompt(form: {
  businessName: string;
  ownerName: string;
  city: string;
  state: string;
  remodelType: string;
  avgProjectValue: string;
  revenue: string;
  leadSource: string;
  biggestChallenge: string;
}) {
  return `You are a kitchen and bath remodeling business growth strategist. Generate a personalized growth plan for a remodeling contractor based on the info below. Write it like a sharp consultant would, direct and specific to THEIR business. No fluff, no generic advice. Use real math based on their numbers.

BUSINESS INFO:
- Company: ${form.businessName}
- Owner: ${form.ownerName}
- Location: ${form.city}, ${form.state}
- Type: ${form.remodelType}
- Avg project value: ${form.avgProjectValue || "~$20,000"}
- Annual revenue: ${form.revenue}
- Current lead source: ${form.leadSource}
- Biggest challenge: ${form.biggestChallenge || "Inconsistent lead flow"}

Generate the plan with these EXACT sections. Use the JSON format specified below. Each section value should be a string of plain text (no markdown, no bullet symbols, no asterisks). Use \\n for line breaks within sections.

{
  "headline": "Growth Plan for [Business Name] - [City], [State]",
  "snapshot": "A 2-3 sentence summary of where the business currently stands based on the info provided. Be specific to their situation.",
  "marketOpportunity": "Analysis of the remodeling market in their specific city/metro. Reference the type of remodeling they do. Include a rough estimate of how many homeowners in their area search for this service monthly (use reasonable estimates based on city size). Explain the gap between demand and their current capture rate.",
  "currentLeadAnalysis": "Based on their stated lead source, explain the specific limitations. If referrals: talk about unpredictability and the feast-or-famine cycle. If HomeAdvisor/Angi: talk about shared leads going to 5+ contractors and low close rates. If no marketing: talk about leaving money on the table. Be specific to what they told you.",
  "revenueProjection": "Do the actual math. Take their avg project value, multiply by different numbers of additional jobs per month (3, 5, 8). Show what that means in annual revenue. Example: 5 additional jobs/month x $25K avg = $125K/month = $1.5M additional annual revenue. Make the math specific to THEIR numbers.",
  "threePhaseOutline": "Briefly outline a 3-phase system to fix their lead problem: Phase 1 - Targeted ads putting them in front of homeowners actively searching for their type of remodeling in their area. Phase 2 - A multi-channel follow-up system that qualifies leads and books them directly onto their calendar. Phase 3 - Tiered project packages and a referral engine to increase average job value and generate repeat business. Keep each phase to 2-3 sentences. Don't name the system.",
  "competitiveEdge": "2-3 specific things they could do differently from competitors in their area. Reference their remodel type. Be practical and actionable.",
  "nextStep": "A short, friendly paragraph inviting them to book a free 15-minute strategy call to walk through how to implement this plan. Mention that the call will cover the specific numbers for their area and a system built for this exact situation. Keep it low pressure. Include a mention that it is a no-obligation call."
}

Return ONLY valid JSON. No markdown. No code fences. Just the JSON object.`;
}
