import React from 'react';
import MenuScreen from './MenuScreen';

export default function EmergenciasMenuScreen({ navigation }) {
    const items = [
        {
            title: 'Kit de Primeiros Socorros',
            desc: 'Itens essenciais para curativos e emergências médicas.',
            icon: 'medkit',
            route: 'KitPrimeirosSocorros',
        },
        {
            title: 'Kit de Emergência (Desastres)',
            desc: 'Mochila de fuga, lanterna, rádio e suprimentos.',
            icon: 'briefcase',
            route: 'KitEmergencia',
        },
        {
            title: 'Kit de Remédios (Guia)',
            desc: 'Como organizar, armazenar e descartar medicamentos.',
            icon: 'flask',
            route: 'KitRemedios',
        },
        {
            title: 'Kit de Ferramentas',
            desc: 'Ferramentas básicas para reparos domésticos.',
            icon: 'hammer',
            route: 'KitFerramentas', // Assuming this route exists or needs to be registered
        },
    ];

    return (
        <MenuScreen
            navigation={navigation}
            title="Central de Kits"
            subtitle="Esteja preparado para qualquer situação"
            color="#009688" // Teal color for Kits
            items={items}
        />
    );
}


