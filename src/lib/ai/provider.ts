/**
 * AI Provider Abstraction
 * Allows seamless switching between Groq (default), Gemini, and OpenAI.
 */

const AI_PROVIDER = process.env.NEXT_PUBLIC_AI_PROVIDER || 'groq';

export interface ParsedResume {
  skills: string[];
  experienceYears: number;
  summary: string;
}

export async function parseResumeWithAI(text: string): Promise<ParsedResume> {
  if (AI_PROVIDER === 'groq') {
    // Call Groq API
    console.log("Using Groq to parse resume...");
    // Mock response
    return {
      skills: ["React", "TypeScript", "Node.js"],
      experienceYears: 5,
      summary: "Senior Full Stack Engineer with extensive experience in React."
    };
  } else if (AI_PROVIDER === 'gemini') {
    // Call Gemini API
    console.log("Using Gemini to parse resume...");
  } else if (AI_PROVIDER === 'openai') {
    // Call OpenAI API
    console.log("Using OpenAI to parse resume...");
  }
  
  throw new Error(`Unsupported AI Provider: ${AI_PROVIDER}`);
}

export async function generateEmbeddings(text: string): Promise<number[]> {
  if (AI_PROVIDER === 'groq') {
    // Groq primarily provides fast LLMs. Embeddings usually require a dedicated model.
    // This abstraction will call your chosen embedding endpoint (e.g. nomic-embed via Groq integration if available, or fallback to local).
    console.log("Generating embeddings for Groq pipeline...");
    return new Array(768).fill(0.1); // Mock vector
  } else if (AI_PROVIDER === 'gemini') {
    console.log("Generating embeddings with Gemini...");
    return new Array(768).fill(0.1); // Mock vector
  }
  
  throw new Error(`Unsupported AI Provider for Embeddings: ${AI_PROVIDER}`);
}
