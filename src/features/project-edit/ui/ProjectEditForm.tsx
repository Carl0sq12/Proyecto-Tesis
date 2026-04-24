import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import type { CreateProyectoDto, EstadoProyecto } from '@entities/proyecto-tesis/model/types';

import { useProjectEditForm } from '../model/useProjectEditForm';

const ESTADOS: EstadoProyecto[] = ['En Progreso', 'Completado', 'Suspendido'];

interface ProjectEditFormProps {
  id: string;
  onSuccess?: () => void;
}

interface FieldProps {
  label: string;
  field: keyof CreateProyectoDto;
  placeholder: string;
  value: string;
  error?: string;
  onChange: (field: keyof CreateProyectoDto, value: string) => void;
  multiline?: boolean;
  keyboardType?: 'default' | 'url';
}

function Field({
  label,
  field,
  placeholder,
  value,
  error = '',
  onChange,
  multiline = false,
  keyboardType = 'default',
}: FieldProps) {
  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        autoCapitalize={field === 'repositorio_github' ? 'none' : 'sentences'}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
        onChangeText={(nextValue) => onChange(field, nextValue)}
        placeholder={placeholder}
        placeholderTextColor="#999"
        style={[
          styles.input,
          multiline && styles.inputMultiline,
          error ? styles.inputError : undefined,
        ]}
        value={value}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

export function ProjectEditForm({ id, onSuccess }: ProjectEditFormProps) {
  const { errors, form, loadError, loadingProject, saving, submit, updateField } = useProjectEditForm(id, () => {
    Alert.alert('Proyecto actualizado', 'Los cambios se guardaron correctamente.');
    onSuccess?.();
  });

  const handleSubmit = async () => {
    const result = await submit();

    if (!result.ok && result.type === 'validation') {
      Alert.alert('Formulario incompleto', 'Revisa los campos marcados en rojo.');
      return;
    }

    if (!result.ok) {
      Alert.alert('Error', result.message ?? 'No se pudo actualizar el proyecto.');
    }
  };

  if (loadingProject) {
    return (
      <View style={styles.centerState}>
        <ActivityIndicator color="#1A3A5C" size="large" />
        <Text style={styles.stateText}>Cargando proyecto...</Text>
      </View>
    );
  }

  if (loadError) {
    return (
      <View style={styles.centerState}>
        <Text style={styles.errorTitle}>No se pudo preparar la edicion</Text>
        <Text style={styles.stateText}>{loadError}</Text>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.scroll}
      keyboardDismissMode="interactive"
      keyboardShouldPersistTaps="handled"
      style={styles.container}
    >
      <Text style={styles.title}>Editar Proyecto</Text>
      <Text style={styles.subtitle}>Actualiza la informacion registrada del proyecto.</Text>

      <Field
        error={errors.titulo}
        field="titulo"
        label="Titulo del Proyecto *"
        onChange={updateField}
        placeholder="Ej: Sistema de gestion de inventarios para PYMES"
        value={form.titulo}
      />
      <Field
        error={errors.descripcion}
        field="descripcion"
        label="Descripcion"
        multiline
        onChange={updateField}
        placeholder="Describe brevemente el objetivo del proyecto..."
        value={form.descripcion}
      />
      <Field
        error={errors.autores}
        field="autores"
        label="Autores *"
        onChange={updateField}
        placeholder="Ej: Ana Torres, Luis Perez"
        value={form.autores}
      />
      <Field
        error={errors.tutor_docente}
        field="tutor_docente"
        label="Tutor Docente *"
        onChange={updateField}
        placeholder="Ej: Ing. Juan Carlos Gonzalez Msc."
        value={form.tutor_docente}
      />
      <Field
        error={errors.tecnologias_utilizadas}
        field="tecnologias_utilizadas"
        label="Tecnologias Utilizadas *"
        onChange={updateField}
        placeholder="Ej: React Native, Node.js, PostgreSQL, AWS"
        value={form.tecnologias_utilizadas}
      />
      <Field
        error={errors.fecha_inicio}
        field="fecha_inicio"
        label="Fecha de Inicio * (AAAA-MM-DD)"
        onChange={updateField}
        placeholder="Ej: 2025-03-01"
        value={form.fecha_inicio}
      />
      <Field
        error={errors.fecha_fin}
        field="fecha_fin"
        label="Fecha de Fin (AAAA-MM-DD)"
        onChange={updateField}
        placeholder="Ej: 2025-12-31"
        value={form.fecha_fin ?? ''}
      />
      <Field
        error={errors.repositorio_github}
        field="repositorio_github"
        keyboardType="url"
        label="Repositorio GitHub"
        onChange={updateField}
        placeholder="https://github.com/usuario/repositorio"
        value={form.repositorio_github ?? ''}
      />

      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Estado del Proyecto</Text>
        <View style={styles.statusContainer}>
          {ESTADOS.map((estado) => (
            <Pressable
              key={estado}
              onPress={() => updateField('estado', estado)}
              style={[
                styles.statusButton,
                form.estado === estado ? styles.statusButtonActive : undefined,
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  form.estado === estado ? styles.statusTextActive : undefined,
                ]}
              >
                {estado}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Pressable
        disabled={saving}
        onPress={handleSubmit}
        style={({ pressed }) => [
          styles.submitButton,
          saving ? styles.submitButtonDisabled : undefined,
          pressed && !saving ? styles.submitButtonPressed : undefined,
        ]}
      >
        {saving ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.submitText}>Guardar Cambios</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  scroll: { padding: 20, paddingBottom: 40 },
  centerState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: { fontSize: 22, fontWeight: '700', color: '#1A3A5C', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#666', marginBottom: 24 },
  stateText: { color: '#64748B', fontSize: 14, marginTop: 12, textAlign: 'center' },
  errorTitle: { color: '#1A1A1A', fontSize: 18, fontWeight: '700', textAlign: 'center' },
  fieldContainer: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '600', color: '#444', marginBottom: 6 },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#DDE2E8',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 12 : 10,
    fontSize: 15,
    color: '#1A1A1A',
  },
  inputMultiline: { height: 80, textAlignVertical: 'top', paddingTop: 10 },
  inputError: { borderColor: '#E74C3C', borderWidth: 1.5 },
  errorText: { color: '#E74C3C', fontSize: 12, marginTop: 4 },
  statusContainer: { flexDirection: 'row', gap: 10 },
  statusButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDE2E8',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  statusButtonActive: { backgroundColor: '#2E6DA4', borderColor: '#2E6DA4' },
  statusText: { fontSize: 13, color: '#555' },
  statusTextActive: { color: '#fff', fontWeight: '700' },
  submitButton: {
    alignItems: 'center',
    backgroundColor: '#1A3A5C',
    borderRadius: 10,
    marginTop: 10,
    paddingVertical: 16,
  },
  submitButtonDisabled: { opacity: 0.6 },
  submitButtonPressed: { opacity: 0.85 },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
