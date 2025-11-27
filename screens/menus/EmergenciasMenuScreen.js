import React from 'react';
import MenuScreen from './MenuScreen';

export default function EmergenciasMenuScreen({ navigation }) {
    const items = [
        {
            title: 'SOS Emergência',
            desc: 'Ligar para 192, 193 e contatos de emergência.',
            icon: 'call',
            route: 'SOSEmergencyMode', // New dedicated mode
        },
        {
            title: 'Primeiros Socorros (Pessoas)',
            desc: 'Protocolos para engasgo, queimaduras, cortes.',
            icon: 'medkit',
            route: 'PrimeirosSocorros', // Updated screen
        },
        {
            title: 'Primeiros Socorros (Pets)',
            desc: 'O que fazer em emergências com animais.',
            icon: 'paw',
            route: 'EmergenciaPet', // Existing screen
        },
        {
            title: 'Kit de Emergência',
            desc: 'Checklist do que ter em casa.',
            icon: 'briefcase',
            route: 'KitEmergencia', // Existing screen
        },
    ];

    return (
        <MenuScreen
            navigation={navigation}
            title="Emergências"
            subtitle="Acesso rápido para momentos críticos"
            color="#EF4444"
            items={items}
        />
    );
}
