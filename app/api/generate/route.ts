import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || '' 
});

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();
    
    if (!prompt) {
      return NextResponse.json({ error: "Please provide a description." }, { status: 400 });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { 
          role: "system", 
          content: `You are an expert web developer. Return ONLY raw HTML and Tailwind CSS code. Do NOT use markdown formatting. Do NOT use code blocks. Include script src='https://cdn.tailwindcss.com' in the head. Use high-quality Unsplash images for any photos. Ensure the design is modern and fully responsive.` 
        },
        { 
          role: "user", 
          content: `Generate a fully responsive website for: ${prompt}` 
        }
      ],
    });

    const rawCode = completion.choices[0].message.content || "";
    const cleanCode = rawCode.replace(/```html|```/g, "").trim();

    return NextResponse.json({ code: cleanCode });

  } catch (error: any) {
    console.error("OpenAI API Error:", error?.message || error);
    return NextResponse.json(
      { error: error?.message || "AI failed to generate code." }, 
      { status: 500 }
    );
  }
}