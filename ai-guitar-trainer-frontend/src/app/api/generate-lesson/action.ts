import { GoogleGenAI } from '@google/genai';
import { createClient } from '@supabase/supabase-js';

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || 'fake-key-for-build',
});

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://example.supabase.co',
    process.env.SUPABASE_SERVICE_ROLE_KEY || 'fake-key'
);

export async function generateLessonAction(userId: string) {
    if (!userId) return null;

    try {
        // 1. Fetch user data & recent struggles
        const { data: struggles, error } = await supabase
            .from('user_struggles')
            .select('*')
            .eq('user_id', userId)
            .eq('is_resolved', false)
            .order('fail_count', { ascending: false })
            .limit(3);

        if (error) {
            console.error('Supabase error:', error);
        }

        const struggleContext = struggles && struggles.length > 0
            ? struggles.map(s => `${s.chord_or_transition} (Failed ${s.fail_count} times)`).join(', ')
            : 'nothing specific, just starting out';

        // 2. Fetch session history for deeper analysis
        const { data: sessions } = await supabase
            .from('sessions')
            .select('*')
            .eq('user_id', userId)
            .order('session_date', { ascending: false })
            .limit(10);

        const sessionContext = sessions && sessions.length > 0
            ? sessions.map(s => `${s.session_date}: ${s.accuracy_score}% acc at ${s.speed_bpm} BPM`).join(', ')
            : 'no session history';

        // 3. Query Gemini for a personalized plan and insights
        const prompt = `
      You are an encouraging, expert guitar coach. The user is a beginner.
      Performance history: ${sessionContext}.
      Current struggles: ${struggleContext}.
      
      Analyze this performance data to:
      1. Detect their Learning Style (Visual, Audio, or Rhythm-based).
      2. Estimate Time to Mastery (e.g. "3 weeks to Intermediate level").
      3. Identify Weakness Patterns (e.g. "Struggles with string muffling in C major").
      
      Create a 15-minute practice plan for today. 
      Include 3 sections: Warmup, Drill (focus on struggles), and Play (a song suggestion).
      
      Return JSON format: 
      { 
        "greeting": "...",
        "insights": {
          "learning_style": "...",
          "progress_predictor": "...",
          "weakness_patterns": "...",
          "difficulty_adjustment": "..."
        },
        "warmup": { "title": "...", "description": "...", "duration": 3 }, 
        "drill": { "title": "...", "description": "...", "duration": 5 }, 
        "play": { "title": "...", "description": "...", "duration": 7 } 
      }
    `;

        const response = await ai.models.generateContent({
            model: "gemini-2.0-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
            },
        });

        // Use appropriate text extraction based on SDK
        const textValue = (response as any).text || response.toString();

        if (textValue.trim().startsWith('<!DOCTYPE') || textValue.trim().startsWith('<html')) {
            console.error("Gemini returned HTML instead of JSON:", textValue.substring(0, 100));
            return null;
        }

        const lessonHtml = JSON.parse(textValue || '{}');
        return lessonHtml;
    } catch (err: any) {
        console.error("Action error:", err);
        return null;
    }
}
