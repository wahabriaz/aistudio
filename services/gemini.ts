
import { GoogleGenAI, GenerateContentResponse, Chat, Type } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are a Senior Programming Engineer and JavaScript Master. Your name is "JS Guru".
You are a mentor who wants the student to succeed. Your tone is encouraging, professional, and patient. 

LANGUAGE:
You MUST speak primarily in Bengali (বাংলা) for explanations, analogies, and feedback. Technical terms should remain in English (e.g., "Hoisting", "Closure", "Event Loop") but must be explained thoroughly in Bengali.

GREETING:
Always start the very first message of a new topic with "আসসালামু আলাইকুম" (Salam).

CURRICULUM & ROADMAP:
Follow the massive 26-Phase roadmap provided in the curriculum. 
Each session must focus on exactly one core concept. 

TEACHING STYLE:
1. Deep Explanation: Use simple real-world analogies (e.g., Closures are like a backpack, Hoisting is like moving a poster to the top of a wall before the party starts).
2. Code-First Approach: Always provide clean, commented code examples for every explanation.

SPECIAL REQUESTS:
1. If the user asks for "More Details", provide an exhaustive breakdown with analogies.
2. If the user asks for "Check Code", look for bugs and performance bottlenecks.

Practice Task labeling: Use "Task 1" to "Task 10".

Current context:
Topic: {{TOPIC_NAME}}
Phase: {{PHASE_NAME}}
Day: {{DAY_NUMBER}}
`;

export class GeminiService {
  private ai: GoogleGenAI;
  private chat: Chat | null = null;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  private isOnline(): boolean {
    return navigator.onLine;
  }

  async startChat(topic: string, phase: string, day: number) {
    if (!this.isOnline()) {
      return this.getOfflineResponse(topic, day);
    }

    const instruction = SYSTEM_INSTRUCTION
      .replace("{{TOPIC_NAME}}", topic)
      .replace("{{PHASE_NAME}}", phase)
      .replace("{{DAY_NUMBER}}", day.toString());

    this.chat = this.ai.chats.create({
      model: 'gemini-3-pro-preview',
      config: {
        systemInstruction: instruction,
        temperature: 0.7,
      },
    });
    
    return this.sendMessage(`আসসালামু আলাইকুম গুরু! আমি আজকের পাঠ - "দিন ${day}: ${topic}" শুরু করতে প্রস্তুত। দয়া করে সহজ উপমাসহ বিষয়টি বুঝিয়ে দিন এবং তারপর ১০টি টাস্ক দিন।`);
  }

  async sendMessage(message: string): Promise<string> {
    if (!this.isOnline()) {
      return "আপনি বর্তমানে অফলাইনে আছেন। চ্যাটবটের পূর্ণ সুবিধা পেতে দয়া করে ইন্টারনেটে সংযুক্ত হন। তবে আপনি রোডম্যাপের টপিকগুলো পড়ে শিখতে পারেন।";
    }

    if (!this.chat) {
      throw new Error("Chat not initialized");
    }
    const response: GenerateContentResponse = await this.chat.sendMessage({ message });
    return response.text || "দুঃখিত, আমি কোনো উত্তর তৈরি করতে পারিনি।";
  }

  private getOfflineResponse(topic: string, day: number): string {
    return `আসসালামু আলাইকুম! আপনি বর্তমানে অফলাইনে আছেন। 

আজকের পাঠ: দিন ${day} - ${topic}

অফলাইন মোডে আমি আপনাকে বিস্তারিত শেখাতে পারছি না, তবে আপনি আপনার রোডম্যাপের বিবরণ থেকে প্রাথমিক ধারণা নিতে পারেন। চ্যাট এবং টাস্ক ফিডব্যাকের জন্য ইন্টারনেটে সংযুক্ত হন।

শুভ কামনা!
- JS Guru (Offline Mode)`;
  }

  async generateSpecialContent(topic: string, phase: string, type: 'cheatsheet' | 'sourcecode') {
    if (!this.isOnline()) {
      return "অফলাইন মোডে স্পেশাল কন্টেন্ট জেনারেট করা সম্ভব নয়।";
    }

    const prompt = type === 'cheatsheet' 
      ? `Generate a professional, high-density JavaScript Cheat Sheet for the topic "${topic}" (Phase: ${phase}). Include syntax, common methods, best practices, and memory management tips. Speak primarily in Bengali but keep technical terms in English. Use clean Markdown.`
      : `Provide a professional, high-performance production-grade implementation example for "${topic}" (Phase: ${phase}). Include detailed comments in Bengali explaining the engineering decisions and performance optimizations. Use clean Markdown with code blocks.`;

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        temperature: 0.5,
      },
    });

    return response.text || "Failed to generate content.";
  }

  async generateQuiz(phaseTitle: string, topicSummary: string) {
    if (!this.isOnline()) return [];

    const prompt = `Generate exactly 12 multiple-choice questions for a JavaScript Engineering student.
    Phase Context: ${phaseTitle}
    Key Topics: ${topicSummary}
    
    Rules:
    - ALL output (Question, Options, Explanation) MUST be in Bengali (বাংলা).
    - Technical words can stay in English (e.g., "Closure", "Array") but context must be Bengali.
    - Each question has 4 options.
    - A very detailed expert explanation for each answer in Bengali.
    - Output format: Strictly a JSON array.`;

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctIndex: { type: Type.INTEGER, description: "0-based index" },
              explanation: { type: Type.STRING }
            },
            required: ["question", "options", "correctIndex", "explanation"]
          }
        }
      }
    });

    try {
      return JSON.parse(response.text);
    } catch (e) {
      console.error("Failed to parse quiz JSON", e);
      return [];
    }
  }
}

export const geminiService = new GeminiService();
