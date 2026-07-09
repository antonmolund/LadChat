import type { ActiveChallenge, Challenge, Group, Member, Message, RivalGroup } from '@/data/types';

const now = Date.now();
const minutes = (n: number) => n * 60_000;
const hours = (n: number) => n * 3_600_000;

export const ME_ID = 'u-anton';

export const MEMBERS: Member[] = [
  { id: ME_ID, name: 'Anton', emoji: '🦁' },
  { id: 'u-kalle', name: 'Kalle', emoji: '🐻' },
  { id: 'u-jocke', name: 'Jocke', emoji: '🦊' },
  { id: 'u-micke', name: 'Micke', emoji: '🐺' },
  { id: 'u-sara', name: 'Sara', emoji: '🦄' },
  { id: 'u-lina', name: 'Lina', emoji: '🐼' },
];

export const GROUPS: Group[] = [
  {
    id: 'g-grus',
    name: 'Grabbarna Grus',
    emoji: '🏗️',
    memberIds: [ME_ID, 'u-kalle', 'u-jocke', 'u-micke'],
    score: 420,
    streakDays: 6,
  },
  {
    id: 'g-fredag',
    name: 'Fredagsölen',
    emoji: '🍻',
    memberIds: [ME_ID, 'u-kalle', 'u-sara', 'u-lina'],
    score: 265,
    streakDays: 2,
  },
  {
    id: 'g-plugg',
    name: 'Plugggänget',
    emoji: '📚',
    memberIds: [ME_ID, 'u-sara', 'u-jocke'],
    score: 130,
    streakDays: 0,
  },
];

export const CHALLENGES: Challenge[] = [
  {
    id: 'c-photo-bump',
    kind: 'photo_bump',
    emoji: '📸',
    title: 'Visa vad du gör NU',
    description:
      'Alla i gruppen skickar en bild på exakt vad de gör just nu. Ingen fusk-selfie från igår!',
    points: 50,
    deadlineMinutes: 15,
  },
  {
    id: 'c-fart',
    kind: 'guess_the_fart',
    emoji: '💨',
    title: 'Gissa prutten',
    description:
      'Ett förinspelat pruttljud från en gruppmedlem spelas upp. Gissa vems det är — rätt svar ger poäng!',
    points: 30,
    deadlineMinutes: 30,
  },
  {
    id: 'c-emoji',
    kind: 'emoji_story',
    emoji: '🎬',
    title: 'Emoji-filmen',
    description:
      'Beskriv en film med max fem emojis. Först i gruppen som gissar rätt tar poängen.',
    points: 20,
    deadlineMinutes: 60,
  },
  {
    id: 'c-voice',
    kind: 'voice_impression',
    emoji: '🎤',
    title: 'Imitationen',
    description:
      'Skicka ett röstmeddelande där du imiterar en kändis. Gruppen röstar fram bästa imitationen.',
    points: 40,
    deadlineMinutes: 120,
  },
];

export const MESSAGES: Message[] = [
  {
    id: 'm1',
    groupId: 'g-grus',
    senderId: 'u-kalle',
    kind: 'text',
    text: 'Nån som kör gym ikväll?',
    sentAt: now - minutes(42),
    points: 1,
  },
  {
    id: 'm2',
    groupId: 'g-grus',
    senderId: 'u-jocke',
    kind: 'text',
    text: 'Kör! 18:00?',
    sentAt: now - minutes(38),
    points: 1,
  },
  {
    id: 'm3',
    groupId: 'g-grus',
    senderId: 'u-micke',
    kind: 'image',
    text: '🖼️ Bild: benpress 200 kg 😤',
    sentAt: now - minutes(20),
    points: 3,
  },
  {
    id: 'm4',
    groupId: 'g-fredag',
    senderId: 'u-sara',
    kind: 'text',
    text: 'Fredag snart... samma ställe?',
    sentAt: now - hours(3),
    points: 1,
  },
  {
    id: 'm5',
    groupId: 'g-fredag',
    senderId: 'u-lina',
    kind: 'text',
    text: 'Japp, jag bokar bord 🍻',
    sentAt: now - hours(2.5),
    points: 1,
  },
  {
    id: 'm6',
    groupId: 'g-plugg',
    senderId: 'u-jocke',
    kind: 'text',
    text: 'Nån som fattat uppgift 3?',
    sentAt: now - hours(26),
    points: 1,
  },
];

export const ACTIVE_CHALLENGES: ActiveChallenge[] = [
  {
    id: 'ac1',
    challengeId: 'c-photo-bump',
    groupId: 'g-fredag',
    startedAt: now - minutes(5),
    expiresAt: now + minutes(10),
    status: 'active',
  },
];

export const RIVAL_GROUPS: RivalGroup[] = [
  { id: 'r1', name: 'Boysen från Bålsta', emoji: '🚜', score: 512, completedChallenges: 14 },
  { id: 'r2', name: 'Kebabklubben', emoji: '🥙', score: 389, completedChallenges: 11 },
  { id: 'r3', name: 'Söndagsseglarna', emoji: '⛵', score: 301, completedChallenges: 8 },
  { id: 'r4', name: 'FC Bakfulla', emoji: '⚽', score: 198, completedChallenges: 5 },
  { id: 'r5', name: 'Tjejerna på femman', emoji: '🏠', score: 455, completedChallenges: 12 },
];

/** A chat counts as inactive when nothing has been posted for this long. */
export const INACTIVITY_LIMIT_MS = hours(24);
