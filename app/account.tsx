import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [tokenExpiresIn, setTokenExpiresIn] = useState<number | null>(null);

  useEffect(() => {
    if (!user) {
      setTokenExpiresIn(null);
      return;
    }

    user.getIdToken()
      .then((token) => {
        const payload = decodeTokenPayload(token);
        const minutes = Math.round(
          (payload.exp * 1000 - Date.now()) / 60000
        );
        setTokenExpiresIn(minutes);
      })
      .catch((error) => {
        console.error('Failed to read token:', error);
      });
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Signed in as {user.email}</Text>

      {tokenExpiresIn !== null && (
        <Text style={styles.text}>
          Token expires in {tokenExpiresIn} min
        </Text>
      )}

      <Pressable
        style={styles.button}
        onPress={() => signOutUser()}
      >
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 18,
    marginBottom: 20,
  },
  button: {
    minHeight: 44,
    backgroundColor: '#2563eb',
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});