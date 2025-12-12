import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage/lib/module';

const ProfileContext = createContext();

export const useProfiles = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfiles deve ser usado dentro de ProfileProvider');
  }
  return context;
};

export const ProfileProvider = ({ children }) => {
  const [profiles, setProfiles] = useState([]);
  const [activeProfiles, setActiveProfiles] = useState([]);
  const [primaryProfile, setPrimaryProfileState] = useState(null); // Perfil principal ativo
  const [loading, setLoading] = useState(true);

  // Carregar perfis do AsyncStorage
  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = async () => {
    try {
      const stored = await AsyncStorage.getItem('@perfis');
      const storedPrimary = await AsyncStorage.getItem('perfil_ativo');

      if (stored) {
        const parsedProfiles = JSON.parse(stored);
        setProfiles(parsedProfiles);
        // Todos os perfis começam ativos
        setActiveProfiles(parsedProfiles.map(p => p.id));
      }

      // Carregar perfil principal
      if (storedPrimary) {
        setPrimaryProfileState(JSON.parse(storedPrimary));
      }
    } catch (error) {
      console.error('Erro ao carregar perfis:', error);
    } finally {
      setLoading(false);
    }
  };

  // Definir perfil principal (usado para personalização)
  const setPrimaryProfile = async (profile) => {
    try {
      if (profile) {
        await AsyncStorage.setItem('perfil_ativo', JSON.stringify(profile));
      } else {
        await AsyncStorage.removeItem('perfil_ativo');
      }
      setPrimaryProfileState(profile);
    } catch (error) {
      console.error('Erro ao salvar perfil principal:', error);
    }
  };

  const saveProfiles = async (newProfiles) => {
    try {
      await AsyncStorage.setItem('@perfis', JSON.stringify(newProfiles));
      setProfiles(newProfiles);
    } catch (error) {
      console.error('Erro ao salvar perfis:', error);
    }
  };

  const addProfile = async (profile) => {
    const newProfile = {
      ...profile,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const updated = [...profiles, newProfile];
    await saveProfiles(updated);
    setActiveProfiles([...activeProfiles, newProfile.id]);
    return newProfile;
  };

  const updateProfile = async (id, updates) => {
    const updated = profiles.map(p => (p.id === id ? { ...p, ...updates } : p));
    await saveProfiles(updated);
  };

  const deleteProfile = async (id) => {
    const updated = profiles.filter(p => p.id !== id);
    await saveProfiles(updated);
    setActiveProfiles(activeProfiles.filter(pid => pid !== id));
  };

  const toggleActiveProfile = (id) => {
    if (activeProfiles.includes(id)) {
      setActiveProfiles(activeProfiles.filter(pid => pid !== id));
    } else {
      setActiveProfiles([...activeProfiles, id]);
    }
  };

  // FUNÇÕES DE FILTRAGEM INTELIGENTE

  const getActiveProfiles = () => {
    return profiles.filter(p => activeProfiles.includes(p.id));
  };

  const hasAgeGroup = (ageGroup) => {
    const active = getActiveProfiles();
    return active.some(profile => getAgeGroup(profile.idade) === ageGroup);
  };

  const getAgeGroup = (idade) => {
    if (idade < 1) return 'baby';
    if (idade < 13) return 'child';
    if (idade < 18) return 'teen';
    if (idade < 60) return 'adult';
    return 'elderly';
  };

  const hasPcD = () => {
    return getActiveProfiles().some(p => p.pcd === true);
  };

  const getRelevantContent = (contentConfig) => {
    /*
    contentConfig = {
      ageGroups: ['baby', 'child', 'teen', 'adult', 'elderly'],
      requiresPcD: false,
      priority: 'high' | 'medium' | 'low'
    }
    */
    const active = getActiveProfiles();

    if (active.length === 0) {
      return { relevant: true, priority: 'medium' };
    }

    let relevant = false;
    let maxPriority = 'low';

    active.forEach(profile => {
      const ageGroup = getAgeGroup(profile.idade);

      if (contentConfig.ageGroups.includes(ageGroup)) {
        relevant = true;
        if (contentConfig.priority === 'high') maxPriority = 'high';
        else if (contentConfig.priority === 'medium' && maxPriority !== 'high') {
          maxPriority = 'medium';
        }
      }

      if (contentConfig.requiresPcD && profile.pcd) {
        relevant = true;
        maxPriority = 'high';
      }
    });

    return { relevant, priority: maxPriority };
  };

  const getPrioritizedChecklists = () => {
    const priorities = [];
    const active = getActiveProfiles();

    if (active.length === 0) return [];

    // Bebês
    if (hasAgeGroup('baby')) {
      priorities.push({ id: 4, priority: 'critical', reason: 'Bebê em casa' });
      priorities.push({ id: 7, priority: 'high', reason: 'Segurança no banho' });
      priorities.push({ id: 1, priority: 'high', reason: 'Risco de queimaduras' });
    }

    // Crianças
    if (hasAgeGroup('child')) {
      priorities.push({ id: 3, priority: 'high', reason: 'Quartos infantis' });
      priorities.push({ id: 2, priority: 'high', reason: 'Sala de estar' });
      priorities.push({ id: 13, priority: 'high', reason: 'Segurança na piscina' });
    }

    // Idosos
    if (hasAgeGroup('elderly')) {
      priorities.push({ id: 5, priority: 'critical', reason: 'Idoso em casa' });
      priorities.push({ id: 7, priority: 'critical', reason: 'Risco de quedas' });
      priorities.push({ id: 9, priority: 'critical', reason: 'Escadas e corredores' });
    }

    // PcD
    if (hasPcD()) {
      priorities.push({ id: 6, priority: 'critical', reason: 'Acessibilidade' });
      priorities.push({ id: 7, priority: 'critical', reason: 'Banheiro adaptado' });
    }

    return priorities;
  };

  const getPrioritizedAlerts = () => {
    const alerts = [];
    const active = getActiveProfiles();

    if (active.length === 0) return [];

    if (hasAgeGroup('baby')) {
      alerts.push({
        id: 1,
        title: '⚠️ Engasgo em Bebês',
        description: 'Protocolo atualizado AHA 2024 - Usar PLANTA DA MÃO',
        screen: 'Engasgo',
        priority: 'critical',
      });
      alerts.push({
        id: 2,
        title: '🪙 MOEDAS = PERIGO!',
        description: 'Principal causa de asfixia em crianças < 5 anos',
        screen: 'Engasgo',
        priority: 'critical',
      });
    }

    if (hasAgeGroup('child')) {
      alerts.push({
        id: 3,
        title: '🏊 Proteção de Piscina',
        description: 'Cerca obrigatória com 1,5m de altura',
        screen: 'ChecklistDetail',
        params: { comodoId: 13 },
        priority: 'high',
      });
      alerts.push({
        id: 4,
        title: '🔌 Proteger Tomadas',
        description: 'TODAS as tomadas devem ter proteção',
        screen: 'Dispositivos',
        priority: 'high',
      });
    }

    if (hasAgeGroup('elderly')) {
      alerts.push({
        id: 5,
        title: '🪜 Prevenção de Quedas',
        description: 'Corrimãos, iluminação e pisos antiderrapantes',
        screen: 'RiscosFisicos',
        priority: 'critical',
      });
      alerts.push({
        id: 6,
        title: '🚿 Barras de Apoio',
        description: 'Instalação obrigatória no banheiro',
        screen: 'Dispositivos',
        priority: 'critical',
      });
    }

    if (hasPcD()) {
      alerts.push({
        id: 7,
        title: '♿ Acessibilidade',
        description: 'Verificar rampas, largura de portas e alturas',
        screen: 'ChecklistDetail',
        params: { comodoId: 6 },
        priority: 'critical',
      });
    }

    return alerts;
  };

  const value = {
    profiles,
    activeProfiles,
    primaryProfile, // Perfil principal para personalização
    loading,
    addProfile,
    updateProfile,
    deleteProfile,
    toggleActiveProfile,
    setPrimaryProfile, // Função para definir perfil principal
    getActiveProfiles,
    hasAgeGroup,
    hasPcD,
    getRelevantContent,
    getPrioritizedChecklists,
    getPrioritizedAlerts,
  };

  return (
    <ProfileContext.Provider value={value}>
      {children}
    </ProfileContext.Provider>
  );
};