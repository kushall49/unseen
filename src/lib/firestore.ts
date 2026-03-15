import {
  collection, query, where, orderBy,
  limit, getDocs, addDoc, updateDoc,
  doc, increment, serverTimestamp,
  onSnapshot, getDoc
} from 'firebase/firestore';
import { db } from './firebase';
import { Post, RecipientTag } from '@/types';
import { calculateResonanceScore } from './scores';

// Fetch feed — ordered by resonanceScore
export async function fetchFeed(
  filter?: RecipientTag,
  pageSize = 20
): Promise<Post[]> {
  let q = query(
    collection(db, 'posts'),
    where('status', '==', 'approved'),
    orderBy('resonanceScore', 'desc'),
    limit(pageSize)
  );

  if (filter) {
    q = query(
      collection(db, 'posts'),
      where('status', '==', 'approved'),
      where('recipientTag', '==', filter),
      orderBy('resonanceScore', 'desc'),
      limit(pageSize)
    );
  }

  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Post));
}

// Real-time feed subscription — no composite index needed, filter client-side
export function subscribeFeed(
  callback: (posts: Post[]) => void,
  filter?: RecipientTag
) {
  const q = query(
    collection(db, 'posts'),
    orderBy('createdAt', 'desc'),
    limit(50)
  );
  return onSnapshot(q, snap => {
    let posts = snap.docs
      .map(d => ({ id: d.id, ...d.data() } as Post))
      .filter(p => p.status === 'approved');
    if (filter) posts = posts.filter(p => p.recipientTag === filter);
    posts.sort((a, b) => (b.resonanceScore ?? 0) - (a.resonanceScore ?? 0));
    callback(posts.slice(0, 20));
  });
}

// Toggle felt
export async function toggleFelt(
  postId: string,
  anonUserId: string
): Promise<'added' | 'removed'> {
  const feltId = `${postId}_${anonUserId}`;
  const feltRef = doc(db, 'felts', feltId);
  const feltSnap = await getDoc(feltRef);

  if (feltSnap.exists()) {
    await updateDoc(feltRef, { active: false });
    await updateDoc(doc(db, 'posts', postId), {
      feltCount: increment(-1)
    });
    return 'removed';
  } else {
    await import('firebase/firestore').then(({ setDoc }) =>
      setDoc(feltRef, {
        postId, anonUserId,
        active: true,
        createdAt: serverTimestamp()
      })
    );
    await updateDoc(doc(db, 'posts', postId), {
      feltCount: increment(1)
    });
    return 'added';
  }
}

// Check if user already felted a post
export async function hasFelted(
  postId: string,
  anonUserId: string
): Promise<boolean> {
  const feltId = `${postId}_${anonUserId}`;
  const snap = await getDoc(doc(db, 'felts', feltId));
  return snap.exists() && snap.data()?.active === true;
}

// Get my posts — no composite index needed
export async function getMyPosts(anonUserId: string): Promise<Post[]> {
  const q = query(
    collection(db, 'posts'),
    where('anonUserId', '==', anonUserId),
    limit(50)
  );
  const snap = await getDocs(q);
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() } as Post))
    .filter(p => p.status !== 'removed')
    .sort((a, b) => {
      const aTime = (a.createdAt as unknown as { toMillis?: () => number })?.toMillis?.() ?? 0;
      const bTime = (b.createdAt as unknown as { toMillis?: () => number })?.toMillis?.() ?? 0;
      return bTime - aTime;
    });
}

// Get featured posts — no composite index needed
export async function fetchFeatured(pageSize = 20): Promise<Post[]> {
  const q = query(
    collection(db, 'posts'),
    where('featured', '==', true),
    limit(pageSize)
  );
  const snap = await getDocs(q);
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() } as Post))
    .filter(p => p.status === 'approved')
    .sort((a, b) => (b.feltCount ?? 0) - (a.feltCount ?? 0));
}

// Submit a report
export async function reportPost(
  postId: string,
  reportedBy: string,
  reason: 'harmful' | 'spam' | 'inappropriate'
): Promise<void> {
  await addDoc(collection(db, 'reports'), {
    postId,
    reportedBy,
    reason,
    createdAt: serverTimestamp(),
  });
}

// Fetch all posts for admin (no status filter)
export async function fetchAllPostsAdmin(): Promise<Post[]> {
  const snap = await getDocs(
    query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(50))
  );
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Post));
}

// Admin: update post status
export async function updatePostStatus(
  postId: string,
  status: 'approved' | 'flagged' | 'removed'
): Promise<void> {
  await updateDoc(doc(db, 'posts', postId), { status });
}

// Export unused imports to avoid lint errors
export { calculateResonanceScore, addDoc };
