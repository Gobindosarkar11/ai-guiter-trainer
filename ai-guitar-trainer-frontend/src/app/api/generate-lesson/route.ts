import { NextResponse } from 'next/server';
import { generateLessonAction } from './action';

export async function POST(req: Request) {
    try {
        const { userId } = await req.json();
        const lesson = await generateLessonAction(userId);

        if (!lesson) {
            return NextResponse.json({ error: 'Failed to generate lesson' }, { status: 500 });
        }

        return NextResponse.json(lesson);
    } catch (err: any) {
        console.error(err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
