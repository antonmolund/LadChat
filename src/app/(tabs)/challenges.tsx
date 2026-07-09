import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useAppStore } from '@/store/app-store';

export default function ChallengesScreen() {
  const store = useAppStore();
  const [startedIn, setStartedIn] = useState<Record<string, string>>({});

  const startInFirstFreeGroup = (challengeId: string) => {
    const freeGroup = store.groups.find((g) => !store.activeChallengeForGroup(g.id));
    if (!freeGroup) return;
    store.startChallenge(freeGroup.id, challengeId);
    setStartedIn((prev) => ({ ...prev, [challengeId]: freeGroup.name }));
  };

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={store.challenges}
        keyExtractor={(challenge) => challenge.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <ThemedText type="small" themeColor="textSecondary" style={styles.intro}>
            Utmaningar ger gruppen poäng och klättring på topplistan. Starta en i valfri chatt —
            eller vänta tills en tyst chatt bumpas automatiskt!
          </ThemedText>
        }
        renderItem={({ item: challenge }) => (
          <ThemedView type="backgroundElement" style={styles.card}>
            <View style={styles.cardHeader}>
              <ThemedText style={styles.emoji}>{challenge.emoji}</ThemedText>
              <View style={styles.cardTitle}>
                <ThemedText type="smallBold">{challenge.title}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  ⭐ {challenge.points} p · ⏱️ {challenge.deadlineMinutes} min
                </ThemedText>
              </View>
            </View>
            <ThemedText type="small">{challenge.description}</ThemedText>
            {startedIn[challenge.id] ? (
              <ThemedText type="small" themeColor="textSecondary">
                ✅ Startad i {startedIn[challenge.id]}
              </ThemedText>
            ) : (
              <Pressable onPress={() => startInFirstFreeGroup(challenge.id)}>
                <ThemedView type="backgroundSelected" style={styles.button}>
                  <ThemedText type="smallBold">Starta i en chatt 🚀</ThemedText>
                </ThemedView>
              </Pressable>
            )}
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
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  cardTitle: {
    flex: 1,
    gap: Spacing.half,
  },
  emoji: {
    fontSize: 32,
  },
  button: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.two,
  },
});
