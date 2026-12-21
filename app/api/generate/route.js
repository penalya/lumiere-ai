import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function POST(req) {
  try {
    const { prompt, refImages, aspectRatio, userId } = await req.json();

    if (!userId) {
      return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
    }

    // 1. Check user credit balance
    const { data: creditRow, error: creditError } = await supabase
      .from('user_credits')
      .select('credits')
      .eq('user_id', userId)
      .single();

    if (creditError || !creditRow || creditRow.credits < 1) {
      return NextResponse.json({ error: 'Insufficient credits.' }, { status: 402 });
    }

    // 2. Deduct 1 credit before generating
    await supabase
      .from('user_credits')
      .update({ credits: creditRow.credits - 1 })
      .eq('user_id', userId);

    // 3. Call Gemini Image API securely from server
    const apiKey = process.env.GEMINI_API_KEY;
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image:generateContent?key=${apiKey}`;

    const parts = [{ text: prompt }];
    (refImages || []).forEach((img) => {
      parts.push({
        inlineData: {
          mimeType: img.mimeType,
          data: img.data
        }
      });
    });

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts }],
        generationConfig: {
          responseModalities: ['IMAGE'],
          imageConfig: { aspectRatio: aspectRatio || '3:4' }
        }
      })
    });

    if (!response.ok) {
      // Refund credit on failure
      await supabase
        .from('user_credits')
        .update({ credits: creditRow.credits })
        .eq('user_id', userId);
      throw new Error(`Gemini API Error: ${response.status}`);
    }

    const result = await response.json();
    const imagePart = result?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);

    if (!imagePart?.inlineData?.data) {
      await supabase
        .from('user_credits')
        .update({ credits: creditRow.credits })
        .eq('user_id', userId);
      throw new Error('No image returned by model.');
    }

    const mime = imagePart.inlineData.mimeType || 'image/png';
    return NextResponse.json({
      imageUrl: `data:${mime};base64,${imagePart.inlineData.data}`
    });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
