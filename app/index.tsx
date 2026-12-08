
import { useState } from 'react';
import { Link, router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const broken: number = 'text';

export default function HomeScreen() {
  const [likes, setLikes] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, World!</Text>

      <Text style={styles.name}>
        My name is Zhansaya Ruslankyzy
      </Text>

      <Text style={styles.likes}>Likes: {likes}</Text>

      <Pressable
        style={styles.button}
        onPress={() => setLikes(likes + 1)}
      >
        <Text style={styles.buttonText}>Like</Text>
      </Pressable>

      <View style={styles.navigation}>
        <Link href="/events" asChild>
          <Pressable style={styles.eventsButton}>
            <Text style={styles.buttonText}>Events</Text>
          </Pressable>
        </Link>

        <Pressable
          style={styles.accountButton}
          onPress={() => router.push('/account')}
        >
          <Text style={styles.buttonText}>Account</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  name: {
    fontSize: 18,
    marginBottom: 25,
  },
  likes: {
    fontSize: 22,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    minHeight: 44,
    justifyContent: 'center',
  },
  navigation: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 15,
  },
  eventsButton: {
    backgroundColor: '#16a34a',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    minHeight: 44,
    justifyContent: 'center',
  },
  accountButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    minHeight: 44,
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
