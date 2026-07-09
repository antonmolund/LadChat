import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { Message } from '@/data/types';
import { useTheme } from '@/hooks/use-theme';
import { useAppStore } from '@/store/app-store';

function formatCountdown(msLeft: number): string {
  const totalSeconds = Math.max(0, Math.floor(msLeft / 1000));
  const min = Math.floor(totalSeconds / 60);
  const sec = totalSeconds % 60;
  return `${min}:${sec.toString().padStart(2, '0')}`;
}

function ChallengeBanner({ groupId }: { groupId: string }) {
  const store = useAppStore();
  const [now, setNow] = useState(Date.now());

  const active = store.activeChallengeForGroup(groupId);
  const inactive = store.isGroupInactive(groupId);

  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [active]);

  if (active) {
    const challenge = store.challengeById(active.challengeId);
    if (!challenge) return null;
    const msLeft = active.expiresAt - now;
    return (
      <ThemedView type="backgroundSelected" style={styles.banner}>
        <ThemedText type="smallBold">
          {challenge.emoji} {challenge.title} — ⏱️ {formatCountdown(msLeft)} kvar
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {challenge.description}
        </ThemedText>
        <Pressable onPress={() => store.completeChallenge(active.id)}>
          <ThemedView type="background" style={styles.bannerButton}>
            <ThemedText type="smallBold">Klart! ✅ (+{challenge.points} p)</ThemedText>
          </ThemedView>
        </Pressable>
      </ThemedView>
    );
  }

  if (inactive) {
    const suggestion = store.challenges[0];
    return (
      <ThemedView type="backgroundSelected" style={styles.banner}>
        <ThemedText type="smallBold">💤 Här var det tyst... dags att väcka gänget!</ThemedText>
        <Pressable onPress={() => store.startChallenge(groupId, suggestion.id)}>
          <ThemedView type="background" style={styles.bannerButton}>
            <ThemedText type="smallBold">
              Bumpa med utmaning {suggestion.emoji} (+{suggestion.points} p)
            </ThemedText>
          </ThemedView>
        </Pressable>
      </ThemedView>
    );
  }

  return null;
}

function MessageBubble({ message, isMine }: { message: Message; isMine: boolean }) {
  const store = useAppStore();
  const sender = store.memberById(message.senderId);

  if (message.kind === 'system') {
    return (
      <View style={styles.systemRow}>
        <ThemedText type="small" themeColor="textSecondary" style={styles.systemText}>
          {message.text}
        </ThemedText>
      </View>
    );
  }

  return (
    <View style={[styles.bubbleRow, isMine && styles.bubbleRowMine]}>
      <ThemedView
        type={isMine ? 'backgroundSelected' : 'backgroundElement'}
        style={styles.bubble}>
        {!isMine && (
          <ThemedText type="small" themeColor="textSecondary">
            {sender?.emoji} {sender?.name}
          </ThemedText>
        )}
        <ThemedText>{message.text}</ThemedText>
      </ThemedView>
    </View>
  );
}

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const store = useAppStore();
  const theme = useTheme();
  const [draft, setDraft] = useState('');
  const listRef = useRef<FlatList<Message>>(null);

  const group = store.groups.find((g) => g.id === id);
  if (!group) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Chatten hittades inte.</ThemedText>
      </ThemedView>
    );
  }

  const messages = store.messagesForGroup(group.id);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    store.sendMessage(group.id, 'text', text);
    setDraft('');
  };

  const sendMockImage = () => {
    store.sendMessage(group.id, 'image', '🖼️ Bild: precis vad jag gör just nu!');
  };

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen
        options={{ title: `${group.emoji} ${group.name} · ⭐ ${group.score} p` }}
      />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
        <ChallengeBanner groupId={group.id} />
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(message) => message.id}
          contentContainerStyle={styles.messageList}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          renderItem={({ item }) => (
            <MessageBubble message={item} isMine={item.senderId === store.meId} />
          )}
        />
        <ThemedView type="backgroundElement" style={styles.inputRow}>
          <Pressable onPress={sendMockImage} style={styles.iconButton}>
            <ThemedText style={styles.icon}>📸</ThemedText>
          </Pressable>
          <TextInput
            style={[styles.input, { color: theme.text, backgroundColor: theme.background }]}
            placeholder="Skriv ett meddelande..."
            placeholderTextColor={theme.textSecondary}
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={send}
            returnKeyType="send"
          />
          <Pressable onPress={send} style={styles.iconButton}>
            <ThemedText style={styles.icon}>➡️</ThemedText>
          </Pressable>
        </ThemedView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  banner: {
    margin: Spacing.three,
    marginBottom: 0,
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two,
  },
  bannerButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.two,
  },
  messageList: {
    padding: Spacing.three,
    gap: Spacing.two,
  },
  bubbleRow: {
    flexDirection: 'row',
  },
  bubbleRowMine: {
    justifyContent: 'flex-end',
  },
  bubble: {
    maxWidth: '80%',
    padding: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.half,
  },
  systemRow: {
    alignItems: 'center',
  },
  systemText: {
    textAlign: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.two,
    gap: Spacing.two,
  },
  input: {
    flex: 1,
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    fontSize: 16,
  },
  iconButton: {
    padding: Spacing.one,
  },
  icon: {
    fontSize: 24,
  },
});
