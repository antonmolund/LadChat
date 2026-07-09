import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useAppStore } from '@/store/app-store';

export default function ProfileScreen() {
  const store = useAppStore();
  const me = store.memberById(store.meId);
  const myMessages = store.messages.filter((m) => m.senderId === store.meId);
  const myPoints = myMessages.reduce((sum, m) => sum + m.points, 0);
  const myGroups = store.groups.filter((g) => g.memberIds.includes(store.meId));

  return (
    <ThemedView style={styles.container}>
      <View style={styles.hero}>
        <ThemedText style={styles.avatar}>{me?.emoji}</ThemedText>
        <ThemedText type="subtitle">{me?.name}</ThemedText>
      </View>

      <ThemedView type="backgroundElement" style={styles.card}>
        <ThemedText type="smallBold">Din statistik</ThemedText>
        <ThemedText type="small">💬 {myMessages.length} meddelanden skickade</ThemedText>
        <ThemedText type="small">⭐ {myPoints} poäng bidragna till dina grupper</ThemedText>
        <ThemedText type="small">👥 Med i {myGroups.length} grupper</ThemedText>
      </ThemedView>

      <ThemedView type="backgroundElement" style={styles.card}>
        <ThemedText type="smallBold">Förberedelser för utmaningar</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          Vissa utmaningar kräver att du spelat in material i förväg.
        </ThemedText>
        <Pressable>
          <ThemedView type="backgroundSelected" style={styles.button}>
            <ThemedText type="smallBold">💨 Spela in ditt pruttljud (kommer snart)</ThemedText>
          </ThemedView>
        </Pressable>
        <Pressable>
          <ThemedView type="backgroundSelected" style={styles.button}>
            <ThemedText type="smallBold">🎤 Spela in din kändisimitation (kommer snart)</ThemedText>
          </ThemedView>
        </Pressable>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  hero: {
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.four,
  },
  avatar: {
    fontSize: 64,
    lineHeight: 72,
  },
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two,
  },
  button: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.two,
  },
});
