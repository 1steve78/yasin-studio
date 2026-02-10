import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY!);

export async function POST(request: NextRequest) {
  try {
    const { transcript } = await request.json();

    if (!transcript || transcript.trim().length === 0) {
      return NextResponse.json(
        { error: 'No transcript provided' },
        { status: 400 }
      );
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

    const prompt = `Analyze this meeting transcript and provide a detailed analysis in JSON format.

Meeting Transcript:
${transcript}

Provide your analysis in this EXACT JSON structure (respond ONLY with valid JSON, no markdown):
{
  "summary": "A concise 2-3 sentence summary of the meeting",
  "actionItems": [
    {
      "id": "unique-id",
      "task": "description of the task",
      "owner": "person responsible (if mentioned, otherwise null)",
      "completed": false
    }
  ],
  "decisions": ["decision 1", "decision 2"],
  "participants": ["person 1", "person 2"],
  "topics": ["topic 1", "topic 2"],
  "questions": [
    {
      "question": "the question asked",
      "answered": true/false,
      "answer": "the answer if provided, otherwise null"
    }
  ]
}

Important:
- Extract ALL action items mentioned
- Identify participant names from the conversation
- List key topics discussed
- Capture all questions asked and note if they were answered
- Return ONLY valid JSON, no additional text`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Clean the response (remove markdown code blocks if present)
    const cleanedText = text
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    const parsedData = JSON.parse(cleanedText);

    return NextResponse.json({ data: parsedData });
  } catch (error) {
    console.error('Error analyzing transcript:', error);
    return NextResponse.json(
      { error: 'Failed to analyze transcript' },
      { status: 500 }
    );
  }
}