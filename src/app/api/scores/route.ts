import { NextRequest, NextResponse } from 'next/server';
import { collection, getDocs, where, query, writeBatch, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { calculateResonanceScore } from '@/lib/scores';

export async function POST(req: NextRequest) {
  const auth = req.headers.get('authorization');
  if (auth !== `Bearer ${process.env.ADMIN_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const snap = await getDocs(
    query(collection(db, 'posts'), where('status', '==', 'approved'))
  );

  const batch = writeBatch(db);
  let count = 0;

  snap.forEach(d => {
    const { feltCount, createdAt } = d.data();
    const date = createdAt?.toDate?.() ?? new Date();
    const score = calculateResonanceScore(feltCount ?? 0, date);
    const featured = (feltCount ?? 0) >= 10;
    batch.update(doc(db, 'posts', d.id), { resonanceScore: score, featured });
    count++;
  });

  await batch.commit();
  return NextResponse.json({ updated: count });
}
