import React, { useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { COLORS } from '../styles/colors';
import { statusConfig } from '../styles/globalStyles';
import Card from '../components/ui/Card';
import VaccineGroup from '../components/vaccine/VaccineGroup';
import { getAgeMonths } from '../utils/ageUtils';
import { getVaccineGroups, computeStats } from '../services/vaccineService';

const LEGEND = [
  { status: 'taken',    label: 'Tomada'  },
  { status: 'upcoming', label: 'Próxima' },
  { status: 'delayed',  label: 'Atrasada'},
  { status: 'future',   label: 'Futura'  },
];

export default function VaccinationCalendar({ child, onToggleTaken, setSelectedVaccine }) {
  const { width } = useWindowDimensions();
  const isTablet = width >= 600;
  const cols = isTablet ? 2 : 1;

  const ageMonths = child ? getAgeMonths(child.dob) : null;
  const groups    = useMemo(() => getVaccineGroups(), []);
  const stats     = child ? computeStats(child, ageMonths) : null;
  const takenPct  = stats ? Math.round((stats.taken / stats.total) * 100) : 0;

  if (!child) {
    return (
      <Card style={{ margin: 16, padding: 40, alignItems: 'center' }}>
        <Text style={{ color: COLORS.onSurfaceVariant, textAlign: 'center' }}>
          Cadastre uma criança para ver o calendário vacinal.
        </Text>
      </Card>
    );
  }

  // Split groups into columns for tablet
  const leftGroups  = isTablet ? groups.filter((_, i) => i % 2 === 0) : groups;
  const rightGroups = isTablet ? groups.filter((_, i) => i % 2 !== 0) : [];

  return (
    <ScrollView
      contentContainerStyle={[styles.container, isTablet && styles.containerTablet]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={[styles.header, isTablet && styles.headerTablet]}>
        <View>
          <Text style={styles.title}>Calendário de Vacinação</Text>
          <Text style={styles.subtitle}>
            {child.name} • {ageMonths ?? 0} meses
          </Text>
        </View>
        <View style={[styles.statsRow, isTablet && styles.statsRowTablet]}>
          <Card style={[styles.statCard, { marginRight: 8 }]}>
            <Text style={styles.statLabel}>Progresso</Text>
            <Text style={styles.statValue}>{takenPct}%</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statLabel}>Atrasadas</Text>
            <Text style={[styles.statValue, { color: COLORS.error }]}>{stats?.delayed ?? 0}</Text>
          </Card>
        </View>
      </View>

      {/* Legend — CORRIGIDO COM DEFENSA PARA EVITAR O RENDER ERROR */}
      <View style={styles.legend}>
        {LEGEND.map(({ status, label }) => {
          // Se statusConfig[status] não existir, evita quebrar usando o plano B (future) ou um objeto vazio
          const cfg = statusConfig[status] || statusConfig?.future || {};
          
          // Define cores reserva caso o arquivo globalStyles não responda a tempo
          const dotColor = cfg.bg || '#E0E0E0';
          const textColor = cfg.color || '#666666';

          return (
            <View key={status} style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: dotColor }]} />
              <Text style={[styles.legendLabel, { color: textColor }]}>{label}</Text>
            </View>
          );
        })}
      </View>

      {/* Vaccine groups */}
      {isTablet ? (
        <View style={styles.twoCol}>
          <View style={styles.col}>
            {leftGroups.map((group) => (
              <VaccineGroup
                key={group.label}
                group={group}
                ageMonths={ageMonths}
                takenIds={child.takenIds || []}
                onSelectVaccine={setSelectedVaccine}
              />
            ))}
          </View>
          <View style={styles.col}>
            {rightGroups.map((group) => (
              <VaccineGroup
                key={group.label}
                group={group}
                ageMonths={ageMonths}
                takenIds={child.takenIds || []}
                onSelectVaccine={setSelectedVaccine}
              />
            ))}
          </View>
        </View>
      ) : (
        groups.map((group) => (
          <VaccineGroup
            key={group.label}
            group={group}
            ageMonths={ageMonths}
            takenIds={child.takenIds || []}
            onSelectVaccine={setSelectedVaccine}
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 32 },
  containerTablet: { paddingHorizontal: 32 },
  header: { marginBottom: 16 },
  headerTablet: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.primary },
  subtitle: { fontSize: 14, color: COLORS.onSurfaceVariant, marginTop: 4 },
  statsRow: { flexDirection: 'row', marginTop: 12 },
  statsRowTablet: { marginTop: 0 },
  statCard: { padding: 14, minWidth: 90, marginBottom: 0 },
  statLabel: { fontSize: 11, color: COLORS.onSurfaceVariant },
  statValue: { fontSize: 20, fontWeight: '700', marginTop: 4 },
  legend: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 16, gap: 12 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 12, height: 12, borderRadius: 6 },
  legendLabel: { fontSize: 13, fontWeight: '600' },
  twoCol: { flexDirection: 'row', gap: 12 },
  col: { flex: 1 },
});