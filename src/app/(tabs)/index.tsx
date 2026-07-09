import { Link } from 'expo-router';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useAppStore } from '@/store/app-store';

function timeAgo(timestamp: number): string {
  const diffMinutes = Math.round((Date.now() - timestamp) / 60_000);
  if (diffMinutes < 1) return 'nyss';
  if (diffMinutes < 60) return `${diffMinutes} min`;
  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} h`;
  return `${Math.round(diffHours / 24)} d`;
}

export default function ChatListScreen() {
  const store = useAppStore();

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={store.groups}
        keyExtractor={(group) => group.id}
        contentContainerStyle={styles.list}
        renderItem={({ item: group }) => {
          const lastMessage = store.lastMessageForGroup(group.id);
          const sender = lastMessage && store.memberById(lastMessage.senderId);
          const inactive = store.isGroupInactive(group.id);
          const activeChallenge = store.activeChallengeForGroup(group.id);

          return (
            <Link href={{ pathname: '/chat/[id]', params: { id: group.id } }} asChild>
              <Pressable>
                <ThemedView type="backgroundElement" style={styles.card}>
                  <ThemedText style={styles.avatar}>{group.emoji}</ThemedText>
                  <View style={styles.cardBody}>
                    <View style={styles.cardHeader}>
                      <ThemedText type="smallBold">{group.name}</ThemedText>
                      {lastMessage && (
                        <ThemedText type="small" themeColor="textSecondary">
                          {timeAgo(lastMessage.sentAt)}
                        </ThemedText>
                      )}
                    </View>
                    <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
                      {lastMessage
                        ? `${sender?.name ?? '?'}: ${lastMessage.text}`
                        : 'Inga meddelanden än'}
                    </ThemedText>
                    <View style={styles.badges}>
                      <ThemedText type="small">⭐ {group.score} p</ThemedText>
                      {group.streakDays > 0 && (
                        <ThemedText type="small">🔥 {group.streakDays} dagar</ThemedText>
                      )}
                      {activeChallenge && <ThemedText type="small">⚡ Utmaning pågår!</ThemedText>}
                      {inactive && !activeChallenge && (
                        <ThemedText type="small">💤 Dags att bumpa!</ThemedText>
                      )}
                    </View>
                  </View>
                </ThemedView>
              </Pressable>
            </Link>
          );
        }}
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
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  avatar: {
    fontSize: 36,
  },
  cardBody: {
    flex: 1,
    gap: Spacing.half,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badges: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
});
