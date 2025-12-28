import { GoogleGenAI } from "@google/genai";
import { Lead } from "../types";

// Helper to check if API key is present
const isApiKeyAvailable = (): boolean => {
  return !!process.env.API_KEY;
};

export const generateFollowUpScript = async (lead: Lead, tone: 'professional' | 'urgent' | 'friendly'): Promise<string> => {
  if (!isApiKeyAvailable()) {
    console.warn("Gemini API Key missing");
    return "API Key missing. Please set process.env.API_KEY to use AI features.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      You are an expert sales assistant for a Sales Manager.
      Write a short, ${tone} WhatsApp message for a customer.
      
      Customer Details:
      - Name: ${lead.customerName}
      - Current Stage: ${lead.stage}
      - Eligibility Status: ${lead.isEligible ? 'Eligible' : 'Not Eligible'}
      - Context/Reason: ${lead.eligibilityReason}
      
      The goal is to move them to the next stage or inform them of status. 
      Keep it under 50 words. Do not use hashtags.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Could not generate script.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating script. Please try again later.";
  }
};

export const analyzeLeadRisk = async (lead: Lead): Promise<string> => {
   if (!isApiKeyAvailable()) {
    return "AI analysis unavailable (Missing API Key).";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      Analyze the risk of this lead dropping off.
      - Stage: ${lead.stage}
      - Last Action: ${lead.lastActionDate}
      - Employment: ${lead.employmentType}
      - City: ${lead.city}
      
      Provide a 1-sentence assessment of drop-off risk (Low/Medium/High) and why.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Analysis failed.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error analyzing lead.";
  }
}

export const generateWelcomeMessage = async (partnerName: string, partnerType: string): Promise<string> => {
  if (!isApiKeyAvailable()) {
    return "API Key missing. Please set process.env.API_KEY.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      Write a warm, professional and exciting welcome WhatsApp message for a new ${partnerType} named "${partnerName}" who has just joined our sales network.
      
      - Express excitement about the partnership.
      - Mention high earning potential.
      - Keep it under 60 words.
      - No hashtags.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Could not generate message.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating message.";
  }
};