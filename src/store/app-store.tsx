import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';

import {
  ACTIVE_CHALLENGES,
  CHALLENGES,
  GROUPS,
  INACTIVITY_LIMIT_MS,
  ME_ID,
  MEMBERS,
  MESSAGES,
} from '@/data/mock';
import type { ActiveChallenge, Challenge, Group, Member, Message, MessageKind } from '@/data/types';

interface AppState {
  meId: string;
  members: Member[];
  groups: Group[];
  messages: Message[];
  challenges: Challenge[];
  activeChallenges: ActiveChallenge[];
}

type Action =
  | { type: 'send_message'; groupId: string; kind: MessageKind; text: string }
  | { type: 'start_challenge'; groupId: string; challengeId: string }
  | { type: 'complete_challenge'; activeChallengeId: string };

const MESSAGE_POINTS: Record<MessageKind, number> = {
  text: 1,
  image: 3,
  audio: 2,
  video: 4,
  system: 0,
};

const initialState: AppState = {
  meId: ME_ID,
  members: MEMBERS,
  groups: GROUPS,
  messages: MESSAGES,
  challenges: CHALLENGES,
  activeChallenges: ACTIVE_CHALLENGES,
};

function addToScore(groups: Group[], groupId: string, points: number): Group[] {
  return groups.map((g) => (g.id === groupId ? { ...g, score: g.score + points } : g));
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'send_message': {
      const points = MESSAGE_POINTS[action.kind];
      const message: Message = {
        id: `m-${Date.now()}`,
        groupId: action.groupId,
        senderId: state.meId,
        kind: action.kind,
        text: action.text,
        sentAt: Date.now(),
        points,
      };
      return {
        ...state,
        messages: [...state.messages, message],
        groups: addToScore(state.groups, action.groupId, points),
      };
    }
    case 'start_challenge': {
      const challenge = state.challenges.find((c) => c.id === action.challengeId);
      if (!challenge) return state;
      const alreadyRunning = state.activeChallenges.some(
        (ac) => ac.groupId === action.groupId && ac.status === 'active',
      );
      if (alreadyRunning) return state;
      const startedAt = Date.now();
      const active: ActiveChallenge = {
        id: `ac-${startedAt}`,
        challengeId: challenge.id,
        groupId: action.groupId,
        startedAt,
        expiresAt: startedAt + challenge.deadlineMinutes * 60_000,
        status: 'active',
      };
      const announcement: Message = {
        id: `m-${startedAt}`,
        groupId: action.groupId,
        senderId: state.meId,
        kind: 'system',
        text: `${challenge.emoji} Utmaning startad: ${challenge.title} — ${challenge.points} poäng, ${challenge.deadlineMinutes} min på er!`,
        sentAt: startedAt,
        points: 0,
      };
      return {
        ...state,
        activeChallenges: [...state.activeChallenges, active],
        messages: [...state.messages, announcement],
      };
    }
    case 'complete_challenge': {
      const active = state.activeChallenges.find((ac) => ac.id === action.activeChallengeId);
      if (!active || active.status !== 'active') return state;
      const challenge = state.challenges.find((c) => c.id === active.challengeId);
      if (!challenge) return state;
      const doneAt = Date.now();
      const celebration: Message = {
        id: `m-${doneAt}`,
        groupId: active.groupId,
        senderId: state.meId,
        kind: 'system',
        text: `🏆 Utmaning klarad: ${challenge.title}! +${challenge.points} poäng till gruppen!`,
        sentAt: doneAt,
        points: 0,
      };
      return {
        ...state,
        activeChallenges: state.activeChallenges.map((ac) =>
          ac.id === active.id ? { ...ac, status: 'completed' } : ac,
        ),
        groups: addToScore(state.groups, active.groupId, challenge.points),
        messages: [...state.messages, celebration],
      };
    }
  }
}

interface AppStore extends AppState {
  sendMessage: (groupId: string, kind: MessageKind, text: string) => void;
  startChallenge: (groupId: string, challengeId: string) => void;
  completeChallenge: (activeChallengeId: string) => void;
  memberById: (id: string) => Member | undefined;
  messagesForGroup: (groupId: string) => Message[];
  lastMessageForGroup: (groupId: string) => Message | undefined;
  activeChallengeForGroup: (groupId: string) => ActiveChallenge | undefined;
  challengeById: (id: string) => Challenge | undefined;
  isGroupInactive: (groupId: string) => boolean;
}

const AppStoreContext = createContext<AppStore | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const store = useMemo<AppStore>(() => {
    const messagesForGroup = (groupId: string) =>
      state.messages
        .filter((m) => m.groupId === groupId)
        .sort((a, b) => a.sentAt - b.sentAt);
    const lastMessageForGroup = (groupId: string) => messagesForGroup(groupId).at(-1);

    return {
      ...state,
      sendMessage: (groupId, kind, text) => dispatch({ type: 'send_message', groupId, kind, text }),
      startChallenge: (groupId, challengeId) =>
        dispatch({ type: 'start_challenge', groupId, challengeId }),
      completeChallenge: (activeChallengeId) =>
        dispatch({ type: 'complete_challenge', activeChallengeId }),
      memberById: (id) => state.members.find((m) => m.id === id),
      messagesForGroup,
      lastMessageForGroup,
      activeChallengeForGroup: (groupId) =>
        state.activeChallenges.find((ac) => ac.groupId === groupId && ac.status === 'active'),
      challengeById: (id) => state.challenges.find((c) => c.id === id),
      isGroupInactive: (groupId) => {
        const last = lastMessageForGroup(groupId);
        return !last || Date.now() - last.sentAt > INACTIVITY_LIMIT_MS;
      },
    };
  }, [state]);

  return <AppStoreContext.Provider value={store}>{children}</AppStoreContext.Provider>;
}

export function useAppStore(): AppStore {
  const store = useContext(AppStoreContext);
  if (!store) throw new Error('useAppStore must be used within AppStoreProvider');
  return store;
}
