
import { useLocalSearchParams, Stack } from 'expo-router';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  ScrollView,
} from 'react-native';

import { useEvents } from '../../src/hooks/useEvents';
import HolidayNote from '../../src/components/HolidayNote';
import ChatPanel from '../../src/components/ChatPanel';

export default function EventDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const {
    data: events,
    isLoading,
    isError,
    error,
    refetch,
  } = useEvents();

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text>Loading event...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorTitle}>Could not load events</Text>

        <Text style={styles.details}>
          {error instanceof Error ? error.message : 'Unknown error'}
        </Text>

        <Pressable style={styles.retryButton} onPress={() => refetch()}>
          <Text style={styles.retryText}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  const event = events?.find((item) => item.id === Number(id));

  if (!event) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Event not found</Text>
        <Text>No event with id {id}.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Stack.Screen options={{ title: event.title }} />

      <Text style={styles.title}>{event.title}</Text>

      <Text style={styles.details}>Date: {event.date}</Text>

      <HolidayNote date={event.date} />

      <Text style={styles.details}>Place: {event.place}</Text>

      <Text style={styles.details}>Seats: {event.seats}</Text>

      <ChatPanel
        eventId={event.id}
        eventTitle={event.title}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 24,
    paddingBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  details: {
    fontSize: 18,
    marginBottom: 12,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#dc2626',
    marginBottom: 12,
  },
  retryButton: {
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 12,
  },
  retryText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
