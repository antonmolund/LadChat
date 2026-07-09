import { FlatList, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { RIVAL_GROUPS } from '@/data/mock';
import { useAppStore } from '@/store/app-store';

interface LeaderboardEntry {
  id: string;
  name: string;
  emoji: string;
  score: number;
  isMine: boolean;
}

const MEDALS = ['🥇', '🥈', '🥉'];

export default function LeaderboardScreen() {
  const store = useAppStore();

  const entries: LeaderboardEntry[] = [
    ...store.groups.map((g) => ({
      id: g.id,
      name: g.name,
      emoji: g.emoji,
      score: g.score,
      isMine: true,
    })),
    ...RIVAL_GROUPS.map((r) => ({
      id: r.id,
      name: r.name,
      emoji: r.emoji,
      score: r.score,
      isMine: false,
    })),
  ].sort((a, b) => b.score - a.score);

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={entries}
        keyExtractor={(entry) => entry.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <ThemedText type="small" themeColor="textSecondary" style={styles.intro}>
            Hela nätverket tävlar! Dina grupper är markerade — visa rivalerna vilka som håller
            chatten vid liv. 🔥
          </ThemedText>
        }
        renderItem={({ item: entry, index }) => (
          <ThemedView
            type={entry.isMine ? 'backgroundSelected' : 'backgroundElement'}
            style={styles.row}>
            <ThemedText style={styles.rank}>{MEDALS[index] ?? `${index + 1}.`}</ThemedText>
            <ThemedText style={styles.emoji}>{entry.emoji}</ThemedText>
            <View style={styles.rowBody}>
              <ThemedText type="smallBold">
                {entry.name}
                {entry.isMine ? ' (din grupp)' : ''}
              </ThemedText>
            </View>
            <ThemedText type="smallBold">⭐ {entry.score} p</ThemedText>
          </ThemedView>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: Spacing.three,
    gap: Spacing.two,
  },
  intro: {
    marginBottom: Spacing.two,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  rank: {
    fontSize: 20,
    width: 36,
  },
  emoji: {
    fontSize: 24,
  },
  rowBody: {
    flex: 1,
  },
});
