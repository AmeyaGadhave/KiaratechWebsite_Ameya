import { NextResponse } from 'next/server';
import { parseResumeWithAI } from '@/lib/ai/provider';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('resume') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No resume file provided' }, { status: 400 });
    }

    // Mock PDF parsing logic...
    const textContent = "Mock extracted text from PDF...";
    
    // Call the AI provider abstraction
    const parsedData = await parseResumeWithAI(textContent);
    
    return NextResponse.json({ success: true, data: parsedData });
  } catch (error) {
    console.error("Parse error:", error);
    return NextResponse.json({ error: 'Failed to parse resume' }, { status: 500 });
  }
}
