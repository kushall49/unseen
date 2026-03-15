export type RecipientTag =
  | 'ex'
  | 'parent'
  | 'pastSelf'
  | 'lostFriend'
  | 'stranger'
  | 'you';

export type EmotionTag =
  | 'grief'
  | 'love'
  | 'anger'
  | 'regret'
  | 'hope';

export type PostStatus =
  | 'pending'
  | 'approved'
  | 'flagged'
  | 'removed';

export interface Post {
  id: string;
  content: string;
  voiceUrl?: string;
  recipientTag: RecipientTag;
  emotionTag?: EmotionTag;
  feltCount: number;
  resonanceScore: number;
  status: PostStatus;
  perspectiveScore: number;
  anonUserId: string;
  userId?: string;        // Optional — set if user logged in
  username?: string;      // Optional — only shown to post author
  createdAt: Date;
  featured: boolean;
}

export interface Felt {
  postId: string;
  anonUserId: string;
  createdAt: Date;
}

export interface Report {
  postId: string;
  reportedBy: string;
  reason: 'harmful' | 'spam' | 'inappropriate';
  createdAt: Date;
}

export const RECIPIENT_LABELS: Record<RecipientTag, string> = {
  ex:         'to an ex',
  parent:     'to a parent',
  pastSelf:   'to my past self',
  lostFriend: 'to a friend i lost',
  stranger:   'to a stranger',
  you:        'to you',
};

export const RECIPIENT_COLORS: Record<RecipientTag, string> = {
  ex:         '#ff9eb5',
  parent:     '#c9a9ff',
  pastSelf:   '#a9d4ff',
  lostFriend: '#7dffb3',
  stranger:   '#ffd580',
  you:        '#ffb86c',
};

export const DEAR_LABELS: Record<RecipientTag, string> = {
  ex:         'Dear you,',
  parent:     'Dear Amma / Appa,',
  pastSelf:   'Dear younger me,',
  lostFriend: 'Dear friend,',
  stranger:   'Dear stranger,',
  you:        'Dear you,',
};

// Auth types
export interface User {
  uid: string;
  email: string;
  username: string;
  createdAt: Date;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, username: string) => Promise<void>;
  logout: () => Promise<void>;
}

