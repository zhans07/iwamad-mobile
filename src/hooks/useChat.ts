
import { useEffect, useRef, useState } from 'react';
import {
  ChatMessage,
  DEVICE_ID,
  subscribeToChat,
} from '../lib/chat';
import { notifyNewMessage } from '../lib/notifications';

type ChatStatus = 'connecting' | 'live' | 'error';

export function useChat(eventId: number, eventTitle: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>('connecting');

  const seenIds = useRef<Set<string> | null>(null);

  useEffect(() => {
    setStatus('connecting');
    setMessages([]);
    seenIds.current = null;

    const unsubscribe = subscribeToChat(
      eventId,
      (list) => {
        if (seenIds.current === null) {
          // The first call contains message history.
          // Remember these messages without notifications.
          seenIds.current = new Set(list.map((m) => m.id));
        } else {
          for (const message of list) {
            if (!seenIds.current.has(message.id)) {
              seenIds.current.add(message.id);

              if (message.deviceId !== DEVICE_ID) {
                void notifyNewMessage(eventTitle, message);
              }
            }
          }
        }

        setMessages(list);
        setStatus('live');
      },
      () => {
        setStatus('error');
      },
    );

    return () => {
      unsubscribe();
    };
  }, [eventId, eventTitle]);

  return { messages, status };
}
