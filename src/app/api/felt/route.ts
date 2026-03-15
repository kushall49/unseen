import { NextRequest, NextResponse } from 'next/server';
import { doc, getDoc, updateDoc, setDoc, increment, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export async function POST(req: NextRequest) {
  try {
    const { postId, anonUserId } = await req.json();
    if (!postId || !anonUserId) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const feltId  = `${postId}_${anonUserId}`;
    const feltRef = doc(db, 'felts', feltId);
    const snap    = await getDoc(feltRef);

    if (snap.exists() && snap.data()?.active) {
      await updateDoc(feltRef, { active: false });
      await updateDoc(doc(db, 'posts', postId), { feltCount: increment(-1) });
      return NextResponse.json({ action: 'removed' });
    } else {
      await setDoc(feltRef, { postId, anonUserId, active: true, createdAt: serverTimestamp() });
      await updateDoc(doc(db, 'posts', postId), { feltCount: increment(1) });
      return NextResponse.json({ action: 'added' });
    }
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
