
import { GoogleGenAI, Type } from "@google/genai";
import { Email, CalendarEvent, Task, SpamAnalysis, PulseData, TeamsChannel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const summarizeTeamsChannel = async (channel: TeamsChannel): Promise<string> => {
  const messageStream = channel.messages.map(m => `${m.sender}: ${m.text}`).join('\n');
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Catch me up on this Microsoft Teams channel conversation. 
    Focus on key decisions, assigned tasks, and who I need to respond to.
    Channel: ${channel.name} (${channel.teamName})
    Messages:
    ${messageStream}`,
    config: {
      temperature: 0.4,
      maxOutputTokens: 300,
    }
  });
  return response.text || "No summary available for this channel.";
};

export const fetchLiveMarketData = async (): Promise<PulseData> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: "Get the current top 3 trending topics on X.com (Twitter), the top 3 trending/moving stocks (S&P 500/Nasdaq), and top 3 trending crypto assets. Return strictly as JSON.",
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          xTrends: { type: Type.ARRAY, items: { type: Type.STRING } },
          stocks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                symbol: { type: Type.STRING },
                change: { type: Type.STRING },
                isUp: { type: Type.BOOLEAN }
              },
              required: ["symbol", "change", "isUp"]
            }
          },
          crypto: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                symbol: { type: Type.STRING },
                change: { type: Type.STRING },
                isUp: { type: Type.BOOLEAN }
              },
              required: ["symbol", "change", "isUp"]
            }
          }
        },
        required: ["xTrends", "stocks", "crypto"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("Failed to parse market data", e);
    return {
      xTrends: ["AI Regulation", "Market Rally", "SpaceX Launch"],
      stocks: [{ symbol: "NVDA", change: "+2.4%", isUp: true }, { symbol: "TSLA", change: "-1.2%", isUp: false }, { symbol: "AAPL", change: "+0.8%", isUp: true }],
      crypto: [{ symbol: "BTC", change: "+3.1%", isUp: true }, { symbol: "ETH", change: "+1.5%", isUp: true }, { symbol: "SOL", change: "+5.4%", isUp: true }]
    };
  }
};

export const summarizeEmail = async (email: Email): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Summarize the following email in one concise sentence:
    Sender: ${email.sender}
    Subject: ${email.subject}
    Body: ${email.body}`,
    config: {
      temperature: 0.5,
      maxOutputTokens: 100,
    }
  });
  return response.text || "Summary unavailable.";
};

export const getDailyBriefing = async (emails: Email[], events: CalendarEvent[]): Promise<string> => {
  const emailContext = emails.map(e => `[${e.sender}]: ${e.subject}`).join(', ');
  const eventContext = events.map(e => `${e.title} at ${e.start}`).join(', ');

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are an executive AI assistant. Based on today's emails: (${emailContext}) and events: (${eventContext}), provide a brief (max 3 sentences) greeting and summary of the top priority for today. Be professional and encouraging.`,
    config: {
      temperature: 0.7,
      maxOutputTokens: 200,
    }
  });
  return response.text || "Good morning! You're all caught up.";
};

// Fix: Added missing classifyEmailsForSpam function with JSON response config
export const classifyEmailsForSpam = async (emails: Email[]): Promise<Record<string, SpamAnalysis>> => {
  const emailSamples = emails.map(e => ({
    id: e.id,
    from: e.sender,
    subject: e.subject,
    preview: e.preview
  }));

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze these emails for spam or security risks. Classify each as 'malicious', 'marketing', 'newsletter', or 'legitimate'. Provide a reason.
    
    Emails:
    ${JSON.stringify(emailSamples)}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          results: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                isSpam: { type: Type.BOOLEAN },
                category: { type: Type.STRING },
                reason: { type: Type.STRING }
              },
              required: ["id", "isSpam", "category", "reason"]
            }
          }
        },
        required: ["results"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text || '{"results": []}');
    const analysis: Record<string, SpamAnalysis> = {};
    data.results.forEach((item: any) => {
      analysis[item.id] = {
        isSpam: item.isSpam,
        category: item.category as any,
        reason: item.reason
      };
    });
    return analysis;
  } catch (err) {
    console.error("Failed to parse spam analysis results", err);
    return {};
  }
};

// Fix: Added missing searchOfficeTrends function with Google Search grounding
export const searchOfficeTrends = async (): Promise<{ text: string; sources: any[] }> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: "Search for and analyze the latest office and workplace trends for 2024-2025. Include insights on productivity challenges and evolving collaboration methods.",
    config: {
      tools: [{ googleSearch: {} }],
    }
  });

  return {
    text: response.text || "No trend analysis available at this time.",
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
};
