import { NextResponse } from 'next/server';
import { generateEmbeddings } from '@/lib/ai/provider';

export async function POST(request: Request) {
  try {
    const { text } = await request.json();
    
    if (!text) {
      return NextResponse.json({ error: 'No text provided' }, { status: 400 });
    }

    // Call the AI provider abstraction
    const vector = await generateEmbeddings(text);
    
    return NextResponse.json({ success: true, vector });
  } catch (error) {
    console.error("Embedding error:", error);
    return NextResponse.json({ error: 'Failed to generate embeddings' }, { status: 500 });
  }
}
