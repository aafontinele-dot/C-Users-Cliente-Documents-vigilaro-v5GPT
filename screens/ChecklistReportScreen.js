import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Share } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

export default function ChecklistReportScreen({ route, navigation }) {
  const { comodo, itens = [], observacoes, progresso } = route.params || {};
  const { theme } = useTheme();

  if (!comodo || !itens) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 18, textAlign: 'center' }}>
          Erro ao carregar relatório. Por favor, volte e tente novamente.
        </Text>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ marginTop: 20, padding: 15, backgroundColor: '#6200EE', borderRadius: 8 }}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const concluidos = itens.filter(i => i.ok).length;
  const pendentes = itens.filter(i => !i.ok).length;

  const itensPorPrioridade = {
    Alta: itens.filter(i => i.prioridade === 'Alta'),
    Média: itens.filter(i => i.prioridade === 'Média'),
    Baixa: itens.filter(i => i.prioridade === 'Baixa')
  };

  const pendentesPorPrioridade = {
    Alta: itensPorPrioridade.Alta.filter(i => !i.ok).length,
    Média: itensPorPrioridade.Média.filter(i => !i.ok).length,
    Baixa: itensPorPrioridade.Baixa.filter(i => !i.ok).length
  };

  const compartilhar = async () => {
    const texto = `
📋 Relatório - ${comodo.nome}

✅ Concluídos: ${concluidos}/${itens.length} (${progresso}%)
❌ Pendentes: ${pendentes}

🔴 Alta Prioridade: ${pendentesPorPrioridade.Alta} pendentes
🟡 Média Prioridade: ${pendentesPorPrioridade.Média} pendentes
🟢 Baixa Prioridade: ${pendentesPorPrioridade.Baixa} pendentes

${observacoes ? `📝 Observações:\n${observacoes}\n` : ''}
Gerado pelo Vigilaro Care
    `.trim();

    try {
      await Share.share({ message: texto });
    } catch (error) {
      console.log('Erro ao compartilhar:', error);
    }
  };

  const getStatus = () => {
    if (progresso === 100) return { emoji: '🎉', texto: 'Excelente!', cor: theme.success };
    if (progresso >= 80) return { emoji: '👍', texto: 'Muito Bom', cor: '#4CAF50' };
    if (progresso >= 60) return { emoji: '👌', texto: 'Bom', cor: '#8BC34A' };
    if (progresso >= 40) return { emoji: '⚠️', texto: 'Atenção', cor: '#FF9800' };
    return { emoji: '❌', texto: 'Crítico', cor: '#F44336' };
  };

  const status = getStatus();

  return (
    <View style={[s.container, { backgroundColor: theme.background }]}>
      <LinearGradient colors={[comodo.cor || '#6366F1', (comodo.cor || '#6366F1') + 'DD']} style={s.header}>
        <Text style={s.headerEmoji}>{comodo.emoji}</Text>
        <Text style={s.title}>Relatório</Text>
        <Text style={s.subtitle}>{comodo.nome}</Text>
      </LinearGradient>

      <ScrollView style={s.content}>
        <View style={[s.statusCard, { backgroundColor: status.cor }]}>
          <Text style={s.statusEmoji}>{status.emoji}</Text>
          <Text style={s.statusTexto}>{status.texto}</Text>
          <Text style={s.statusProgresso}>{progresso}%</Text>
        </View>

        <View style={[s.resumoCard, { backgroundColor: theme.cardBackground }]}>
          <Text style={[s.resumoTitulo, { color: theme.textPrimary }]}>📊 Resumo</Text>
          <View style={s.resumoRow}>
            <View style={s.resumoItem}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <CustomIcon name="check" size={20} />
                <Text style={[s.resumoValor, { color: theme.success }]}> {concluidos}</Text>
              </View>
              <Text style={[s.resumoLabel, { color: theme.textSecondary }]}>Concluídos</Text>
            </View>
            <View style={s.resumoItem}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <CustomIcon name="fechar" size={20} />
                <Text style={[s.resumoValor, { color: '#F44336' }]}> {pendentes}</Text>
              </View>
              <Text style={[s.resumoLabel, { color: theme.textSecondary }]}>Pendentes</Text>
            </View>
            <View style={s.resumoItem}>
              <Text style={[s.resumoValor, { color: theme.primary }]}>{itens.length}</Text>
              <Text style={[s.resumoLabel, { color: theme.textSecondary }]}>Total</Text>
            </View>
          </View>
        </View>

        <View style={[s.prioridadeCard, { backgroundColor: theme.cardBackground }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <CustomIcon name="alerta" size={20} />
            <Text style={[s.prioridadeTitulo, { color: theme.textPrimary }]}> Análise por Prioridade</Text>
          </View>

          <View style={s.prioridadeItem}>
            <View style={[s.prioridadeDot, { backgroundColor: '#F44336' }]} />
            <View style={s.prioridadeInfo}>
              <Text style={[s.prioridadeLabel, { color: theme.textPrimary }]}>Alta Prioridade</Text>
              <Text style={[s.prioridadeTexto, { color: theme.textSecondary }]}>
                {pendentesPorPrioridade.Alta} de {itensPorPrioridade.Alta.length} pendentes
              </Text>
            </View>
            <Text style={[s.prioridadeValor, { color: '#F44336' }]}>
              {Math.round((itensPorPrioridade.Alta.filter(i => i.ok).length / itensPorPrioridade.Alta.length) * 100)}%
            </Text>
          </View>

          <View style={s.prioridadeItem}>
            <View style={[s.prioridadeDot, { backgroundColor: '#FF9800' }]} />
            <View style={s.prioridadeInfo}>
              <Text style={[s.prioridadeLabel, { color: theme.textPrimary }]}>Média Prioridade</Text>
              <Text style={[s.prioridadeTexto, { color: theme.textSecondary }]}>
                {pendentesPorPrioridade.Média} de {itensPorPrioridade.Média.length} pendentes
              </Text>
            </View>
            <Text style={[s.prioridadeValor, { color: '#FF9800' }]}>
              {Math.round((itensPorPrioridade.Média.filter(i => i.ok).length / itensPorPrioridade.Média.length) * 100)}%
            </Text>
          </View>

          <View style={s.prioridadeItem}>
            <View style={[s.prioridadeDot, { backgroundColor: '#999' }]} />
            <View style={s.prioridadeInfo}>
              <Text style={[s.prioridadeLabel, { color: theme.textPrimary }]}>Baixa Prioridade</Text>
              <Text style={[s.prioridadeTexto, { color: theme.textSecondary }]}>
                {pendentesPorPrioridade.Baixa} de {itensPorPrioridade.Baixa.length} pendentes
              </Text>
            </View>
            <Text style={[s.prioridadeValor, { color: '#999' }]}>
              {Math.round((itensPorPrioridade.Baixa.filter(i => i.ok).length / itensPorPrioridade.Baixa.length) * 100)}%
            </Text>
          </View>
        </View>

        {pendentes > 0 && (
          <View style={[s.pendentesCard, { backgroundColor: '#FFF3E0', borderColor: '#FFB74D' }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <CustomIcon name="alerta" size={20} />
              <Text style={s.pendentesTitulo}> Itens Pendentes</Text>
            </View>
            {itens.filter(i => !i.ok).map(item => (
              <View key={item.id} style={s.pendenteItem}>
                <View style={[s.pendenteDot, { backgroundColor: item.prioridade === 'Alta' ? '#F44336' : item.prioridade === 'Média' ? '#FF9800' : '#999' }]} />
                <Text style={s.pendenteTexto}>{item.texto}</Text>
              </View>
            ))}
          </View>
        )}

        {observacoes && (
          <View style={[s.obsCard, { backgroundColor: theme.cardBackground }]}>
            <Text style={[s.obsTitulo, { color: theme.textPrimary }]}>📝 Observações</Text>
            <Text style={[s.obsTexto, { color: theme.textSecondary }]}>{observacoes}</Text>
          </View>
        )}

        <View style={[s.metodoCard, { backgroundColor: '#E3F2FD', borderLeftColor: '#1E88E5' }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <CustomIcon name="alerta" size={20} />
            <Text style={s.metodoTitulo}> Método Prevenção 3D</Text>
          </View>
          <View style={s.metodoItem}>
            <Text style={s.metodoIcone}>📅</Text>
            <Text style={s.metodoTexto}>
              <Text style={s.metodoBold}>DIÁRIA:</Text> Cuidado constante e habitual
            </Text>
          </View>
          <View style={s.metodoItem}>
            <Text style={s.metodoIcone}>🔄</Text>
            <Text style={s.metodoTexto}>
              <Text style={s.metodoBold}>DINÂMICA:</Text> Adaptável às mudanças da família
            </Text>
          </View>
          <View style={s.metodoItem}>
            <Text style={s.metodoIcone}>⏳</Text>
            <Text style={s.metodoTexto}>
              <Text style={s.metodoBold}>DURADOURA:</Text> Prevenção sustentável e contínua
            </Text>
          </View>
        </View>

        <TouchableOpacity style={[s.compartilharBtn, { backgroundColor: theme.secondary }]} onPress={compartilhar}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <CustomIcon name="compartilhar" size={20} />
            <Text style={s.compartilharText}> Compartilhar Relatório</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[s.voltarBtn, { backgroundColor: theme.primary }]} onPress={() => navigation.navigate('Checklist')}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <CustomIcon name="voltar" size={20} />
            <Text style={s.voltarText}> Voltar ao Checklist</Text>
          </View>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingTop: 60, paddingBottom: 30, alignItems: 'center', paddingHorizontal: 20 },
  headerEmoji: { fontSize: 64, marginBottom: 15 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 5 },
  subtitle: { fontSize: 16, color: '#FFFFFF', opacity: 0.9 },

  content: { flex: 1, padding: 20 },

  statusCard: { padding: 25, borderRadius: 12, alignItems: 'center', marginBottom: 20, elevation: 3 },
  statusEmoji: { fontSize: 48, marginBottom: 10 },
  statusTexto: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 5 },
  statusProgresso: { fontSize: 36, fontWeight: 'bold', color: '#FFFFFF' },

  resumoCard: { padding: 20, borderRadius: 12, marginBottom: 20, elevation: 2 },
  resumoTitulo: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  resumoRow: { flexDirection: 'row', justifyContent: 'space-around' },
  resumoItem: { alignItems: 'center' },
  resumoValor: { fontSize: 28, fontWeight: 'bold', marginBottom: 5 },
  resumoLabel: { fontSize: 12 },

  prioridadeCard: { padding: 20, borderRadius: 12, marginBottom: 20, elevation: 2 },
  prioridadeTitulo: { fontSize: 16, fontWeight: 'bold', marginBottom: 15 },
  prioridadeItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  prioridadeDot: { width: 12, height: 12, borderRadius: 6, marginRight: 12 },
  prioridadeInfo: { flex: 1 },
  prioridadeLabel: { fontSize: 14, fontWeight: '600', marginBottom: 3 },
  prioridadeTexto: { fontSize: 12 },
  prioridadeValor: { fontSize: 18, fontWeight: 'bold' },

  pendentesCard: { padding: 18, borderRadius: 12, marginBottom: 20, borderWidth: 2 },
  pendentesTitulo: { fontSize: 16, fontWeight: 'bold', color: '#E65100', marginBottom: 15 },
  pendenteItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  pendenteDot: { width: 8, height: 8, borderRadius: 4, marginRight: 10 },
  pendenteTexto: { flex: 1, fontSize: 13, color: '#666', lineHeight: 18 },

  obsCard: { padding: 18, borderRadius: 12, marginBottom: 20, elevation: 2 },
  obsTitulo: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  obsTexto: { fontSize: 14, lineHeight: 20 },

  metodoCard: { padding: 20, borderRadius: 12, marginBottom: 20, borderLeftWidth: 4 },
  metodoTitulo: { fontSize: 16, fontWeight: 'bold', color: '#1565C0', marginBottom: 15, textAlign: 'center' },
  metodoItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  metodoIcone: { fontSize: 24, marginRight: 12 },
  metodoTexto: { flex: 1, fontSize: 14, color: '#666', lineHeight: 20 },
  metodoBold: { fontWeight: 'bold', color: '#1565C0' },

  compartilharBtn: { padding: 18, borderRadius: 12, alignItems: 'center', marginBottom: 12, elevation: 2 },
  compartilharText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' },

  voltarBtn: { padding: 18, borderRadius: 12, alignItems: 'center', marginBottom: 20, elevation: 2 },
  voltarText: { fontSize: 16, fontWeight: 'bold', color: '#FFFFFF' }
});

