import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../../styles/colors';
import { statusConfig } from '../../styles/globalStyles';

const STATUS_EMOJI = {
  taken: '✅',
  delayed: '🔴',
  upcoming: '⏰',
  future: '🔵',
};

export default function VaccineCard({ vaccine, status, ageMonths, onPress }) {
  // SEGURANÇA: Se não achar o status atual, tenta usar o 'future'. 
  // Se nem o 'future' existir, usa um objeto vazio {} para evitar o Render Error.
  const cfg = statusConfig[status] || statusConfig?.future || {};

  // Define cores e emojis reserva caso o status venha quebrado ou nulo
  const borderColor = cfg.dot || '#E0E0E0';
  const backgroundColor = cfg.bg || '#F5F5F5';
  const emoji = STATUS_EMOJI[status] || '❓';

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      style={[styles.card, { borderLeftColor: borderColor }]}
    >
      <View style={[styles.icon, { backgroundColor: backgroundColor }]}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{vaccine.name}</Text>
        <Text
          style={[
            styles.sub,
            { color: status === 'delayed' ? COLORS.error : COLORS.onSurfaceVariant },
          ]}
        >
          {status === 'delayed' && ageMonths !== null && vaccine.groupMonths !== undefined
            ? `Atrasada ${ageMonths - vaccine.groupMonths} meses`
            : vaccine.dose}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 10,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 3,
    marginBottom: 8,
  },
  icon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  emoji: { fontSize: 14 },
  info: { flex: 1 },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.onSurface,
    marginBottom: 2,
  },
  sub: { fontSize: 12 },
});