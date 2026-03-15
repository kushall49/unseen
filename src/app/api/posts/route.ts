import { NextRequest, NextResponse } from 'next/server';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { checkPerspective } from '@/lib/perspective';
import { RecipientTag, EmotionTag } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { content, recipientTag, emotionTag, anonUserId, voiceUrl, userId, username } = body;

    if (!content && !voiceUrl) {
      return NextResponse.json({ error: 'No content' }, { status: 400 });
    }
    if (!anonUserId) {
      return NextResponse.json({ error: 'No user ID' }, { status: 400 });
    }

    let perspectiveScore = 0;
    let status = 'approved';

    if (content && process.env.PERSPECTIVE_API_KEY) {
      perspectiveScore = await checkPerspective(content);
      if (perspectiveScore > 0.85)      status = 'removed';
      else if (perspectiveScore > 0.60) status = 'flagged';
    }

    if (status === 'removed') {
      return NextResponse.json(
        { error: 'This message cannot be posted.' },
        { status: 422 }
      );
    }

    const docRef = await addDoc(collection(db, 'posts'), {
      content:          content || '',
      voiceUrl:         voiceUrl || null,
      recipientTag:     recipientTag as RecipientTag,
      emotionTag:       (emotionTag as EmotionTag) || null,
      feltCount:        0,
      resonanceScore:   0,
      status,
      perspectiveScore,
      anonUserId,
      userId:           userId || null,
      username:         username || null,
      createdAt:        serverTimestamp(),
      featured:         false,
    });

    return NextResponse.json({ id: docRef.id, status });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
