import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../styles/colors';
import { getVaccineStatus } from '../../services/vaccineService';
import VaccineCard from './VaccineCard';

export default function VaccineGroup({ group, ageMonths, takenIds, onSelectVaccine }) {
  const groupStatuses = group.vaccines.map((v) => getVaccineStatus(v, ageMonths, takenIds));
  const hasDelayed  = groupStatuses.includes('delayed');
  const allTaken    = groupStatuses.every((st) => st === 'taken');
  const hasUpcoming = groupStatuses.includes('upcoming');

  const groupLabel = allTaken ? 'Concluído' : hasDelayed ? 'Em Atraso' : hasUpcoming ? 'Próxima Parada' : 'Futuro';
  const groupColor = allTaken ? COLORS.secondary : hasDelayed ? COLORS.error : hasUpcoming ? COLORS.tertiary : COLORS.outline;
  const borderColor = hasDelayed ? COLORS.error : hasUpcoming ? COLORS.tertiaryContainer : 'transparent';
  const titleColor = hasDelayed ? COLORS.error : hasUpcoming ? COLORS.tertiary : COLORS.onSurface;

  return (
    <View style={[styles.card, { borderColor, borderWidth: 2 }]}>
      <View style={styles.header}>
        <Text style={[styles.groupLabel, { color: titleColor }]}>{group.label}</Text>
        <Text style={[styles.statusLabel, { color: groupColor }]}>{groupLabel}</Text>
      </View>
      {group.vaccines.map((vaccine) => {
        const status = getVaccineStatus(vaccine, ageMonths, takenIds);
        return (
          <VaccineCard
            key={vaccine.id}
            vaccine={vaccine}
            status={status}
            ageMonths={ageMonths}
            onPress={() => onSelectVaccine({ vaccine, status })}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surfaceContainerLowest,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#1c648e',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  groupLabel: {
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
  },
  statusLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
});
