export type MessageKind = 'text' | 'image' | 'audio' | 'video' | 'system';

export interface Member {
  id: string;
  name: string;
  emoji: string;
}

export interface Message {
  id: string;
  groupId: string;
  senderId: string;
  kind: MessageKind;
  text: string;
  sentAt: number;
  points: number;
}

export type ChallengeKind = 'photo_bump' | 'guess_the_fart' | 'emoji_story' | 'voice_impression';

export interface Challenge {
  id: string;
  kind: ChallengeKind;
  emoji: string;
  title: string;
  description: string;
  points: number;
  deadlineMinutes: number;
}

export type ActiveChallengeStatus = 'active' | 'completed' | 'expired';

export interface ActiveChallenge {
  id: string;
  challengeId: string;
  groupId: string;
  startedAt: number;
  expiresAt: number;
  status: ActiveChallengeStatus;
}

export interface Group {
  id: string;
  name: string;
  emoji: string;
  memberIds: string[];
  score: number;
  streakDays: number;
}

/** Rival groups elsewhere in the network, visible on the global leaderboard. */
export interface RivalGroup {
  id: string;
  name: string;
  emoji: string;
  score: number;
  completedChallenges: number;
}
