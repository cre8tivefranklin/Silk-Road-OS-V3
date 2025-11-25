import { GoogleGenAI } from "@google/genai";
import { GEMINI_SYSTEM_INSTRUCTION } from "../constants";
import { TradeAnalysis } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeTradeRoute = async (cities: string[]): Promise<TradeAnalysis> => {
    const routeString = cities.join(" -> ");

    if (!apiKey) {
        // Mock response if no API key for demo purposes
        return {
            route: routeString,
            goods: ["Unknown", "Commodities"],
            risks: ["Data Unavailable"],
            diseases: ["Bubonic Plague", "Smallpox"],
            benefits: "API Key missing. Cannot compute economic value.",
            historicalContext: "System offline."
        };
    }

    const prompt = `Analyze the trade route passing through ${routeString} during the peak of the Silk Road (approx 1st-14th century). Focus on commodities exchanged, specific dangers (terrain/bandits), and specifically disease/epidemiology risks (plagues/sickness) relevant to the region and era.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction: GEMINI_SYSTEM_INSTRUCTION,
                responseMimeType: 'application/json'
            }
        });

        const text = response.text;
        if (!text) throw new Error("Empty response");
        
        return JSON.parse(text) as TradeAnalysis;
    } catch (error) {
        console.error("Gemini analysis failed:", error);
        return {
            route: routeString,
            goods: ["Error"],
            risks: ["Analysis Failed"],
            diseases: ["Unknown"],
            benefits: "Could not retrieve data.",
            historicalContext: "Connection severed."
        };
    }
};