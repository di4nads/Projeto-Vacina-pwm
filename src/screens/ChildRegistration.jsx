import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Alert, StyleSheet, useWindowDimensions,
} from 'react-native';
import { COLORS } from '../styles/colors';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ChildForm from '../components/ChildForm';
import { formatAge } from '../utils/ageUtils';

// 1. FUNÇÃO MÁSCARA: Transforma "15062023" em "15/06/2023" automaticamente
function aplicarMascaraData(value) {
  if (!value) return value;
  const apenasNumeros = value.replace(/\D/g, '');
  if (apenasNumeros.length <= 2) return apenasNumeros;
  if (apenasNumeros.length <= 4) {
    return `${apenasNumeros.slice(0, 2)}/${apenasNumeros.slice(2)}`;
  }
  return `${apenasNumeros.slice(0, 2)}/${apenasNumeros.slice(2, 4)}/${apenasNumeros.slice(4, 8)}`;
}

// Converte "15/06/2023" para "2023-06-15" (Para o estado interno/banco de dados)
function dataBrParaUs(dataBr) {
  if (!dataBr || !dataBr.includes('/')) return dataBr;
  return dataBr.split('/').reverse().join('-');
}

// Converte "2023-06-15" para "15/06/2023" (Para exibir visualmente ao editar)
function dataUsParaBr(dataUs) {
  if (!dataUs || !dataUs.includes('-')) return dataUs;
  return dataUs.split('-').reverse().join('/');
}

