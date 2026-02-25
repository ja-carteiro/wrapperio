// app/api/generate/route.ts
import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

// Initialize the Gemini client. 
// It automatically detects the GEMINI_API_KEY from your .env.local file.
const ai = new GoogleGenAI({});

export async function POST(request: Request) {
  try {
    const { headerPrompt, userPrompt } = await request.json();

    // Call the Gemini API
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash', // We use the flash model for fast, standard text responses
      contents: userPrompt,
      config: {
        // This is where your prompt engineering (Section 1) goes
        systemInstruction: headerPrompt,
      }
    });

    // Return the generated text to the frontend
    return NextResponse.json({ result: response.text });

  } catch (error) {
    console.error('Error generating AI response:', error);
    return NextResponse.json(
      { error: 'Failed to generate response. Check your API key and terminal logs.' }, 
      { status: 500 }
    );
  }
}