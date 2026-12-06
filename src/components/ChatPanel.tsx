import { useEffect, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../hooks/useChat';
import { sendMessage } from '../lib/chat';
import { askNotificationPermission } from '../lib/notifications';

type ChatPanelProps = {
  eventId: number;
  eventTitle: string;
};

export default function ChatPanel({
  eventId,
  eventTitle,
}: ChatPanelProps) {
  const { user, status: authStatus } = useAuth();
  const { messages, status } = useChat(eventId, eventTitle);
  const [text, setText] = useState('');

  useEffect(() => {
    askNotificationPermission();
  }, []);

  async function handleSend() {
    const trimmedText = text.trim();

    if (!trimmedText) {
      return;
    }

    try {
      await sendMessage(eventId, trimmedText);
      setText('');
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Live chat</Text>

      {authStatus === 'loading' ? (
        <Text>Checking sign-in</Text>
      ) : !user ? (
        <Pressable
          style={styles.button}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.buttonText}>Sign in to chat</Text>
        </Pressable>
      ) : (
        <>
          <TextInput
            style={styles.input}
            placeholder="Write a message"
            value={text}
            onChangeText={setText}
            maxLength={200}
          />

          <Pressable
            style={[
              styles.button,
              !text.trim() && styles.disabledButton,
            ]}
            onPress={handleSend}
            disabled={!text.trim()}
          >
            <Text style={styles.buttonText}>Send</Text>
          </Pressable>
        </>
      )}

      {status === 'connecting' && <Text>Connecting</Text>}

      {status === 'error' && <Text>Chat unavailable</Text>}

      {status === 'live' && messages.length === 0 && (
        <Text>No messages yet</Text>
      )}

      {status === 'live' &&
        [...messages].reverse().map((message) => (
          <View key={message.id} style={styles.message}>
            <Text>
              <Text style={styles.author}>
                {message.author}:
              </Text>{' '}
              {message.text}
            </Text>
          </View>
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#2563eb',
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginBottom: 12,
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  message: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  author: {
    fontWeight: 'bold',
  },
});