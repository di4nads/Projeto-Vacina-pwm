import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Linking, StyleSheet, useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../styles/colors';
import { FAQ } from '../data/faq';
import { MYTHS } from '../data/myths';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const OFFICIAL_CHANNELS = [
  {
    icon: '📅',
    title: 'Calendário Nacional',
    desc: 'Consulte o cronograma oficial de vacinação do Ministério da Saúde para todas as idades.',
    link: 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/c/calendario-nacional-de-vacinacao',
    linkLabel: 'Acessar Portal do Governo →',
    bg: COLORS.primaryContainer,
  },
  {
    icon: '💚',
    title: 'e-SUS Vacinação',
    desc: 'Acompanhe seu histórico digital e verifique a situação vacinal no sistema integrado de saúde.',
    link: 'https://meuvacina.saude.gov.br/',
    linkLabel: 'Ver Carteira Digital →',
    bg: COLORS.secondaryContainer,
  },
];

export default function Insights() {
  const [openFaq, setOpenFaq] = useState(null);
  const { width } = useWindowDimensions();
  const isTablet = width >= 600;

  return (
    <ScrollView
      contentContainerStyle={[styles.container, isTablet && styles.containerTablet]}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero */}
      <LinearGradient
        colors={[COLORS.primaryContainer, COLORS.surfaceContainerLowest]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <View style={[styles.heroContent, isTablet && styles.heroContentTablet]}>
          <View style={{ flex: 1 }}>
            <Text style={styles.heroTitle}>Informação que Protege e Salva Vidas</Text>
            <Text style={styles.heroDesc}>
              A vacinação infantil é o pilar fundamental para um crescimento saudável.
              Proteja quem você ama contra doenças evitáveis.
            </Text>
            <View style={styles.heroButtons}>
              <Button onPress={() => Linking.openURL(OFFICIAL_CHANNELS[0].link)}>
                🛡️ Calendário Oficial
              </Button>
              <Button
                variant="ghost"
                onPress={() => Linking.openURL('https://www.gov.br/saude')}
                style={{ marginTop: isTablet ? 0 : 8, marginLeft: isTablet ? 8 : 0 }}
              >
                Portal do Ministério
              </Button>
            </View>
          </View>
          <Text style={styles.heroEmoji}>🏥</Text>
        </View>
      </LinearGradient>

      {/* Canais oficiais */}
      <Text style={styles.sectionTitle}>Canais Oficiais do Governo</Text>
      <View style={isTablet ? styles.twoCol : null}>
        {OFFICIAL_CHANNELS.map((ch) => (
          <Card key={ch.title} style={[styles.channelCard, isTablet && styles.channelCardTablet]}>
            <View style={[styles.channelIcon, { backgroundColor: ch.bg }]}>
              <Text style={{ fontSize: 22 }}>{ch.icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.channelTitle}>{ch.title}</Text>
              <Text style={styles.channelDesc}>{ch.desc}</Text>
              <TouchableOpacity onPress={() => Linking.openURL(ch.link)}>
                <Text style={styles.channelLink}>{ch.linkLabel}</Text>
              </TouchableOpacity>
            </View>
          </Card>
        ))}
      </View>

      {/* Mitos */}
      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Mitos vs. Verdades</Text>
        <View style={styles.sourceBadge}>
          <Text style={styles.sourceText}>Fonte: OMS / Min. Saúde</Text>
        </View>
      </View>
      <View style={isTablet ? styles.twoCol : null}>
        {MYTHS.map((m, i) => (
          <Card key={i} style={[styles.mythCard, isTablet && styles.mythCardTablet]}>
            <Text style={styles.verdictLabel}>VEREDITO: {m.verdict}</Text>
            <Text style={styles.mythTitle}>"{m.myth}"</Text>
            <Text style={styles.mythText}>{m.explanation}</Text>
          </Card>
        ))}
      </View>

      {/* FAQ */}
      <Text style={styles.sectionTitle}>Perguntas Frequentes</Text>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {FAQ.map((item, i) => (
          <View
            key={i}
            style={[styles.faqItem, i < FAQ.length - 1 && styles.faqBorder]}
          >
            <TouchableOpacity
              onPress={() => setOpenFaq(openFaq === i ? null : i)}
              style={styles.faqHeader}
              activeOpacity={0.7}
            >
              <Text style={styles.faqQ}>{item.q}</Text>
              <Text style={[styles.faqArrow, openFaq === i && styles.faqArrowOpen]}>⌄</Text>
            </TouchableOpacity>
            {openFaq === i && (
              <View style={styles.faqBody}>
                <Text style={styles.faqA}>{item.a}</Text>
              </View>
            )}
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  containerTablet: { paddingHorizontal: 32 },
  hero: { borderRadius: 16, padding: 20, marginBottom: 20 },
  heroContent: { flexDirection: 'column' },
  heroContentTablet: { flexDirection: 'row', alignItems: 'center' },
  heroTitle: { fontSize: 20, fontWeight: '700', color: COLORS.primary, marginBottom: 8 },
  heroDesc: { fontSize: 13, color: COLORS.onSurfaceVariant, lineHeight: 20, marginBottom: 14 },
  heroButtons: { flexDirection: 'column' },
  heroEmoji: { fontSize: 64, textAlign: 'center', marginTop: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.onSurface, marginBottom: 12 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sourceBadge: {
    backgroundColor: COLORS.tertiaryContainer, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999,
  },
  sourceText: { fontSize: 11, fontWeight: '700', color: COLORS.onTertiaryContainer },
  twoCol: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  channelCard: { flexDirection: 'row', gap: 14, alignItems: 'flex-start' },
  channelCardTablet: { flex: 1, minWidth: 260 },
  channelIcon: { width: 44, height: 44, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  channelTitle: { fontSize: 14, fontWeight: '700', color: COLORS.onSurface, marginBottom: 4 },
  channelDesc: { fontSize: 12, color: COLORS.onSurfaceVariant, lineHeight: 18, marginBottom: 6 },
  channelLink: { fontSize: 12, fontWeight: '600', color: COLORS.primary },
  mythCard: { borderLeftWidth: 4, borderLeftColor: COLORS.error },
  mythCardTablet: { flex: 1, minWidth: 260 },
  verdictLabel: { fontSize: 11, fontWeight: '700', color: COLORS.error, letterSpacing: 0.5, marginBottom: 6 },
  mythTitle: { fontSize: 14, fontWeight: '700', color: COLORS.onSurface, marginBottom: 8, lineHeight: 20 },
  mythText: { fontSize: 13, color: COLORS.onSurfaceVariant, lineHeight: 20 },
  faqItem: {},
  faqBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.surfaceVariant },
  faqHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  faqQ: { flex: 1, fontSize: 14, fontWeight: '600', color: COLORS.onSurface, paddingRight: 8 },
  faqArrow: { fontSize: 18, color: COLORS.primary },
  faqArrowOpen: { transform: [{ rotate: '180deg' }] },
  faqBody: { paddingHorizontal: 16, paddingBottom: 16 },
  faqA: { fontSize: 13, color: COLORS.onSurfaceVariant, lineHeight: 20 },
});
