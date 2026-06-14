import OpenAI from 'openai';
import { env } from '../config/env';

const openai = new OpenAI({ apiKey: env.openaiApiKey });

export const aiService = {
  async runCulturalCompass(query: string, moods: string[]) {
    const moodContext = moods.length > 0 ? `The user is feeling: ${moods.join(', ')}.` : '';

    const prompt = `You are KHOJ's AI Cultural Compass, a knowledgeable guide to Nepal's living heritage.

A user is exploring Nepal's culture. ${moodContext}
Their query: "${query}"

Based on this, provide a rich cultural discovery response. Return ONLY valid JSON (no markdown, no explanation):

{
  "insight": "A warm, personal 2-3 sentence cultural insight that directly responds to the query",
  "communities": [{ "name": "...", "region": "...", "why": "brief reason this matches" }],
  "crafts": [{ "name": "...", "region": "...", "why": "..." }],
  "foods": [{ "name": "...", "region": "...", "why": "..." }],
  "festivals": [{ "name": "...", "month": "...", "why": "..." }],
  "music": [{ "name": "...", "instrument": "...", "why": "..." }],
  "regions": ["region1", "region2"],
  "etiquetteTip": "One cultural etiquette tip relevant to this exploration"
}

Keep each list to 2-3 items. Be specific to Nepal. Write warmly, like a knowledgeable local friend.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
      temperature: 0.7,
      max_tokens: 1000,
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error('No response from AI');

    return JSON.parse(content);
  },

  async buildJourney(params: {
    durationDays: number;
    budget: string;
    startCity: string;
    travelStyle: string;
    interests: string[];
    groupType: string;
    ethnicFocus?: string;
  }) {
    const ethnicLine = params.ethnicFocus
      ? `Focus especially on ${params.ethnicFocus} culture and communities.`
      : '';

    const prompt = `You are KHOJ's AI Journey Builder, creating deeply cultural Nepal travel experiences.

Build a ${params.durationDays}-day Nepal journey for a ${params.groupType} traveller.
- Starting city: ${params.startCity}
- Budget level: ${params.budget}
- Travel style: ${params.travelStyle}
- Interests: ${params.interests.join(', ')}
${ethnicLine}

Return ONLY valid JSON (no markdown):

{
  "title": "An evocative journey title",
  "summary": "2-3 sentence journey overview",
  "days": [
    {
      "day": 1,
      "title": "Day title",
      "location": "City or region",
      "culturalStops": [{ "name": "...", "type": "community|craft|food|festival|landmark", "description": "..." }],
      "workshopSuggestion": { "type": "...", "description": "..." },
      "foodHighlight": { "name": "...", "where": "..." },
      "etiquetteTip": "Relevant tip for this day"
    }
  ],
  "festivals": ["festivals that might coincide based on typical months"],
  "packingTips": ["tip1", "tip2", "tip3"],
  "budgetBreakdown": {
    "accommodation": "...",
    "food": "...",
    "transport": "...",
    "experiences": "..."
  }
}

Make the journey feel authentic, deeply cultural, and story-driven. Each day should feel like a narrative chapter.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
      temperature: 0.8,
      max_tokens: 2500,
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error('No response from AI');

    return JSON.parse(content);
  },
};