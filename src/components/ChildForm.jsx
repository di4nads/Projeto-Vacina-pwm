import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { COLORS } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';
import Button from './ui/Button';

export default function ChildForm({
  name, setName, dob, setDob, sex, setSex,
  dobError, onSave, onCancel, saveLabel = 'Salvar Cadastro',
}) {
  const isValid = name.trim() && dob && !dobError;

  const SEX_OPTIONS = ['', 'Feminino', 'Masculino', 'Outro'];
  const SEX_LABELS  = ['Não informado', 'Feminino', 'Masculino', 'Outro'];

  function cycleSex() {
    const idx = SEX_OPTIONS.indexOf(sex);
    const next = (idx + 1) % SEX_OPTIONS.length;
    setSex(SEX_OPTIONS[next]);
  }

  return (
    <View>
      {/* Nome */}
      <View style={styles.field}>
        <Text style={globalStyles.label}>Nome Completo</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Ex: Arthur Benício Soares"
          placeholderTextColor={COLORS.onSurfaceVariant}
          style={globalStyles.input}
        />
        {!name.trim() && name !== '' && (
          <Text style={globalStyles.errorText}>Nome é obrigatório.</Text>
        )}
      </View>

      {/* Data de Nascimento (Modificado para o padrão BR) */}
      <View style={styles.field}>
        <Text style={globalStyles.label}>Data de Nascimento (DD/MM/AAAA)</Text>
        <TextInput
          value={dob}
          onChangeText={setDob}
          placeholder="Ex: 15/06/2023"
          placeholderTextColor={COLORS.onSurfaceVariant}
          keyboardType="numeric"
          maxLength={10}
          style={[
            globalStyles.input,
            dobError ? { borderWidth: 1.5, borderColor: COLORS.error } : {},
          ]}
        />
        {dobError ? (
          <Text style={globalStyles.errorText}>{dobError}</Text>
        ) : null}
      </View>

      {/* Sexo */}
      <View style={styles.field}>
        <Text style={globalStyles.label}>Sexo (opcional)</Text>
        <TouchableOpacity onPress={cycleSex} style={[globalStyles.input, styles.sexPicker]}>
          <Text style={{ color: COLORS.onSurface, fontSize: 16, fontWeight: '500' }}>
            {SEX_LABELS[SEX_OPTIONS.indexOf(sex)] || 'Não informado'}
          </Text>
          <Text style={{ color: COLORS.onSurfaceVariant }}>▾</Text>
        </TouchableOpacity>
      </View>

      {/* Botões */}
      <View style={styles.actions}>
        <Button variant="ghost" onPress={onCancel} style={{ flex: 1 }}>
          Cancelar
        </Button>
        <Button onPress={onSave} disabled={!isValid} style={{ flex: 1 }}>
          {saveLabel}
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { marginBottom: 18 },
  sexPicker: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
});