export default function ChildRegistration({
  children, selectedChildId, setSelectedChildId, setChildren,
}) {
  const { width } = useWindowDimensions();
  const isTablet = width >= 600;

  const [mode, setMode] = useState('list');
  const [name, setName] = useState('');
  const [dob,  setDob]  = useState(''); // Este estado agora vai guardar no formato DD/MM/AAAA
  const [sex,  setSex]  = useState('');
  const [dobError, setDobError] = useState('');

  const selectedChild = children.find((c) => c.id === selectedChildId) || children[0] || null;

  // 2. VALIDAÇÃO ATUALIZADA: Agora valida o formato DD/MM/AAAA
  function validateDob(value) {
    if (!value) return 'Data de nascimento obrigatória.';
    
    // Valida o formato brasileiro DD/MM/AAAA
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) return 'Formato: DD/MM/AAAA (ex: 15/06/2023)';
    
    // Converte temporariamente para criar o objeto Date nativo do JS
    const dataUs = dataBrParaUs(value);
    const date = new Date(dataUs + 'T00:00:00'); // Evita problemas de fuso horário
    
    if (isNaN(date.getTime())) return 'Data inválida.';
    
    const today = new Date(); today.setHours(0, 0, 0, 0);
    if (date > today) return 'A data de nascimento não pode ser no futuro.';
    
    const limit = new Date(); limit.setFullYear(limit.getFullYear() - 18);
    if (date < limit) return 'Esta agenda é para crianças de até 18 anos.';
    
    return '';
  }

  function openAdd() { setName(''); setDob(''); setSex(''); setDobError(''); setMode('add'); }
  
  function openEdit(child) { 
    setName(child.name); 
    setDob(dataUsParaBr(child.dob)); // 3. Carrega a data americana convertida para BR na tela
    setSex(child.sex || ''); 
    setDobError(''); 
    setMode('edit'); 
  }

  function handleSave() {
    const err = validateDob(dob);
    if (err) { setDobError(err); return; }
    if (!name.trim()) return;

    // Converte o estado que está em BR para formato US para fazer o salvamento idêntico ao anterior
    const dobUs = dataBrParaUs(dob);

    const duplicate = children.find(
      (c) => c.name.trim().toLowerCase() === name.trim().toLowerCase()
        && c.dob === dobUs
        && (mode === 'add' || c.id !== selectedChildId)
    );
    if (duplicate) { setDobError('Já existe uma criança com esse nome e data de nascimento.'); return; }

    if (mode === 'add') {
      const newChild = {
        id: Math.random().toString(36).slice(2),
        name: name.trim(), 
        dob: dobUs, // Salva em AAAA-MM-DD para manter a compatibilidade
        sex: sex || 'Não informado', 
        takenIds: [],
      };
      setChildren((prev) => [...prev, newChild]);
      setSelectedChildId(newChild.id);
    } else {
      setChildren((prev) =>
        prev.map((c) => c.id === selectedChildId ? { ...c, name: name.trim(), dob: dobUs, sex: sex || 'Não informado' } : c)
      );
    }
    setMode('list');
  }

  function handleDelete(child) {
    Alert.alert(
      'Remover Criança',
      `Remover "${child.name}" e todo o histórico vacinal? Esta ação não pode ser desfeita.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover', style: 'destructive',
          onPress: () => {
            const remaining = children.filter((c) => c.id !== child.id);
            setChildren(remaining);
            setSelectedChildId(remaining[0]?.id || null);
            setMode('list');
          },
        },
      ]
    );
  }

  return (
    <ScrollView
      contentContainerStyle={[styles.container, isTablet && styles.containerTablet]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Cadastro da Criança</Text>
      <Text style={styles.subtitle}>Salve perfis e mantenha histórico e calendário sempre atualizados.</Text>

      {/* Lista */}
      <View style={{ marginBottom: 16 }}>
        {children.map((child) => {
          const selected = selectedChild?.id === child.id;
          return (
            <TouchableOpacity
              key={child.id}
              onPress={() => { setSelectedChildId(child.id); setMode('list'); }}
              activeOpacity={0.8}
              style={[styles.childRow, selected && styles.childRowSelected]}
            >
              <View style={styles.avatar}>
                <Text style={{ fontSize: 22 }}>👶</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.childName}>{child.name}</Text>
                <Text style={styles.childMeta}>{formatAge(child.dob)} · {child.sex}</Text>
              </View>
              <View style={styles.rowActions}>
                <TouchableOpacity
                  onPress={() => { setSelectedChildId(child.id); openEdit(child); }}
                  style={[styles.actionBtn, { backgroundColor: COLORS.primaryContainer }]}
                >
                  <Text>✏️</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleDelete(child)}
                  style={[styles.actionBtn, { backgroundColor: COLORS.errorContainer }]}
                >
                  <Text>🗑️</Text>
                </TouchableOpacity>
              </View>
              {selected && <Text style={{ color: COLORS.primary, fontSize: 20, marginLeft: 4 }}>✓</Text>}
            </TouchableOpacity>
          );
        })}
        <Button variant="secondary" onPress={openAdd} style={{ marginTop: 4 }}>
          + Nova Criança
        </Button>
      </View>

      {/* Formulário */}
      {(mode === 'add' || mode === 'edit') && (
        <Card>
          <Text style={styles.formTitle}>
            {mode === 'add' ? 'Nova Criança' : `Editar — ${selectedChild?.name}`}
          </Text>
          <Text style={styles.formSub}>
            Informe os dados básicos para{' '}
            {mode === 'add' ? 'iniciar o acompanhamento' : 'atualizar o perfil'}.
          </Text>
          <ChildForm
            name={name} setName={setName}
            // Aplica a máscara em tempo real ao digitar
            dob={dob} setDob={(v) => { 
              const mascarada = aplicarMascaraData(v);
              setDob(mascarada); 
              setDobError(validateDob(mascarada)); 
            }}
            sex={sex} setSex={setSex}
            dobError={dobError}
            onSave={handleSave}
            onCancel={() => setMode('list')}
            saveLabel={mode === 'add' ? '💾 Salvar Cadastro' : '💾 Salvar Alterações'}
          />
        </Card>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  containerTablet: { paddingHorizontal: 40 },
  title: { fontSize: 24, fontWeight: '700', color: COLORS.primary, textAlign: 'center', marginBottom: 6 },
  subtitle: { fontSize: 14, color: COLORS.onSurfaceVariant, textAlign: 'center', marginBottom: 20 },
  childRow: {
    backgroundColor: COLORS.surfaceContainerLowest,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#1c648e',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  childRowSelected: { borderColor: COLORS.primary },
  avatar: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: COLORS.secondaryContainer,
    alignItems: 'center', justifyContent: 'center',
    marginRight: 12,
  },
  childName: { fontSize: 15, fontWeight: '700', color: COLORS.onSurface },
  childMeta: { fontSize: 12, color: COLORS.onSurfaceVariant, marginTop: 2 },
  rowActions: { flexDirection: 'row', gap: 8 },
  actionBtn: { borderRadius: 8, padding: 8 },
  formTitle: { fontSize: 20, fontWeight: '700', color: COLORS.onSurface, marginBottom: 6 },
  formSub: { fontSize: 13, color: COLORS.onSurfaceVariant, marginBottom: 18 },
});