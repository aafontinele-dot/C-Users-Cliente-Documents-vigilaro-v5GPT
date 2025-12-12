

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

const AMBIENTES = [
  {
    id: 'cozinha',
    nome: 'Cozinha',
    emoji: '🍳',
    cor: '#FF6B6B',
    prioridade: 'Máxima',
    descricao: 'Risco de queimaduras e intoxicação',
    fase: 1,
  },
  {
    id: 'banheiro',
    nome: 'Banheiro',
    emoji: '🚿',
    cor: '#4ECDC4',
    prioridade: 'Máxima',
    descricao: 'Risco de quedas e afogamento',
    fase: 1,
  },
  {
    id: 'quarto_bebe',
    nome: 'Quarto do Bebê',
    emoji: '👶',
    cor: '#95E1D3',
    prioridade: 'Máxima',
    descricao: 'Segurança para 0-2 anos',
    condicional: 'bebe',
    fase: 1,
  },
  {
    id: 'quarto_idoso',
    nome: 'Quarto do Idoso',
    emoji: '👴',
    cor: '#F38181',
    prioridade: 'Máxima',
    descricao: 'Prevenção de quedas',
    condicional: 'idoso',
    fase: 1,
  },
  {
    id: 'sala',
    nome: 'Sala',
    emoji: '🛋️',
    cor: '#AA96DA',
    prioridade: 'Alta',
    descricao: 'Área de convivência familiar',
    fase: 1,
  },
  {
    id: 'escadas',
    nome: 'Escadas',
    emoji: '🪜',
    cor: '#FCBAD3',
    prioridade: 'Alta',
    descricao: 'Principal causa de quedas',
    condicional: 'opcional',
    fase: 1,
  },

  {
    id: 'area_servico',
    nome: 'Área de Serviço',
    emoji: '🧺',
    cor: '#A8E6CF',
    prioridade: 'Alta',
    descricao: 'Produtos químicos e máquinas',
    fase: 2,
  },
  {
    id: 'quintal',
    nome: 'Quintal',
    emoji: '🌳',
    cor: '#87CEEB',
    prioridade: 'Alta',
    descricao: 'Animais e plantas perigosas',
    condicional: 'opcional',
    fase: 2,
  },
  {
    id: 'piscina',
    nome: 'Piscina',
    emoji: '🏊',
    cor: '#00CED1',
    prioridade: 'Máxima',
    descricao: 'Risco de afogamento',
    condicional: 'opcional',
    fase: 2,
  },
  {
    id: 'quarto_crianca',
    nome: 'Quarto da Criança',
    emoji: '👧',
    cor: '#FFB6C1',
    prioridade: 'Alta',
    descricao: 'Segurança para 3-12 anos',
    condicional: 'crianca',
    fase: 2,
  },
  {
    id: 'quarto_adulto',
    nome: 'Quarto de Adulto',
    emoji: '👨',
    cor: '#B0C4DE',
    prioridade: 'Média',
    descricao: 'Segurança geral',
    fase: 2,
  },

  {
    id: 'garagem',
    nome: 'Garagem',
    emoji: '🚗',
    cor: '#778899',
    prioridade: 'Média',
    descricao: 'Produtos tóxicos e CO',
    condicional: 'opcional',
    fase: 3,
  },
  {
    id: 'despensa',
    nome: 'Despensa',
    emoji: '📦',
    cor: '#DEB887',
    prioridade: 'Média',
    descricao: 'Armazenamento seguro',
    condicional: 'opcional',
    fase: 3,
  },
  {
    id: 'deposito',
    nome: 'Depósito',
    emoji: '🗄️',
    cor: '#BC8F8F',
    prioridade: 'Média',
    descricao: 'Ferramentas e produtos',
    condicional: 'opcional',
    fase: 3,
  },
  {
    id: 'varanda',
    nome: 'Varanda/Sacada',
    emoji: '🪴',
    cor: '#98D8C8',
    prioridade: 'Alta',
    descricao: 'Risco de quedas',
    condicional: 'opcional',
    fase: 3,
  },
  {
    id: 'copa',
    nome: 'Copa',
    emoji: '🍽️',
    cor: '#F4A460',
    prioridade: 'Média',
    descricao: 'Área de refeições',
    condicional: 'opcional',
    fase: 3,
  },
];

