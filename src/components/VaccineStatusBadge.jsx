import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { statusConfig } from '../styles/globalStyles';

export default function VaccineStatusBadge({ status }) {
  // Pega a configuração do status atual. 
  // Se não achar, tenta pegar o 'future'. 
  // Se o 'future' também não existir, cria um objeto padrão de segurança vazio {}
  const cfg = statusConfig[status] || statusConfig?.future || {};

  // Se mesmo assim não encontrar as propriedades bg, color ou label, usa cores padrão cinza de segurança
  const backgroundColor = cfg.bg || '#E0E0E0'; 
  const textColor = cfg.color || '#666666';
  const label = cfg.label || status || 'Pendente';

  return (
    <View style={[styles.badge, { backgroundColor: backgroundColor }]}>
      <Text style={[styles.text, { color: textColor }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginRight: 6,
    marginBottom: 6,
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
  },
});