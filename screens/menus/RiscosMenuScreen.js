import React from 'react';
import MenuScreen from './MenuScreen';

export default function RiscosMenuScreen({ navigation }) {
    const items = [
        {
            title: 'Animais Peçonhentos',
            desc: 'Identificação de aranhas, escorpiões e cobras.',
            icon: 'bug',
            route: 'AnimaisPeconhentos', // Existing screen
        },
        {
            title: 'Plantas Tóxicas',
            desc: 'Guia visual de plantas perigosas.',
            icon: 'leaf',
            route: 'PlantasToxicas', // Existing screen
        },
        {
            title: 'Produtos Perigosos',
            desc: 'Químicos, limpeza e medicamentos.',
            icon: 'flask',
            route: 'ProdutosPerigosos', // Existing screen
        },
        {
            title: 'Riscos Físicos',
            desc: 'Eletricidade, quedas e fogo.',
            icon: 'flash',
            route: 'RiscosFisicos', // Existing screen
        },
        {
            title: 'Utensílios Domésticos',
            desc: 'Facas, panelas, vidros e plásticos.',
            icon: 'restaurant',
            route: 'UtensiliosDomesticos',
        },
        {
            title: 'Ferramentas de Reparos Domésticos',
            desc: 'Manuais, elétricas e motorizadas.',
            icon: 'hammer',
            route: 'FerramentasTrabalho',
        },
    ];

    return (
        <MenuScreen
            navigation={navigation}
            title="Riscos e Perigos"
            subtitle="Conheça e previna ameaças invisíveis"
            color="#F59E0B"
            items={items}
        />
    );
}