const CHECKLISTS = {
  cozinha: {
    categorias: [
      {
        nome: 'Prevenção de Queimaduras',
        emoji: '🔥',
        itens: [
          'Cabos de panelas voltados para trás do fogão',
          'Uso prioritário das bocas traseiras do fogão',
          'Válvula da panela de pressão verificada e funcionando',
          'Borracha da panela de pressão em bom estado',
          'Bloqueio ou grade na porta (se houver crianças pequenas)',
          'Luvas térmicas disponíveis e acessíveis',
        ],
      },
      {
        nome: 'Prevenção de Cortes',
        emoji: '🔪',
        itens: [
          'Facas guardadas em gaveta bloqueada ou em local alto',
          'Raladores e utensílios cortantes fora do alcance de crianças',
          'Vidros e louças quebradas descartadas imediatamente',
          'Lixeira com tampa segura',
        ],
      },
      {
        nome: 'Segurança Elétrica',
        emoji: '⚡',
        itens: [
          'Eletrodomésticos em bom estado de funcionamento',
          'Tomadas protegidas (se houver crianças pequenas)',
          'Evitar uso de adaptadores "T" (benjamins)',
          'Fios elétricos sem contato com água',
        ],
      },
      {
        nome: 'Produtos Químicos',
        emoji: '🧪',
        itens: [
          'Produtos de limpeza em embalagens originais',
          'NUNCA reutilizar embalagens de alimentos para produtos químicos',
          'Produtos armazenados em local alto e trancado',
          'Produtos de limpeza separados de alimentos',
          'Rótulos legíveis e identificados',
        ],
      },
      {
        nome: 'Prevenção de Incêndio',
        emoji: '🧯',
        itens: [
          'Extintor válido e acessível',
          'Forno e fogão desligados quando não em uso',
          'Panos de prato mantidos longe das bocas do fogão',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Piso seco e antiderrapante',
          'Iluminação adequada',
          'Lixo descartado regularmente',
        ],
      },
    ],
  },

  banheiro: {
    categorias: [
      {
        nome: 'Prevenção de Quedas',
        emoji: '⚠️',
        itens: [
          'Tapete antiderrapante no box/banheira',
          'Piso sem água/sabão acumulados',
          'Barras de apoio instaladas (especialmente para idosos)',
          'Iluminação adequada, incluindo luz noturna',
        ],
      },
      {
        nome: 'Adaptações para Idosos',
        emoji: '👴',
        itens: [
          'Barra de apoio ao lado do vaso sanitário',
          'Barra de apoio no chuveiro/banheira',
          'Banco ou cadeira para banho (se necessário)',
          'Tapete fixo (não solto) fora do box',
        ],
      },
      {
        nome: 'Segurança para Bebês/Crianças',
        emoji: '👶',
        itens: [
          'Temperatura da água verificada antes do banho (máx 36°C)',
          'Banheira esvaziada imediatamente após o uso',
          'Produtos de higiene em local alto',
          'Medicamentos em armário alto e trancado',
          'Tampa do vaso sanitário abaixada/travada',
        ],
      },
      {
        nome: 'Segurança Elétrica',
        emoji: '⚡',
        itens: [
          'Secador de cabelo longe da água',
          'Aparelhos elétricos desligados após uso',
          'Tomadas protegidas (se houver crianças)',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Ventilação adequada',
          'Produtos de limpeza armazenados corretamente',
          'Piso em boas condições (sem rachaduras)',
        ],
      },
    ],
  },

  quarto_bebe: {
    categorias: [
      {
        nome: 'Sono Seguro - Berço',
        emoji: '🛏️',
        itens: [
          'Bebê dorme de barriga para cima',
          'Berço livre (apenas colchão firme + lençol ajustável)',
          'SEM travesseiros, cobertores fofos, almofadas ou "kit berço"',
          'Espaçamento entre grades: 4,5 a 6,5 cm',
          'Colchão ajustado (sem espaços nas laterais)',
          'Altura das grades: mínimo 60cm acima do colchão',
        ],
      },
      {
        nome: 'Mobília Segura',
        emoji: '🪑',
        itens: [
          'Móveis fixados na parede (guarda-roupa, cômodas)',
          'Trocador com bordas elevadas',
          'Cadeira de amamentação estável',
          'Móveis com cantos arredondados ou protegidos',
        ],
      },
      {
        nome: 'Segurança Elétrica',
        emoji: '⚡',
        itens: [
          'Tomadas protegidas com protetores',
          'Fios elétricos fora do alcance',
          'Monitor de bebê posicionado com segurança',
          'Abajur/luminária fixa (não tombar)',
        ],
      },
      {
        nome: 'Janelas e Proteção',
        emoji: '🪟',
        itens: [
          'Janelas com grades ou redes de proteção',
          'Cortinas/persianas sem cordões longos',
          'Móveis afastados das janelas',
        ],
      },
      {
        nome: 'Brinquedos e Objetos',
        emoji: '🧸',
        itens: [
          'Brinquedos adequados para a idade',
          'Sem objetos pequenos que possam ser engolidos',
          'Móbile fixo e fora do alcance do bebê',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Temperatura ambiente: 20-22°C',
          'Porta sem tranca interna',
          'Iluminação suave para trocas noturnas',
        ],
      },
    ],
  },

  quarto_idoso: {
    categorias: [
      {
        nome: 'Prevenção de Quedas',
        emoji: '⚠️',
        itens: [
          'Cama na altura adequada (pés alcançam o chão sentado)',
          'Luz auxiliar para a noite (interruptor acessível)',
          'Piso sem tapetes soltos',
          'Tapetes fixados com fita dupla-face (se necessário)',
          'Caminho livre entre cama e banheiro',
        ],
      },
      {
        nome: 'Mobília Adaptada',
        emoji: '🪑',
        itens: [
          'Móveis com cantos arredondados',
          'Cadeira firme para calçar sapatos',
          'Mesa de cabeceira estável',
          'Guarda-roupa com prateleiras acessíveis',
        ],
      },
      {
        nome: 'Iluminação',
        emoji: '💡',
        itens: [
          'Iluminação geral adequada',
          'Interruptores de fácil acesso',
          'Luz noturna no caminho para o banheiro',
          'Abajur ao alcance da cama',
        ],
      },
      {
        nome: 'Apoios e Acessibilidade',
        emoji: '🤝',
        itens: [
          'Barra de apoio próxima à cama (se necessário)',
          'Telefone ao alcance da cama',
          'Óculos, bengala e medicamentos acessíveis',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Temperatura ambiente confortável',
          'Ventilação adequada',
          'Piso em boas condições',
          'Porta que abre facilmente',
        ],
      },
    ],
  },

  sala: {
    categorias: [
      {
        nome: 'Mobília e Disposição',
        emoji: '🛋️',
        itens: [
          'Móveis fixados na parede (se houver risco de tombamento)',
          'Cantos de mesa protegidos (se houver crianças pequenas)',
          'Espaço livre para circulação',
          'Tapetes fixos (não soltos)',
        ],
      },
      {
        nome: 'Segurança Elétrica',
        emoji: '⚡',
        itens: [
          'Tomadas protegidas (se houver crianças pequenas)',
          'Fios organizados e fora do caminho',
          'TV fixada na parede ou em base estável',
          'Não usar adaptadores "T" (benjamins)',
        ],
      },
      {
        nome: 'Janelas e Sacadas',
        emoji: '🪟',
        itens: [
          'Janelas com grades ou redes de proteção',
          'Móveis afastados das janelas',
          'Cortinas sem cordões longos e soltos',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Iluminação adequada',
          'Piso sem obstáculos',
          'Objetos pequenos fora do alcance de bebês',
          'Plantas tóxicas identificadas e fora do alcance',
        ],
      },
    ],
  },

  escadas: {
    categorias: [
      {
        nome: 'Estrutura e Proteção',
        emoji: '🪜',
        itens: [
          'Corrimãos instalados em AMBOS os lados',
          'Portões de segurança no topo E base (se houver crianças)',
          'Degraus em boas condições (sem rachaduras)',
          'Fitas antiderrapantes aplicadas',
        ],
      },
      {
        nome: 'Iluminação',
        emoji: '💡',
        itens: [
          'Iluminação adequada em toda a extensão',
          'Interruptores no início e fim das escadas',
          'Luz de emergência funcional',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Escadas livres de objetos',
          'Tapetes de degrau fixados firmemente',
          'Visibilidade clara dos degraus',
        ],
      },
    ],
  },

  area_servico: {
    categorias: [
      {
        nome: 'Produtos Químicos',
        emoji: '🧪',
        itens: [
          'Produtos em embalagens originais e rotuladas',
          'Armazenados em armário alto e trancado',
          'Separados por tipo (limpeza, roupas, etc)',
          'Longe de alimentos e medicamentos',
        ],
      },
      {
        nome: 'Máquinas e Equipamentos',
        emoji: '🔌',
        itens: [
          'Máquina de lavar em local estável',
          'Fios elétricos organizados',
          'Tomadas longe de água',
          'Ferro de passar guardado desligado e frio',
        ],
      },
      {
        nome: 'Tanque e Água',
        emoji: '💧',
        itens: [
          'Tanque esvaziado após uso (risco afogamento)',
          'Baldes guardados vazios e virados',
          'Torneiras fechadas corretamente',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Piso seco e antiderrapante',
          'Ventilação adequada',
          'Vassouras e rodos organizados',
        ],
      },
    ],
  },

  quintal: {
    categorias: [
      {
        nome: 'Plantas e Jardim',
        emoji: '🌿',
        itens: [
          'Plantas tóxicas identificadas e isoladas',
          'Ferramentas de jardim guardadas',
          'Venenos e fertilizantes trancados',
          'Mangueiras organizadas (risco de tropeço)',
        ],
      },
      {
        nome: 'Animais Peçonhentos',
        emoji: '🕷️',
        itens: [
          'Entulho removido (esconderijos)',
          'Madeiras empilhadas verificadas',
          'Calçados para usar no quintal',
          'Inspeção periódica em cantos escuros',
        ],
      },
      {
        nome: 'Equipamentos e Ferramentas',
        emoji: '🔧',
        itens: [
          'Ferramentas guardadas após uso',
          'Cortador de grama armazenado com segurança',
          'Escadas em bom estado',
          'Produtos inflamáveis em local adequado',
        ],
      },
      {
        nome: 'Cercas e Portões',
        emoji: '🚪',
        itens: [
          'Cercas em boas condições',
          'Portões com travas seguras',
          'Acesso à rua bloqueado para crianças',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Iluminação externa adequada',
          'Piso sem buracos ou desníveis',
          'Lixo descartado regularmente',
        ],
      },
    ],
  },

  piscina: {
    categorias: [
      {
        nome: 'Proteção e Barreiras',
        emoji: '🚧',
        itens: [
          'Cerca com NO MÍNIMO 1,20m de altura',
          'Portão com trava automática e cadeado',
          'Alarme de piscina funcionando',
          'Capa de proteção quando não em uso',
        ],
      },
      {
        nome: 'Equipamentos de Segurança',
        emoji: '🛟',
        itens: [
          'Boia salva-vidas acessível',
          'Vara telescópica próxima',
          'Telefone próximo para emergências',
          'Kit de primeiros socorros',
        ],
      },
      {
        nome: 'Química e Manutenção',
        emoji: '⚗️',
        itens: [
          'Produtos químicos trancados',
          'Instruções de uso visíveis',
          'Luvas para manuseio',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Piso antiderrapante ao redor',
          'Degraus visíveis e sinalizados',
          'NUNCA deixar crianças sozinhas',
        ],
      },
    ],
  },

  quarto_crianca: {
    categorias: [
      {
        nome: 'Mobília e Cama',
        emoji: '🛏️',
        itens: [
          'Móveis fixados na parede',
          'Beliche com grade de proteção (se aplicável)',
          'Cama afastada da janela',
          'Cantos protegidos',
        ],
      },
      {
        nome: 'Janelas',
        emoji: '🪟',
        itens: [
          'Grades ou redes de proteção',
          'Travas de segurança',
          'Cortinas sem cordões',
          'Móveis afastados',
        ],
      },
      {
        nome: 'Brinquedos e Organização',
        emoji: '🧸',
        itens: [
          'Brinquedos adequados para a idade',
          'Peças pequenas guardadas',
          'Caixa de brinquedos segura (não prensar dedos)',
          'Organização para evitar quedas',
        ],
      },
      {
        nome: 'Segurança Elétrica',
        emoji: '⚡',
        itens: [
          'Tomadas protegidas',
          'Fios organizados',
          'Eletrônicos em uso supervisionado',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Iluminação adequada',
          'Piso livre de obstáculos',
          'Objetos perigosos fora do alcance',
          'Porta sem tranca interna',
        ],
      },
    ],
  },

  quarto_adulto: {
    categorias: [
      {
        nome: 'Segurança Elétrica',
        emoji: '⚡',
        itens: [
          'Tomadas em bom estado',
          'Não sobrecarregar extensões',
          'Aparelhos desligados quando não em uso',
          'Fios organizados',
        ],
      },
      {
        nome: 'Iluminação',
        emoji: '💡',
        itens: [
          'Iluminação adequada',
          'Abajur estável',
          'Interruptor acessível da cama',
        ],
      },
      {
        nome: 'Medicamentos',
        emoji: '💊',
        itens: [
          'Medicamentos em local trancado (se houver crianças)',
          'Organizados e identificados',
          'Verificar validade periodicamente',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Piso livre de obstáculos',
          'Tapetes fixos',
          'Ventilação adequada',
          'Saídas de emergência desobstruídas',
        ],
      },
    ],
  },

  garagem: {
    categorias: [
      {
        nome: 'Produtos Tóxicos',
        emoji: '☠️',
        itens: [
          'Produtos automotivos trancados',
          'Tintas e solventes em local ventilado',
          'Inseticidas fora do alcance',
          'Panos sujos guardados em recipiente metálico',
        ],
      },
      {
        nome: 'Ferramentas',
        emoji: '🔧',
        itens: [
          'Ferramentas elétricas desligadas',
          'Objetos cortantes protegidos',
          'Escadas guardadas horizontalmente',
        ],
      },
      {
        nome: 'Veículos e CO',
        emoji: '🚗',
        itens: [
          'NUNCA ligar carro em garagem fechada',
          'Ventilação adequada',
          'Crianças nunca sozinhas no carro',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Piso sem óleo/manchas escorregadias',
          'Iluminação adequada',
          'Extintor acessível',
        ],
      },
    ],
  },

  despensa: {
    categorias: [
      {
        nome: 'Armazenamento de Alimentos',
        emoji: '🥫',
        itens: [
          'Alimentos organizados por tipo',
          'Verificar validade regularmente',
          'Produtos abertos em recipientes fechados',
        ],
      },
      {
        nome: 'Produtos de Limpeza',
        emoji: '🧴',
        itens: [
          'Separados dos alimentos',
          'Em embalagens originais',
          'Prateleira alta (se houver crianças)',
        ],
      },
      {
        nome: 'Estrutura',
        emoji: '📦',
        itens: [
          'Prateleiras fixadas firmemente',
          'Peso distribuído adequadamente',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Ventilação adequada',
          'Iluminação suficiente',
          'Limpeza periódica',
        ],
      },
    ],
  },

  deposito: {
    categorias: [
      {
        nome: 'Produtos Perigosos',
        emoji: '⚠️',
        itens: [
          'Produtos químicos identificados',
          'Inflamáveis longe de fontes de calor',
          'Embalagens íntegras',
        ],
      },
      {
        nome: 'Ferramentas e Equipamentos',
        emoji: '🔨',
        itens: [
          'Ferramentas organizadas',
          'Objetos cortantes protegidos',
          'Equipamentos elétricos desligados',
        ],
      },
      {
        nome: 'Organização',
        emoji: '📦',
        itens: [
          'Caixas empilhadas com segurança',
          'Acesso fácil a itens importantes',
          'Não sobrecarregar prateleiras',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Ventilação adequada',
          'Iluminação suficiente',
          'Verificar presença de animais peçonhentos',
          'Porta trancada (impedir acesso de crianças)',
        ],
      },
    ],
  },

  varanda: {
    categorias: [
      {
        nome: 'Proteção Contra Quedas',
        emoji: '🚧',
        itens: [
          'Grade com espaçamento máximo de 11cm',
          'Altura mínima: 1,10m',
          'Móveis afastados da grade',
          'Rede de proteção instalada (se necessário)',
        ],
      },
      {
        nome: 'Mobília',
        emoji: '🪑',
        itens: [
          'Móveis fixados (se ventania forte)',
          'Vasos seguros (não podem cair)',
        ],
      },
      {
        nome: 'Plantas',
        emoji: '🌱',
        itens: [
          'Identificar plantas tóxicas',
          'Vasos estáveis',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Piso antiderrapante',
          'Iluminação adequada',
          'Porta de acesso com tranca (se houver crianças)',
        ],
      },
    ],
  },

  copa: {
    categorias: [
      {
        nome: 'Mobília',
        emoji: '🪑',
        itens: [
          'Cadeiras estáveis',
          'Mesa com cantos protegidos (se crianças pequenas)',
          'Móveis fixados (se necessário)',
        ],
      },
      {
        nome: 'Louças e Utensílios',
        emoji: '🍽️',
        itens: [
          'Objetos frágeis em local seguro',
          'Facas guardadas adequadamente',
        ],
      },
      {
        nome: 'Eletrodomésticos',
        emoji: '☕',
        itens: [
          'Cafeteira/liquidificador em local estável',
          'Fios organizados',
        ],
      },
      {
        nome: 'Geral',
        emoji: '✅',
        itens: [
          'Iluminação adequada',
          'Piso limpo e seco',
        ],
      },
    ],
  },
};

