import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { router } from 'expo-router';

import type { User } from '@entities/user';
import { LoginForm } from '@features/auth';

export function AuthPage() {
  const [user, setUser] = useState<User | null>(null);

  const handleSuccess = (currentUser: User) => {
    setUser(currentUser);
    Alert.alert(
      'Sesion iniciada',
      `Entraste como ${currentUser.email}. Ahora ya puedes volver al listado y probar eliminar.`,
      [
        {
          text: 'Ir al inicio',
          onPress: () => router.replace('/'),
        },
        {
          text: 'Quedarme aqui',
          style: 'cancel',
        },
      ],
    );
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Feature-Sliced Design</Text>
        <Text style={styles.title}>Autenticacion desacoplada</Text>
        <Text style={styles.subtitle}>
          La pagina solo compone la feature. No conoce Supabase ni hace llamadas directas al backend.
        </Text>
      </View>

      <LoginForm onSuccess={handleSuccess} />

      <View style={styles.resultCard}>
        <Text style={styles.resultLabel}>Usuario cargado desde la entidad</Text>
        <Text style={styles.resultValue}>{user?.fullName ?? user?.email ?? 'Sin sesion activa'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#F8FAFC',
    flex: 1,
    gap: 20,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    gap: 8,
  },
  eyebrow: {
    color: '#2563EB',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.2,
    textTransform: 'uppercase',
  },
  title: {
    color: '#0F172A',
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    color: '#475569',
    fontSize: 15,
    lineHeight: 22,
  },
  resultCard: {
    backgroundColor: '#E0F2FE',
    borderRadius: 16,
    gap: 6,
    padding: 18,
  },
  resultLabel: {
    color: '#0369A1',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  resultValue: {
    color: '#0C4A6E',
    fontSize: 16,
    fontWeight: '600',
  },
});
