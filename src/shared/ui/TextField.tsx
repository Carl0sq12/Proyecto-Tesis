import { StyleSheet, Text, TextInput, View, type KeyboardTypeOptions } from 'react-native';

interface TextFieldProps {
  label: string;
  value: string;
  placeholder?: string;
  error?: string | null;
  helperText?: string | null;
  helperTone?: 'neutral' | 'success' | 'error';
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  onChangeText: (value: string) => void;
  onBlur?: () => void;
}

export function TextField({
  label,
  value,
  placeholder,
  error,
  helperText,
  helperTone = 'neutral',
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  onChangeText,
  onBlur,
}: TextFieldProps) {
  const supportingTone = error ? 'error' : helperTone;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        autoCapitalize={autoCapitalize}
        keyboardType={keyboardType}
        onBlur={onBlur}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#94A3B8"
        secureTextEntry={secureTextEntry}
        style={[styles.input, error ? styles.inputError : undefined]}
        value={value}
      />
      {error || helperText ? (
        <Text
          style={[
            styles.supportingText,
            supportingTone === 'error'
              ? styles.error
              : supportingTone === 'success'
                ? styles.success
                : styles.neutral,
          ]}
        >
          {error ?? helperText}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  label: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderColor: '#CBD5E1',
    borderRadius: 10,
    borderWidth: 1,
    color: '#0F172A',
    fontSize: 15,
    minHeight: 48,
    paddingHorizontal: 14,
  },
  inputError: {
    borderColor: '#DC2626',
  },
  supportingText: {
    fontSize: 12,
  },
  neutral: {
    color: '#64748B',
  },
  success: {
    color: '#15803D',
  },
  error: {
    color: '#DC2626',
  },
});
