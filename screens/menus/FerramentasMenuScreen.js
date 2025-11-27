import React from 'react';
import MenuScreen from './MenuScreen';

export default function FerramentasMenuScreen({ navigation }) {
    const items = [
        {
            title: 'Scanner IA',
            desc: 'Analise ambientes com a câmera.',
            icon: 'scan',
            route: 'Scanner',
        },
        {
            title: 'Histórico de Checklists',
            desc: 'Veja suas auditorias passadas.',
            icon: 'time',
            route: 'Historico', // Check if exists
        },
        {
            title: 'Mapeamento de Riscos',
            desc: 'Mapa de calor da sua casa.',
            icon: 'map',
            route: 'MapeamentoRiscos', // Check if exists
        },
    ];

    return (
        <MenuScreen
            navigation={navigation}
            title="Ferramentas"
            subtitle="Utilitários para sua segurança"
            color="#10B981"
            items={items}
        />
    );
}
