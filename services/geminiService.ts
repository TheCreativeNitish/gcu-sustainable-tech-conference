
import { GoogleGenAI, Chat } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the GCU Conference Assistant for the "Innovations in Sustainable Technology" event.
Event Details:
- Organizer: Garden City University (GCU), Bengaluru.
- Dates: April 9-10, 2026.
- Tracks: Green Energy Systems, AI for Sustainability, Eco-Friendly Materials.
- Key Deadlines: 
  1. Last Date for Full Paper Submission: 31st January, 2026.
  2. Notification of Acceptance: 20th February, 2026.
  3. Last Date for Registration: 1st March, 2026.
  4. Camera Ready Paper Submission: 15th March, 2026.
  5. Conference Date: 9th - 10th April, 2026.
- Location: Garden City University, 16th KM, Old Madras Road, Bengaluru, Karnataka 560049.
- Maps Link: https://maps.app.goo.gl/uZTct1CB7gANPRxQA
- Contact: conference@gardencity.university

Be professional, helpful, and concise. Answer questions about schedule, topics, and registration.
If asked about sustainability trends, relate them back to the conference tracks.
`;


let chatInstance: any = null;

export const getConferenceAssistant = () => {
  if (!chatInstance) {
    // Vite uses define to replace process.env.API_KEY
    const apiKey = process.env.API_KEY;

    if (!apiKey || apiKey === "undefined") {
      console.warn("GEMINI_API_KEY is not defined. Please check your .env file and restart the dev server.");
    }

    const genAI = new GoogleGenAI({ apiKey: apiKey || '' });
    chatInstance = genAI.chats.create({
      model: "gemini-1.5-flash",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
  }
  return chatInstance;
};

export const sendMessageToAssistant = async (message: string) => {
  try {
    const assistant = getConferenceAssistant();
    const result = await assistant.sendMessage({ message });
    return result.text;
  } catch (error: any) {
    console.error("Gemini API Error Detail:", {
      message: error.message,
      stack: error.stack,
      error
    });
    throw error;
  }
};
