import React from 'react';
import MenuScreen from './MenuScreen';

export default function FerramentasMenuScreen({ navigation }) {
    const items = [
        {
            title: 'Vigilaro IA Chat',
            desc: 'Converse com seu assistente de segurança.',
            icon: 'chatbubbles',
            route: 'ChatScreen',
            highlight: true, // Destaque especial
        },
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
            route: 'Historico',
        },
        {
            title: 'Mapeamento de Riscos',
            desc: 'Mapa de calor da sua casa.',
            icon: 'map',
            route: 'MapeamentoRiscos',
        },
        {
            title: 'Detector Ambiente',
            desc: 'Análise de ruído e luminosidade.',
            icon: 'ear',
            route: 'DetectorAmbiente',
        },
    ];

    return (
        <MenuScreen
            navigation={navigation}
            title="Funcionalidades"
            color="#10B981"
            items={items}
        />
    );
}


