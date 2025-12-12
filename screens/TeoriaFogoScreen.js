import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../utils/ThemeContext';
import CustomIcon from '../components/CustomIcon';

const { FIRE_PREVENTION_CONTENT } = require('../data/fire_prevention_content');

export default function TeoriaFogoScreen({ navigation }) {
    const { theme } = useTheme();
    const content = FIRE_PREVENTION_CONTENT.concepts;

    return (
        <View style={[s.container, { backgroundColor: theme.background }]}>
            <LinearGradient colors={['#FF5722', '#E64A19']} style={s.header}>
                <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <CustomIcon name="voltar" size={20} />
                        <Text style={s.backText}> Voltar</Text>
                    </View>
                </TouchableOpacity>
                <Text style={s.headerEmoji}>{content.emoji}</Text>
                <Text style={s.title}>{content.title}</Text>
                <Text style={s.subtitle}>Conhecimento fundamental</Text>
            </LinearGradient>

            <ScrollView style={s.content}>
                <Text style={[s.introText, { color: theme.textSecondary }]}>
                    Entender como o fogo funciona é o primeiro passo para preveni-lo e combatê-lo com eficácia.
                </Text>

                {content.sections.map((section, idx) => (
                    <View key={idx} style={[s.card, { backgroundColor: theme.cardBackground }]}>
                        <View style={s.cardHeader}>
                            <View style={[s.numberBadge, { backgroundColor: '#FFCCBC' }]}>
                                <Text style={s.numberText}>{idx + 1}</Text>
                            </View>
                            <Text style={[s.cardTitle, { color: theme.textPrimary }]}>{section.title}</Text>
                        </View>
                        <Text style={[s.cardContent, { color: theme.textSecondary }]}>
                            {section.content}
                        </Text>
                    </View>
                ))}

                <View style={[s.footerBox, { backgroundColor: '#E0F7FA', borderColor: '#00BCD4' }]}>
                    <Text style={[s.footerTitle, { color: '#006064' }]}>Saber é Poder</Text>
                    <Text style={[s.footerText, { color: '#00838F' }]}>
                        Agora que você conhece a teoria, acesse o menu "Prevenção de Riscos" para ver como aplicar isso na prática e montar seu plano de fuga.
                    </Text>
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
}

const s = StyleSheet.create({
    container: { flex: 1 },
    header: { paddingTop: 60, paddingBottom: 30, alignItems: 'center', paddingHorizontal: 20 },
    backBtn: { alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.3)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginBottom: 15 },
    backText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
    headerEmoji: { fontSize: 64, marginBottom: 15 },
    title: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 5, textAlign: 'center' },
    subtitle: { fontSize: 14, color: '#FFFFFF', opacity: 0.9 },

    content: { flex: 1, padding: 20 },
    introText: { fontSize: 16, lineHeight: 24, marginBottom: 20, textAlign: 'center' },

    card: { padding: 20, borderRadius: 16, marginBottom: 16, elevation: 2 },
    cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
    numberBadge: { width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
    numberText: { color: '#BF360C', fontWeight: 'bold', fontSize: 14 },
    cardTitle: { fontSize: 18, fontWeight: 'bold', flex: 1 },
    cardContent: { fontSize: 15, lineHeight: 24 },

    footerBox: { padding: 20, borderRadius: 12, marginTop: 10, borderWidth: 1, borderStyle: 'dashed' },
    footerTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
    footerText: { fontSize: 14, lineHeight: 20 }
});


