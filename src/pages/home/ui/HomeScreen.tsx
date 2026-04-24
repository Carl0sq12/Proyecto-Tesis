import React, { useState } from 'react';
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TextInput, View } from 'react-native';

import { router } from 'expo-router';

import { useAuthStatus } from '@features/auth';
import { ESFOT_LOGO } from '@shared/assets';
import { useListaProyectos } from '@features/lista-proyectos';
import { Button } from '@shared/ui';
import { ProyectoCard } from '@widgets/proyecto-card/ProyectoCard';

export function HomeScreen() {
  const [busqueda, setBusqueda] = useState('');
  const { error: authError, identity, isLoading: authLoading } = useAuthStatus();
  const { cargando, error, proyectos, queryNormalizada, recargar } = useListaProyectos(busqueda);

  return (
    <View style={styles.contenedor}>
      <Text style={styles.header}>Proyectos de Tesis - ESFOT</Text>
      <View style={styles.authAction}>
        <Button label="Iniciar sesion" onPress={() => router.push('/auth')} />
      </View>
      <View style={styles.sessionCard}>
        <Text style={styles.sessionLabel}>Estado de sesion</Text>
        <Text style={styles.sessionValue}>
          {authLoading
            ? 'Comprobando sesion...'
            : authError
              ? `No se pudo validar la sesion: ${authError}`
              : identity
                ? `Sesion activa: ${identity.email}`
              : 'No hay sesion iniciada'}
        </Text>
      </View>
      <View style={styles.brandingBlock}>
        <Image resizeMode="contain" source={ESFOT_LOGO} style={styles.logo} />
      </View>
      <View style={styles.buscadorContenedor}>
        <TextInput
          autoCapitalize="none"
          onChangeText={setBusqueda}
          placeholder="Buscar por titulo"
          placeholderTextColor="#94A3B8"
          style={styles.buscador}
          value={busqueda}
        />
      </View>
      {cargando ? (
        <View style={styles.centro}>
          <ActivityIndicator color="#1A3A5C" size="large" />
        </View>
      ) : error ? (
        <Text style={styles.error}>Error al cargar proyectos: {error}</Text>
      ) : proyectos.length === 0 ? (
        <Text style={styles.vacio}>
          {queryNormalizada ? 'No se encontraron proyectos' : 'No hay proyectos registrados aun.'}
        </Text>
      ) : (
        <FlatList
          contentContainerStyle={styles.lista}
          data={proyectos}
          keyExtractor={(proyecto) => proyecto.id}
          renderItem={({ item }) => (
            <ProyectoCard
              onEliminado={recargar}
              onPress={() =>
                router.push({ pathname: '/proyecto/[id]', params: { id: item.id } } as never)
              }
              proyecto={item}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    borderBottomColor: '#E0E6EE',
    borderBottomWidth: 1,
    color: '#1A3A5C',
    fontSize: 20,
    fontWeight: '700',
    padding: 16,
  },
  buscadorContenedor: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  authAction: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sessionCard: {
    backgroundColor: '#E8F4FD',
    borderColor: '#CFE4F6',
    borderRadius: 12,
    borderWidth: 1,
    marginHorizontal: 16,
    marginTop: 12,
    padding: 14,
  },
  sessionLabel: {
    color: '#1A3A5C',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  sessionValue: {
    color: '#24415F',
    fontSize: 14,
    lineHeight: 20,
  },
  brandingBlock: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  logo: {
    height: 84,
    maxWidth: 280,
    width: '100%',
  },
  buscador: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D7DFE8',
    borderRadius: 10,
    borderWidth: 1,
    color: '#1A1A1A',
    fontSize: 15,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  lista: {
    padding: 16,
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
  },
  error: {
    color: '#E74C3C',
    padding: 20,
    textAlign: 'center',
  },
  vacio: {
    color: '#888',
    padding: 40,
    textAlign: 'center',
  },
});
