import React from 'react';
import { View, Text, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { COLORS } from '../styles/colors';
import { computeStats } from '../services/vaccineService';
import { getAgeMonths, formatAge } from '../utils/ageUtils';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import VaccineStatusBadge from '../components/VaccineStatusBadge';

export default function Home({ child, onAddChild }) {
  const { width } = useWindowDimensions();
  const isTablet = width >= 600;

  const ageMonths = child ? getAgeMonths(child.dob) : null;
  const stats = child ? computeStats(child, ageMonths) : null;

  const steps = [
    { n: '1', text: 'Cadastre a criança com nome, data de nascimento e sexo.' },
    { n: '2', text: 'Acompanhe vacinas tomadas, próximas, atrasadas e futuras automaticamente.' },
    { n: '3', text: 'Registre cada vacinação diretamente no calendário e mantenha a persistência local.' },
  ];

  return (
    <ScrollView
      contentContainerStyle={[styles.container, isTablet && styles.containerTablet]}
      showsVerticalScrollIndicator={false}
    >
      <Card>
        <Text style={styles.title}>Bem-vindo ao BabyDose</Text>
        <Text style={styles.subtitle}>
          Um espaço para acompanhar o calendário vacinal infantil com dados reais do
          Calendário Nacional de Vacinação do Ministério da Saúde.
        </Text>

        {!child ? (
          <View style={{ marginTop: 16 }}>
            <Text style={styles.emptyText}>
              Cadastre uma criança para começar a calcular automaticamente o calendário de vacinas.
            </Text>
            <Button onPress={onAddChild} style={{ marginTop: 12 }}>
              Cadastrar Criança
            </Button>
          </View>
        ) : (
          <View style={{ marginTop: 16 }}>
            {/* Info cards — side by side on tablet */}
            <View style={[styles.infoRow, isTablet && styles.infoRowTablet]}>
              <Card style={[styles.infoCard, { marginBottom: isTablet ? 0 : 12 }]}>
                <Text style={styles.infoLabel}>Criança</Text>
                <Text style={styles.infoValue}>{child.name}</Text>
                <Text style={styles.infoMeta}>
                  {formatAge(child.dob)} • {child.sex || 'Sexo não informado'}
                </Text>
              </Card>

              <Card style={styles.infoCard}>
                <Text style={styles.infoLabel}>Progresso de Vacinação</Text>
                <Text style={styles.infoValue}>
                  {stats ? `${Math.round((stats.taken / stats.total) * 100)}%` : '0%'}
                </Text>
                <View style={styles.badges}>
                  {['taken', 'upcoming', 'delayed', 'future'].map((s) => (
                    <VaccineStatusBadge key={s} status={s} />
                  ))}
                </View>
              </Card>
            </View>

            <Text style={[styles.emptyText, { marginTop: 8, marginBottom: 12 }]}>
              O calendário é calculado automaticamente com base na data de nascimento.
              Marque as vacinas como tomadas para atualizar o histórico e o progresso.
            </Text>

            {steps.map((st) => (
              <View key={st.n} style={styles.step}>
                <Text style={styles.stepNum}>Passo {st.n}</Text>
                <Text style={styles.stepText}>{st.text}</Text>
              </View>
            ))}
          </View>
        )}
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 32 },
  containerTablet: { paddingHorizontal: 32 },
  title: { fontSize: 24, fontWeight: '700', color: COLORS.primary, marginBottom: 8 },
  subtitle: { fontSize: 14, color: COLORS.onSurfaceVariant, lineHeight: 22 },
  emptyText: { fontSize: 14, color: COLORS.onSurfaceVariant, lineHeight: 22 },
  infoRow: { flexDirection: 'column' },
  infoRowTablet: { flexDirection: 'row', gap: 12 },
  infoCard: { flex: 1, padding: 16 },
  infoLabel: { fontSize: 12, fontWeight: '700', color: COLORS.onSurfaceVariant },
  infoValue: { fontSize: 18, fontWeight: '700', color: COLORS.onSurface, marginTop: 4 },
  infoMeta: { fontSize: 12, color: COLORS.onSurfaceVariant, marginTop: 4 },
  badges: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 },
  step: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
  },
  stepNum: { fontWeight: '700', fontSize: 14, color: COLORS.onSurface, marginBottom: 4 },
  stepText: { fontSize: 13, color: COLORS.onSurfaceVariant, lineHeight: 20 },
});
