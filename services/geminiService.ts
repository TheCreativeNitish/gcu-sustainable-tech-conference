
import { GoogleGenerativeAI, ChatSession } from "@google/generative-ai";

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


let chatInstance: ChatSession | null = null;

export const getConferenceAssistant = () => {
  if (!chatInstance) {
    // 1. Prioritize standard Vite env var (works on Netlify + Local if VITE_ prefix is used)
    let apiKey = import.meta.env.VITE_GEMINI_API_KEY;

    // 2. Fallback to process.env for compatibility with older setups or manual defines
    if (!apiKey) {
      apiKey = process.env.API_KEY || (process.env as any).GEMINI_API_KEY;
    }

    if (!apiKey || apiKey === "undefined") {
      console.warn("GEMINI_API_KEY is not defined. Please check your .env file and ensure VITE_GEMINI_API_KEY is set.");
      console.warn("If on Netlify, go to Site Settings > Environment Variables > Add Variable 'VITE_GEMINI_API_KEY'.");
      return null;
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: "gemini-1.5-flash",
        systemInstruction: SYSTEM_INSTRUCTION,
      });

      chatInstance = model.startChat({
        history: [],
      });
    } catch (e) {
      console.error("Failed to initialize Gemini Client", e);
    }
  }
  return chatInstance;
};

export const sendMessageToAssistant = async (message: string) => {
  try {
    const assistant = getConferenceAssistant();
    if (!assistant) {
      throw new Error("Chat assistant could not be initialized. Check API Key configuration.");
    }
    const result = await assistant.sendMessage(message);
    const response = await result.response;
    return response.text();
  } catch (error: any) {
    console.error("Gemini API Error Detail:", {
      message: error.message,
      stack: error.stack,
      error
    });
    throw error;
  }
};