export default function MapeamentoRiscosScreen({ navigation }) {
  const [ambientesSelecionados, setAmbientesSelecionados] = useState([]);
  const [ambienteAtual, setAmbienteAtual] = useState(null);
  const [checklistData, setChecklistData] = useState({});
  const [modalVisible, setModalVisible] = useState(false);
  const [perfis, setPerfis] = useState([]);
  const [fasesVisiveis, setFasesVisiveis] = useState([1]); // Inicialmente só Fase 1

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      const perfisJSON = await AsyncStorage.getItem('perfis_familiares');
      const perfisData = perfisJSON ? JSON.parse(perfisJSON) : [];
      setPerfis(perfisData);

      const ambientesJSON = await AsyncStorage.getItem('ambientes_casa');
      const ambientes = ambientesJSON ? JSON.parse(ambientesJSON) : ['cozinha', 'banheiro', 'sala'];
      setAmbientesSelecionados(ambientes);

      const checklistJSON = await AsyncStorage.getItem('checklist_ambientes');
      const checklist = checklistJSON ? JSON.parse(checklistJSON) : {};
      setChecklistData(checklist);

      const fasesJSON = await AsyncStorage.getItem('fases_mapeamento');
      const fases = fasesJSON ? JSON.parse(fasesJSON) : [1];
      setFasesVisiveis(fases);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    }
  };

  const salvarDados = async () => {
    try {
      await AsyncStorage.setItem('ambientes_casa', JSON.stringify(ambientesSelecionados));
      await AsyncStorage.setItem('checklist_ambientes', JSON.stringify(checklistData));
      await AsyncStorage.setItem('fases_mapeamento', JSON.stringify(fasesVisiveis));
    } catch (error) {
      console.error('Erro ao salvar dados:', error);
    }
  };

  const temBebe = () => {
    return perfis.some(p => {
      const idade = parseInt(p.idade);
      return idade >= 0 && idade <= 2;
    });
  };

  const temCrianca = () => {
    return perfis.some(p => {
      const idade = parseInt(p.idade);
      return idade >= 3 && idade <= 12;
    });
  };

  const temIdoso = () => {
    return perfis.some(p => {
      const idade = parseInt(p.idade);
      return idade >= 60;
    });
  };

  const ambientesFiltrados = AMBIENTES.filter(ambiente => {
    if (!fasesVisiveis.includes(ambiente.fase)) return false;

    if (!ambiente.condicional) return true;
    if (ambiente.condicional === 'bebe') return temBebe();
    if (ambiente.condicional === 'crianca') return temCrianca();
    if (ambiente.condicional === 'idoso') return temIdoso();
    if (ambiente.condicional === 'opcional') {
      return ambientesSelecionados.includes(ambiente.id);
    }
    return true;
  });

  const toggleAmbiente = (ambienteId) => {
    const ambiente = AMBIENTES.find(a => a.id === ambienteId);
    if (ambiente && ambiente.condicional === 'opcional') {
      if (ambientesSelecionados.includes(ambienteId)) {
        setAmbientesSelecionados(ambientesSelecionados.filter(id => id !== ambienteId));
      } else {
        setAmbientesSelecionados([...ambientesSelecionados, ambienteId]);
      }
      setTimeout(salvarDados, 100);
    }
  };

  const expandirFase = (fase) => {
    if (!fasesVisiveis.includes(fase)) {
      setFasesVisiveis([...fasesVisiveis, fase]);
      setTimeout(salvarDados, 100);
    }
  };

  const abrirChecklist = (ambiente) => {
    setAmbienteAtual(ambiente);
    setModalVisible(true);
  };

  const toggleItem = (ambienteId, categoriaIndex, itemIndex, status) => {
    const key = `${ambienteId}_${categoriaIndex}_${itemIndex}`;
    const novoChecklistData = {
      ...checklistData,
      [key]: status,
    };
    setChecklistData(novoChecklistData);

    setTimeout(() => {
      AsyncStorage.setItem('checklist_ambientes', JSON.stringify(novoChecklistData));
    }, 100);
  };

  const calcularProgresso = (ambienteId) => {
    const checklist = CHECKLISTS[ambienteId];
    if (!checklist) return 0;

    let total = 0;
    let marcados = 0;

    checklist.categorias.forEach((categoria, catIndex) => {
      categoria.itens.forEach((item, itemIndex) => {
        total++;
        const key = `${ambienteId}_${catIndex}_${itemIndex}`;
        if (checklistData[key]) marcados++;
      });
    });

    return total > 0 ? Math.round((marcados / total) * 100) : 0;
  };

  const calcularProgressoGeral = () => {
    const ambientesAtivos = ambientesFiltrados.filter(a =>
      !a.condicional || ambientesSelecionados.includes(a.id)
    );

    if (ambientesAtivos.length === 0) return 0;

    const soma = ambientesAtivos.reduce((acc, ambiente) => {
      return acc + calcularProgresso(ambiente.id);
    }, 0);

    return Math.round(soma / ambientesAtivos.length);
  };

  const renderBotaoExpandirFase = (fase, titulo, emoji) => {
    if (fasesVisiveis.includes(fase)) return null;

    return (
      <TouchableOpacity
        style={styles.botaoExpandir}
        onPress={() => expandirFase(fase)}
      >
        <View style={styles.botaoExpandirContent}>
          <Text style={styles.botaoExpandirEmoji}>{emoji}</Text>
          <Text style={styles.botaoExpandirTexto}>{titulo}</Text>
          <Ionicons name="chevron-down" size={24} color="Colors.primary" />
        </View>
      </TouchableOpacity>
    );
  };

  const renderAmbienteCard = (ambiente) => {
    const progresso = calcularProgresso(ambiente.id);
    const ativo = !ambiente.condicional || ambientesSelecionados.includes(ambiente.id);

    return (
      <TouchableOpacity
        key={ambiente.id}
        style={[styles.ambienteCard, { borderLeftColor: ambiente.cor }]}
        onPress={() => abrirChecklist(ambiente)}
      >
        <View style={styles.ambienteHeader}>
          <Text style={styles.ambienteEmoji}>{ambiente.emoji}</Text>
          <View style={styles.ambienteInfo}>
            <Text style={styles.ambienteNome}>{ambiente.nome}</Text>
            <Text style={styles.ambienteDescricao}>{ambiente.descricao}</Text>
          </View>
          {ambiente.condicional === 'opcional' && (
            <TouchableOpacity
              style={styles.toggleButton}
              onPress={() => toggleAmbiente(ambiente.id)}
            >
              <Ionicons
                name={ativo ? 'checkmark-circle' : 'add-circle-outline'}
                size={24}
                color={ativo ? '#4CAF50' : '#999'}
              />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.progressoContainer}>
          <View style={styles.progressoBar}>
            <View style={[styles.progressoFill, { width: `${progresso}%`, backgroundColor: ambiente.cor }]} />
          </View>
          <Text style={styles.progressoTexto}>{progresso}%</Text>
        </View>

        <View style={styles.prioridadeBadge}>
          <Text style={styles.prioridadeTexto}>Prioridade: {ambiente.prioridade}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderChecklist = () => {
    if (!ambienteAtual) return null;

    const checklist = CHECKLISTS[ambienteAtual.id];
    if (!checklist) return null;

    return (
      <ScrollView style={styles.checklistContainer}>
        <View style={styles.checklistHeader}>
          <Text style={styles.checklistEmoji}>{ambienteAtual.emoji}</Text>
          <Text style={styles.checklistTitulo}>{ambienteAtual.nome}</Text>
        </View>

        {checklist.categorias.map((categoria, catIndex) => (
          <View key={catIndex} style={styles.categoriaContainer}>
            <View style={styles.categoriaHeader}>
              <Text style={styles.categoriaEmoji}>{categoria.emoji}</Text>
              <Text style={styles.categoriaNome}>{categoria.nome}</Text>
            </View>

            {categoria.itens.map((item, itemIndex) => {
              const key = `${ambienteAtual.id}_${catIndex}_${itemIndex}`;
              const status = checklistData[key] || null; // null, 'ok', 'risco', 'na', 'pendente'

              return (
                <View key={itemIndex} style={styles.checklistItemCard}>
                  <Text style={styles.itemTexto}>{item}</Text>

                  <View style={styles.statusButtons}>
                    <TouchableOpacity
                      style={[styles.statusBtn, status === 'ok' && styles.statusBtnOk]}
                      onPress={() => toggleItem(ambienteAtual.id, catIndex, itemIndex, 'ok')}
                    >
                      <Ionicons name="checkmark" size={16} color={status === 'ok' ? '#FFF' : '#4CAF50'} />
                      <Text style={[styles.statusBtnText, status === 'ok' && styles.statusBtnTextActive, { color: status === 'ok' ? '#FFF' : '#4CAF50' }]}>OK</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.statusBtn, status === 'risco' && styles.statusBtnRisco]}
                      onPress={() => toggleItem(ambienteAtual.id, catIndex, itemIndex, 'risco')}
                    >
                      <Ionicons name="alert" size={16} color={status === 'risco' ? '#FFF' : '#F44336'} />
                      <Text style={[styles.statusBtnText, status === 'risco' && styles.statusBtnTextActive, { color: status === 'risco' ? '#FFF' : '#F44336' }]}>Risco</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.statusBtn, status === 'na' && styles.statusBtnNa]}
                      onPress={() => toggleItem(ambienteAtual.id, catIndex, itemIndex, 'na')}
                    >
                      <Text style={[styles.statusBtnText, status === 'na' && styles.statusBtnTextActive, { color: status === 'na' ? '#FFF' : '#9E9E9E' }]}>N/A</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.statusBtn, status === 'pendente' && styles.statusBtnPendente]}
                      onPress={() => toggleItem(ambienteAtual.id, catIndex, itemIndex, 'pendente')}
                    >
                      <Ionicons name="time" size={16} color={status === 'pendente' ? '#FFF' : '#FF9800'} />
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>
        ))}

        <View style={styles.checklistFooter}>
          <Text style={styles.footerTexto}>
            ✅ Marque os itens conforme você verificar cada ponto de segurança
          </Text>
        </View>

        {/* Botão Próximo Ambiente - aparece sempre */}
        {(() => {
          const todosAmbientes = [...ambientesFiltrados];
          const indexAtual = todosAmbientes.findIndex(a => a.id === ambienteAtual.id);
          const proximoAmbiente = indexAtual < todosAmbientes.length - 1 ? todosAmbientes[indexAtual + 1] : null;

          if (proximoAmbiente) {
            return (
              <TouchableOpacity
                style={styles.proximoAmbienteBtn}
                onPress={() => setAmbienteAtual(proximoAmbiente)}
              >
                <Ionicons name="arrow-forward" size={20} color="#FFF" />
                <Text style={styles.proximoAmbienteBtnTexto}>
                  Próximo: {proximoAmbiente.emoji} {proximoAmbiente.nome}
                </Text>
              </TouchableOpacity>
            );
          }
          return null;
        })()}

        <TouchableOpacity
          style={styles.voltarBtn}
          onPress={() => setModalVisible(false)}
        >
          <Text style={styles.voltarBtnTexto}>Voltar à Lista de Ambientes</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  };

  const progressoGeral = calcularProgressoGeral();
  const ambientesFase1 = ambientesFiltrados.filter(a => a.fase === 1);
  const ambientesFase2 = ambientesFiltrados.filter(a => a.fase === 2);
  const ambientesFase3 = ambientesFiltrados.filter(a => a.fase === 3);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Mapeamento de Riscos</Text>
          <Text style={styles.headerSubtitle}>16 Ambientes • 224 Verificações</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      {/* Progresso Geral */}
      <View style={styles.progressoGeralCard}>
        <View style={styles.progressoGeralHeader}>
          <Ionicons name="home" size={32} color="Colors.primary" />
          <View style={styles.progressoGeralInfo}>
            <Text style={styles.progressoGeralTitulo}>Segurança da Casa</Text>
            <Text style={styles.progressoGeralSubtitulo}>
              {ambientesFiltrados.length} ambientes mapeados
            </Text>
          </View>
          <View style={styles.progressoGeralCirculo}>
            <Text style={styles.progressoGeralNumero}>{progressoGeral}</Text>
            <Text style={styles.progressoGeralPorcentagem}>%</Text>
          </View>
        </View>
      </View>

      {/* Lista de Ambientes */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* FASE 1: ESSENCIAIS */}
        <View style={styles.faseHeader}>
          <Text style={styles.faseTitulo}>🏠 Ambientes Essenciais</Text>
          <Text style={styles.faseSubtitulo}>Prioridade máxima para toda casa</Text>
        </View>
        {ambientesFase1.map(ambiente => renderAmbienteCard(ambiente))}

        {/* Botão Expandir Fase 2 */}
        {renderBotaoExpandirFase(2, 'Mostrar Ambientes Complementares', '➕')}

        {/* FASE 2: COMPLEMENTARES */}
        {fasesVisiveis.includes(2) && (
          <>
            <View style={styles.faseHeader}>
              <Text style={styles.faseTitulo}>🏡 Ambientes Complementares</Text>
              <Text style={styles.faseSubtitulo}>Áreas importantes da casa</Text>
            </View>
            {ambientesFase2.map(ambiente => renderAmbienteCard(ambiente))}
          </>
        )}

        {/* Botão Expandir Fase 3 */}
        {fasesVisiveis.includes(2) && renderBotaoExpandirFase(3, 'Mostrar Ambientes Opcionais', '➕')}

        {/* FASE 3: OPCIONAIS */}
        {fasesVisiveis.includes(3) && (
          <>
            <View style={styles.faseHeader}>
              <Text style={styles.faseTitulo}>🏘️ Ambientes Opcionais</Text>
              <Text style={styles.faseSubtitulo}>Áreas adicionais da casa</Text>
            </View>
            {ambientesFase3.map(ambiente => renderAmbienteCard(ambiente))}
          </>
        )}

        <View style={styles.infoCard}>
          <Text style={styles.infoTitulo}>💡 Como funciona?</Text>
          <Text style={styles.infoTexto}>
            1. Toque em um ambiente para abrir o checklist{'\n'}
            2. Marque os itens conforme você verifica{'\n'}
            3. Use os botões + para ativar ambientes opcionais{'\n'}
            4. Expanda as fases para ver mais ambientes{'\n'}
            5. Acompanhe seu progresso de segurança
          </Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Modal do Checklist */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity
              style={styles.modalBackButton}
              onPress={() => setModalVisible(false)}
            >
              <Ionicons name="arrow-back" size={24} color="#333" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>{ambienteAtual?.emoji} {ambienteAtual?.nome || 'Checklist'}</Text>
            <View style={{ width: 40 }} />
          </View>

          {renderChecklist()}
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#666',
  },
  progressoGeralCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginTop: 16,
    padding: 20,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  progressoGeralHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressoGeralInfo: {
    flex: 1,
    marginLeft: 16,
  },
  progressoGeralTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  progressoGeralSubtitulo: {
    fontSize: 13,
    color: '#666',
  },
  progressoGeralCirculo: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#2196F3',
  },
  progressoGeralNumero: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  progressoGeralPorcentagem: {
    fontSize: 12,
    color: '#2196F3',
  },
  scrollView: {
    flex: 1,
    marginTop: 16,
  },
  faseHeader: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
  },
  faseTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  faseSubtitulo: {
    fontSize: 13,
    color: '#666',
  },
  botaoExpandir: {
    backgroundColor: '#E3F2FD',
    marginHorizontal: 16,
    marginVertical: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#2196F3',
    borderStyle: 'dashed',
  },
  botaoExpandirContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoExpandirEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  botaoExpandirTexto: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  ambienteCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  ambienteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  ambienteEmoji: {
    fontSize: 36,
    marginRight: 12,
  },
  ambienteInfo: {
    flex: 1,
  },
  ambienteNome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  ambienteDescricao: {
    fontSize: 12,
    color: '#666',
  },
  toggleButton: {
    padding: 8,
  },
  progressoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressoBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
    marginRight: 12,
  },
  progressoFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressoTexto: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    width: 40,
    textAlign: 'right',
  },
  prioridadeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  prioridadeTexto: {
    fontSize: 11,
    color: '#666',
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#E3F2FD',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  infoTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 8,
  },
  infoTexto: {
    fontSize: 13,
    color: '#0D47A1',
    lineHeight: 20,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  modalBackButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  checklistContainer: {
    flex: 1,
    padding: 16,
  },
  checklistHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
  },
  checklistEmoji: {
    fontSize: 48,
    marginRight: 16,
  },
  checklistTitulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  categoriaContainer: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  categoriaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#E0E0E0',
  },
  categoriaEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  categoriaNome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  checkboxMarcado: {
    backgroundColor: '#2196F3',
  },
  itemTexto: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  itemTextoMarcado: {
    color: '#999',
    textDecorationLine: 'line-through',
  },
  checklistFooter: {
    backgroundColor: '#E8F5E9',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
    marginBottom: 20,
  },
  footerTexto: {
    fontSize: 13,
    color: '#2E7D32',
    lineHeight: 20,
  },
  // Enhanced Footer Styles
  checklistFooterEnhanced: {
    padding: 16,
    marginTop: 16,
  },
  progressoAmbienteCard: {
    backgroundColor: '#F5F5F5',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  progressoAmbienteLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  progressoAmbienteBar: {
    height: 12,
    backgroundColor: '#E0E0E0',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressoAmbienteFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 6,
  },
  progressoAmbienteTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  ambienteCompletoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8F5E9',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 8,
  },
  ambienteCompletoTexto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  proximoAmbienteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2196F3',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 8,
  },
  proximoAmbienteBtnTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF',
  },
  voltarBtn: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  voltarBtnTexto: {
    fontSize: 14,
    color: '#666',
  },
  // Estilos para checklist com 4 opções
  checklistItemCard: {
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  statusButtons: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  statusBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFF',
    gap: 4,
  },
  statusBtnOk: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  statusBtnRisco: {
    backgroundColor: '#F44336',
    borderColor: '#F44336',
  },
  statusBtnNa: {
    backgroundColor: '#9E9E9E',
    borderColor: '#9E9E9E',
  },
  statusBtnPendente: {
    backgroundColor: '#FF9800',
    borderColor: '#FF9800',
  },
  statusBtnText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statusBtnTextActive: {
    color: '#FFF',
  },
});


