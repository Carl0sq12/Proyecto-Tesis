import { StyleSheet, Text, View } from 'react-native';

import type { User } from '@entities/user';
import { Button, TextField } from '@shared/ui';

import { useLoginForm } from '../model/useLoginForm';

interface LoginFormProps {
  onSuccess?: (user: User) => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { errors, isSubmitting, isValid, setFieldValue, submit, submitError, validateField, values } = useLoginForm({
    onSuccess,
  });
  const emailHelper =
    values.email.trim().length === 0
      ? 'Ingresa tu correo para iniciar sesion.'
      : errors.email
        ? null
        : 'Correo valido.';
  const emailHelperTone =
    values.email.trim().length === 0 ? 'neutral' : errors.email ? 'error' : 'success';

  const passwordHelper =
    values.password.length === 0
      ? 'La contrasena debe tener al menos 8 caracteres.'
      : errors.password
        ? null
        : 'Contrasena valida.';
  const passwordHelperTone =
    values.password.length === 0 ? 'neutral' : errors.password ? 'error' : 'success';

  return (
    <View style={styles.container}>
      <TextField
        autoCapitalize="none"
        error={errors.email}
        helperText={emailHelper}
        helperTone={emailHelperTone}
        keyboardType="email-address"
        label="Correo institucional"
        onBlur={() => validateField('email')}
        onChangeText={(value) => setFieldValue('email', value)}
        placeholder="usuario@esfot.edu.ec"
        value={values.email}
      />
      <TextField
        autoCapitalize="none"
        error={errors.password}
        helperText={passwordHelper}
        helperTone={passwordHelperTone}
        label="Contrasena"
        onBlur={() => validateField('password')}
        onChangeText={(value) => setFieldValue('password', value)}
        placeholder="Tu contrasena"
        secureTextEntry
        value={values.password}
      />
      {submitError ? <Text style={styles.error}>{submitError}</Text> : null}
      <Button disabled={!isValid} label="Iniciar sesion" loading={isSubmitting} onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    borderRadius: 16,
    borderWidth: 1,
    gap: 16,
    padding: 20,
  },
  error: {
    color: '#B91C1C',
    fontSize: 13,
  },
});
