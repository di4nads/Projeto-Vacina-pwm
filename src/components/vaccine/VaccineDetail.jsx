import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, Platform, KeyboardAvoidingView,
} from 'react-native';
import { COLORS } from '../../styles/colors';
import { statusConfig } from '../../styles/globalStyles';
import { globalStyles } from '../../styles/globalStyles';
import Button from '../ui/Button';

export default function VaccineDetail({ item, onClose, onToggleTaken, takenIds }) {
  if (!item) return null;

  const { vaccine, status } = item;
  const isTaken = takenIds.includes(vaccine.id);
  const [facility, setFacility] = React.useState('');
  
  const cfg = statusConfig[status] || statusConfig?.future || {};

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.absoluteOverlay}
    >
      {/* Fundo escurecido clicável para fechar ao tocar fora */}
      <TouchableOpacity 
        style={styles.backdrop} 
        activeOpacity={1} 
        onPress={onClose} 
      />

      <View style={styles.sheet}>
        {/* Header */}
        <View style={styles.sheetHeader}>
          <View style={{ flex: 1 }}>
            <View style={styles.badges}>
              <View style={[styles.badge, { backgroundColor: COLORS.primary + '22' }]}>
                <Text style={[styles.badgeText, { color: COLORS.primary }]}>{vaccine.dose}</Text>
              </View>
              <View style={[styles.badge, { backgroundColor: cfg.bg || '#E0E0E0' }]}>
                <View style={[styles.dot, { backgroundColor: cfg.dot || '#666666' }]} />
                <Text style={[styles.badgeText, { color: cfg.color || '#666666' }]}>{cfg.label || 'Pendente'}</Text>
              </View>
            </View>
            <Text style={styles.title}>{vaccine.name}</Text>
            <Text style={styles.subtitle}>{vaccine.group}</Text>
          </View>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeTxt}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* Body */}
        <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
          {/* Doenças */}
          <Section icon="🛡️" title="Doenças que previne">
            {vaccine.diseases?.map((d, i) => (
              <Text key={i} style={styles.bulletItem}>• {d}</Text>
            ))}
          </Section>

          {/* Onde tomar */}
          <Section icon="📍" title="Onde tomar">
            <Text style={styles.bodyText}>{vaccine.where}</Text>
          </Section>

          {/* Observações */}
          <Section icon="📝" title="Observações">
            <Text style={styles.bodyText}>{vaccine.observations}</Text>
          </Section>

          {/* Registro */}
          <View style={[styles.registerBox]}>
            <Text style={styles.registerTitle}>Registrar Vacinação</Text>
            {!isTaken ? (
              <>
                <Text style={globalStyles.label}>Nome da UBS (Opcional)</Text>
                <TextInput
                  placeholder="ex: UBS Santa Cecília"
                  value={facility}
                  onChangeText={setFacility}
                  style={[globalStyles.input, { marginBottom: 16 }]}
                  placeholderTextColor={COLORS.onSurfaceVariant}
                />
                <Button
                  onPress={() => { onToggleTaken(vaccine.id); onClose(); }}
                  style={{ width: '100%' }}
                >
                  ✓ Marcar como Tomada
                </Button>
                <Text style={styles.hint}>
                  Esta marcação será persistida no histórico local do app.
                </Text>
              </>
            ) : (
              <View style={styles.doneBox}>
                <Text style={styles.doneEmoji}>✅</Text>
                <Text style={styles.doneTitle}>Vacina Registrada!</Text>
                <Text style={styles.doneSub}>O histórico foi atualizado.</Text>
                <Button
                  variant="ghost"
                  onPress={() => onToggleTaken(vaccine.id)}
                  style={{ borderColor: COLORS.error, marginTop: 12 }}
                >
                  <Text style={{ color: COLORS.error }}>Desfazer Registro</Text>
                </Button>
              </View>
            )}
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

function Section({ icon, title, children }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionIcon}>{icon}</Text>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  absoluteOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 99999, // Força ficar na frente de qualquer outra coisa na tela
    justifyContent: 'flex-end',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Escurece o fundo de verdade
  },
  sheet: {
    backgroundColor: '#FFFFFF', // Força um fundo branco sólido para não vazar texto
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '85%',
    width: '100%',
    elevation: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  sheetHeader: {
    backgroundColor: COLORS.primaryContainer || '#E1F5FE',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  badges: { flexDirection: 'row', gap: 8, marginBottom: 10, flexWrap: 'wrap' },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    gap: 4,
  },
  badgeText: { fontSize: 11, fontWeight: '700' },
  dot: { width: 6, height: 6, borderRadius: 3 },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.onPrimaryContainer || '#000',
    marginBottom: 2,
  },
  subtitle: { fontSize: 13, color: COLORS.onSurfaceVariant },
  closeBtn: {
    padding: 8,
    marginLeft: 8,
  },
  closeTxt: { fontSize: 18, color: COLORS.onSurfaceVariant },
  body: { padding: 20, paddingBottom: 40 },
  section: { marginBottom: 20 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 6 },
  sectionIcon: { fontSize: 16 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: COLORS.onSurface },
  bodyText: { fontSize: 14, color: COLORS.onSurfaceVariant, lineHeight: 22 },
  bulletItem: { fontSize: 14, color: COLORS.onSurfaceVariant, lineHeight: 24 },
  registerBox: {
    backgroundColor: COLORS.surfaceContainerLow || '#F5F5F5',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  registerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.onSurface,
    marginBottom: 16,
  },
  hint: { fontSize: 11, color: COLORS.onSurfaceVariant, textAlign: 'center', marginTop: 8 },
  doneBox: { alignItems: 'center', paddingVertical: 12 },
  doneEmoji: { fontSize: 44, marginBottom: 8 },
  doneTitle: { fontSize: 16, fontWeight: '700', color: COLORS.secondary },
  doneSub: { fontSize: 12, color: COLORS.onSurfaceVariant, marginTop: 4 },
});