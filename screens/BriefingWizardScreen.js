import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    TextInput,
    Alert,
    Animated,
    Dimensions,
    Platform,
    KeyboardAvoidingView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../utils/Theme';
import checklistData from '../data/checklist_full';
import { MEDICAL_CONDITIONS, ALLERGIES, ACCESSIBILITY_NEEDS } from '../data/profile_options';
import ProfileService from '../services/ProfileService';

const { width } = Dimensions.get('window');

const STEPS = [
    { id: 'welcome', title: 'Bem-vindo' },
    { id: 'property', title: 'Seu Imóvel' },
    { id: 'family_routine', title: 'Quem Mora com Você' },
    { id: 'accessibility', title: 'Acessibilidade' },
    { id: 'medical', title: 'Saúde' },
    { id: 'allergies', title: 'Alergias' },
    { id: 'pets', title: 'Pets' },
    { id: 'completion', title: 'Conclusão' }
];

export default function BriefingWizardScreen({ navigation, route }) {
    const profile = route.params?.profile;
    const isEditing = !!profile;

    const [currentStep, setCurrentStep] = useState(0);

    const [answers, setAnswers] = useState(profile?.answers || {});
    const [name, setName] = useState(profile?.nome || '');
    const [birthDate, setBirthDate] = useState(profile?.birthDate || '');
    const [gender, setGender] = useState(profile?.gender || '');
    const [activeGroups, setActiveGroups] = useState(new Set(profile?.activeGroups || ['geral']));
    const [propertyType, setPropertyType] = useState(profile?.propertyType || null);
    const [profileType, setProfileType] = useState(profile?.tipo || 'human'); // 'human' | 'pet'

    const [accessibilityNeeds, setAccessibilityNeeds] = useState(profile?.accessibilityNeeds || []);
    const [medicalConditions, setMedicalConditions] = useState(profile?.medicalConditions || []);
    const [allergies, setAllergies] = useState(profile?.allergies || []);
    const [customCondition, setCustomCondition] = useState('');
    const [customAllergy, setCustomAllergy] = useState('');

    // NOVO: Quantos moradores e pets
    const [totalMoradores, setTotalMoradores] = useState(profile?.meta?.totalMoradoresEsperados || 1);
    const [totalPets, setTotalPets] = useState(profile?.meta?.totalPetsEsperados || 0);

    // NOVO: Lista de membros da família (nome, parentesco, data nasc, sexo)
    const [familyMembers, setFamilyMembers] = useState([]);
    const [petMembers, setPetMembers] = useState([]);

    // Constantes de parentesco
    const PARENTESCOS = [
        { id: 'conjuge', label: 'Cônjuge', emoji: '👫' },
        { id: 'filho', label: 'Filho(a)', emoji: '👶' },
        { id: 'pai', label: 'Pai', emoji: '👨' },
        { id: 'mae', label: 'Mãe', emoji: '👩' },
        { id: 'avo', label: 'Avô/Avó', emoji: '👴' },
        { id: 'sogro', label: 'Sogro(a)', emoji: '👤' },
        { id: 'irmao', label: 'Irmão(ã)', emoji: '👥' },
        { id: 'outro', label: 'Outro', emoji: '🏠' },
    ];

    // Adicionar membro da família
    const addFamilyMember = () => {
        setFamilyMembers([...familyMembers, {
            id: Date.now().toString(),
            nome: '',
            parentesco: '',
            dataNascimento: '',
            sexo: ''
        }]);
    };

    // Atualizar membro
    const updateFamilyMember = (id, field, value) => {
        setFamilyMembers(familyMembers.map(m =>
            m.id === id ? { ...m, [field]: value } : m
        ));
    };

    // Remover membro
    const removeFamilyMember = (id) => {
        setFamilyMembers(familyMembers.filter(m => m.id !== id));
    };

    // Adicionar pet
    const addPetMember = () => {
        setPetMembers([...petMembers, {
            id: Date.now().toString(),
            nome: '',
            especie: 'cachorro',
            raca: ''
        }]);
    };

    // Atualizar pet
    const updatePetMember = (id, field, value) => {
        setPetMembers(petMembers.map(p =>
            p.id === id ? { ...p, [field]: value } : p
        ));
    };

    // Remover pet
    const removePetMember = (id) => {
        setPetMembers(petMembers.filter(p => p.id !== id));
    };

    const toggleSelection = (list, setList, item) => {
        if (list.includes(item)) {
            setList(list.filter(i => i !== item));
        } else {
            setList([...list, item]);
        }
    };

    const slideAnim = useRef(new Animated.Value(0)).current;
    const progressAnim = useRef(new Animated.Value(0)).current;

    const getFilteredSteps = () => {
        if (profileType === 'pet') {
            return STEPS.filter(step => step.id !== 'pets');
        }
        return STEPS;
    };

    const filteredSteps = getFilteredSteps();

    useEffect(() => {
        Animated.timing(progressAnim, {
            toValue: (currentStep + 1) / filteredSteps.length,
            duration: 300,
            useNativeDriver: false
        }).start();
    }, [currentStep, profileType]);

    const isValidDate = (dateString) => {
        if (!dateString || dateString.length !== 10) return false;
        const [day, month, year] = dateString.split('/').map(Number);
        if (!day || !month || !year) return false;
        if (month < 1 || month > 12) return false;
        if (day < 1 || day > 31) return false;
        const date = new Date(year, month - 1, day);
        if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return false;
        const today = new Date();
        if (date > today) return false; // Future date
        if (year < 1900) return false; // Too old
        return true;
    };

    const handleNext = () => {
        const currentStepId = filteredSteps[currentStep].id;

        if (currentStepId === 'welcome') {
            if (!name.trim()) {
                Alert.alert('Atenção', 'Por favor, digite um nome para o perfil.');
                return;
            }
            if (birthDate && !isValidDate(birthDate)) {
                Alert.alert('Atenção', 'Por favor, insira uma data de nascimento válida (DD/MM/AAAA).');
                return;
            }
        }

        if (currentStepId === 'property' && !propertyType) {
            Alert.alert('Atenção', 'Por favor, selecione o tipo de imóvel.');
            return;
        }

        if (currentStep < filteredSteps.length - 1) {
            Animated.sequence([
                Animated.timing(slideAnim, { toValue: -width, duration: 200, useNativeDriver: true }),
                Animated.timing(slideAnim, { toValue: 0, duration: 0, useNativeDriver: true })
            ]).start(() => {
                setCurrentStep(currentStep + 1);
            });
        } else {
            finishBriefing();
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        } else {
            if (navigation.canGoBack()) {
                navigation.goBack();
            } else {
                navigation.navigate("MainTabs", { screen: "Perfil" });
            }
        }
    };
    const finishBriefing = async () => {
        try {
            const profileId = route.params?.profile?.id || Date.now().toString();
            const newProfile = {
                id: profileId,
                nome: name || `Perfil ${profileId.substr(0, 4)}`,
                id: profileId,
                nome: name || `Perfil ${profileId.substr(0, 4)}`,
                tipo: profileType,
                birthDate,
                gender,
                answers: answers,
                propertyType,
                activeGroups: Array.from(activeGroups),
                accessibilityNeeds,
                medicalConditions,
                allergies,
                createdAt: route.params?.profile?.createdAt || new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            const existingProfilesJson = await AsyncStorage.getItem('@perfis');
            let profiles = existingProfilesJson ? JSON.parse(existingProfilesJson) : [];

            const index = profiles.findIndex(p => p.id === profileId);
            if (index >= 0) {
                profiles[index] = newProfile;
            } else {
                profiles.push(newProfile);
            }

            await AsyncStorage.setItem('@perfis', JSON.stringify(profiles));

            await AsyncStorage.setItem('@user_security_profile', JSON.stringify(newProfile));

            // NOVO: Salvar meta via ProfileService (quantos moradores/pets esperados)
            await ProfileService.setMeta({
                totalMoradoresEsperados: totalMoradores,
                totalPetsEsperados: totalPets,
            });

            // NOVO: Salvar membros da família como perfis pendentes
            for (const member of familyMembers) {
                if (member.nome) {
                    await ProfileService.addPerfil({
                        nome: member.nome,
                        parentesco: member.parentesco,
                        dataNascimento: member.dataNascimento,
                        sexo: member.sexo,
                        completo: false, // Marcar como pendente para completar detalhes depois
                    }, 'humano');
                }
            }

            // NOVO: Salvar pets como perfis pendentes
            for (const pet of petMembers) {
                if (pet.nome) {
                    await ProfileService.addPerfil({
                        nome: pet.nome,
                        especie: pet.especie,
                        raca: pet.raca,
                        completo: false,
                    }, 'pet');
                }
            }

            Alert.alert(
                "Perfil Salvo!",
                "As configurações de segurança foram atualizadas.",
                [{
                    text: "OK",
                    onPress: async () => {
                        const mapping = await AsyncStorage.getItem('@home_mapping');
                        const hasMapping = mapping && JSON.parse(mapping).length > 0;

                        if (!hasMapping) {
                            Alert.alert(
                                "Mapeamento da Casa",
                                "Para finalizar, vamos mapear rapidamente os riscos da sua casa.",
                                [{ text: "Vamos lá", onPress: () => navigation.replace("HomeMapping") }]
                            );
                        } else {
                            if (route.params?.isOnboarding) {
                                navigation.replace("MainTabs");
                            } else {
                                if (navigation.canGoBack()) {
                                    navigation.goBack();
                                } else {
                                    navigation.navigate("MainTabs", { screen: "Perfil" });
                                }
                            }
                        }
                    }
                }]
            );
        } catch (error) {
            console.error("Erro ao salvar briefing:", error);
            Alert.alert("Erro", "Não foi possível salvar o perfil.");
        }
    };

    const deleteProfile = async () => {
        Alert.alert(
            "Excluir Perfil",
            "Tem certeza que deseja excluir este perfil? Esta ação não pode ser desfeita.",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Excluir",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            const existingProfilesJson = await AsyncStorage.getItem('@perfis');
                            let profiles = existingProfilesJson ? JSON.parse(existingProfilesJson) : [];
                            const newProfiles = profiles.filter(p => p.id !== profile.id);
                            await AsyncStorage.setItem('@perfis', JSON.stringify(newProfiles));

                            const activeProfileJson = await AsyncStorage.getItem('@user_security_profile');
                            if (activeProfileJson) {
                                const activeProfile = JSON.parse(activeProfileJson);
                                if (activeProfile.id === profile.id) {
                                    await AsyncStorage.removeItem('@user_security_profile');
                                }
                            }

                            if (navigation.canGoBack()) {
                                navigation.goBack();
                            } else {
                                navigation.navigate("MainTabs", { screen: "Perfil" });
                            }
                        } catch (error) {
                            console.error("Erro ao excluir:", error);
                            Alert.alert("Erro", "Não foi possível excluir o perfil.");
                        }
                    }
                }
            ]
        );
    };


    const renderWelcome = () => (
        <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={[styles.stepContainer, { paddingBottom: 150 }]}
        >
            <View style={styles.iconContainer}>
                <Ionicons name={profileType === 'pet' ? "paw" : "person-add"} size={48} color={Colors.primary} />
            </View>
            <Text style={styles.stepTitle}>{isEditing ? 'Editar Perfil' : 'Novo Perfil'}</Text>
            <Text style={styles.stepDesc}>
                {isEditing
                    ? 'Atualize as informações de segurança.'
                    : 'Crie um perfil personalizado para proteção.'}
            </Text>

            {/* PROFILE TYPE SELECTOR */}
            <View style={{ flexDirection: 'row', gap: 12, marginBottom: 24, width: '100%' }}>
                <TouchableOpacity
                    style={[styles.typeCard, profileType === 'human' && styles.typeCardActive]}
                    onPress={() => setProfileType('human')}
                >
                    <Ionicons name="person" size={32} color={profileType === 'human' ? Colors.primary : Colors.textSecondary} />
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.typeCard, profileType === 'pet' && styles.typeCardActive]}
                    onPress={() => setProfileType('pet')}
                >
                    <Ionicons name="paw" size={32} color={profileType === 'pet' ? Colors.primary : Colors.textSecondary} />
                </TouchableOpacity>
            </View>

            <View style={{ width: '100%', marginBottom: 24 }}>
                <Text style={styles.label}>{profileType === 'pet' ? 'Nome do Pet' : 'Nome do Perfil'}</Text>
                <View style={styles.inputCard}>
                    <Ionicons name={profileType === 'pet' ? "paw-outline" : "person-outline"} size={20} color={Colors.textTertiary} style={styles.inputIcon} />
                    <TextInput
                        style={styles.input}
                        placeholder={profileType === 'pet' ? "Ex: Rex, Luna" : "Ex: Casa, Escritório, Mãe"}
                        placeholderTextColor={Colors.textTertiary}
                        value={name}
                        onChangeText={setName}
                        autoFocus={!isEditing}
                    />
                </View>
            </View>

            <View style={{ width: '100%', marginBottom: 24 }}>
                <Text style={styles.label}>Data de Nascimento</Text>
                <View style={styles.inputCard}>
                    <Ionicons name="calendar-outline" size={20} color={Colors.textTertiary} style={styles.inputIcon} />
                    <TextInput
                        style={styles.input}
                        placeholder="DD/MM/AAAA"
                        placeholderTextColor={Colors.textTertiary}
                        value={birthDate}
                        onChangeText={(text) => {
                            let formatted = text.replace(/\D/g, '');
                            if (formatted.length > 2) formatted = formatted.replace(/^(\d{2})(\d)/, '$1/$2');
                            if (formatted.length > 5) formatted = formatted.replace(/^(\d{2})\/(\d{2})(\d)/, '$1/$2/$3');
                            if (formatted.length > 10) formatted = formatted.substr(0, 10);
                            setBirthDate(formatted);
                        }}
                        keyboardType="numeric"
                        maxLength={10}
                    />
                </View>
            </View>

            <View style={{ width: '100%', marginBottom: 40 }}>
                <Text style={styles.label}>Gênero</Text>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                    {(profileType === 'pet' ? ['Macho', 'Fêmea'] : ['Masculino', 'Feminino', 'Outro']).map((g) => (
                        <TouchableOpacity
                            key={g}
                            style={[
                                styles.genderButton,
                                gender === g && styles.genderButtonActive
                            ]}
                            onPress={() => setGender(g)}
                        >
                            <Text style={[
                                styles.genderButtonText,
                                gender === g && styles.genderButtonTextActive
                            ]}>{g}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            {isEditing && (
                <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={deleteProfile}
                >
                    <Ionicons name="trash-outline" size={20} color={Colors.error} />
                    <Text style={styles.deleteButtonText}>Excluir Perfil</Text>
                </TouchableOpacity>
            )}
        </ScrollView>
    );

    const renderProperty = () => (
        <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Qual o tipo do seu imóvel?</Text>
            <Text style={styles.stepDesc}>Isso define quais verificações de segurança faremos.</Text>

            <View style={styles.optionsGrid}>
                {[
                    { id: 'casa', label: 'Casa Térrea', icon: 'home', desc: '1 andar' },
                    { id: 'sobrado', label: 'Sobrado', icon: 'business-outline', desc: '2+ andares' },
                    { id: 'apartamento', label: 'Apartamento', icon: 'business' },
                    { id: 'condominio', label: 'Condomínio', icon: 'grid', desc: 'Casa em condomínio' }
                ].map(opt => (
                    <TouchableOpacity
                        key={opt.id}
                        style={[styles.optionCard, propertyType === opt.id && styles.optionCardActive]}
                        onPress={() => setPropertyType(opt.id)}
                    >
                        <Ionicons
                            name={opt.icon}
                            size={32}
                            color={propertyType === opt.id ? Colors.primary : Colors.textSecondary}
                        />
                        <Text style={[styles.optionLabel, propertyType === opt.id && styles.optionLabelActive]}>
                            {opt.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    const renderFamilyRoutine = () => {
        return (
            <ScrollView contentContainerStyle={[styles.scrollContent, { paddingBottom: 120 }]}>
                <Text style={styles.stepTitle}>Quem Mora com Você?</Text>
                <Text style={styles.stepDesc}>
                    Informe quem você quer proteger. Isso personaliza todo o app para sua família.
                </Text>

                {/* ADICIONAR PESSOA */}
                <View style={styles.familyCountCard}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Ionicons name="people" size={28} color={Colors.primary} />
                            <Text style={[styles.familyCountLabel, { marginLeft: 12 }]}>
                                Membros da Família ({familyMembers.length})
                            </Text>
                        </View>
                        <TouchableOpacity
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                backgroundColor: Colors.primary,
                                paddingHorizontal: 14,
                                paddingVertical: 8,
                                borderRadius: 20,
                                gap: 6,
                            }}
                            onPress={addFamilyMember}
                        >
                            <Ionicons name="person-add" size={18} color="#FFF" />
                            <Text style={{ color: '#FFF', fontWeight: '600', fontSize: 13 }}>Adicionar</Text>
                        </TouchableOpacity>
                    </View>

                    {/* LISTA DE MEMBROS */}
                    {familyMembers.map((member, index) => {
                        const isComplete = member.nome && member.nome.trim().length > 0;
                        return (
                            <View
                                key={member.id}
                                style={[
                                    styles.memberCard,
                                    isComplete && { borderLeftColor: '#4CAF50', borderColor: '#4CAF5030' }
                                ]}
                            >
                                <View style={styles.memberHeader}>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                        {isComplete && (
                                            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                                        )}
                                        <Text style={styles.memberIndex}>
                                            {isComplete ? member.nome : `Pessoa ${index + 1}`}
                                        </Text>
                                    </View>
                                    <TouchableOpacity onPress={() => removeFamilyMember(member.id)}>
                                        <Ionicons name="close-circle" size={24} color="#F44336" />
                                    </TouchableOpacity>
                                </View>

                                {/* Nome */}
                                <TextInput
                                    style={[
                                        styles.memberInput,
                                        isComplete && { borderColor: '#4CAF50', backgroundColor: '#F1F8E9' }
                                    ]}
                                    placeholder="Nome *"
                                    placeholderTextColor={Colors.textTertiary}
                                    value={member.nome}
                                    onChangeText={(v) => updateFamilyMember(member.id, 'nome', v)}
                                />

                                {/* Parentesco - Grid de botões */}
                                <Text style={styles.memberLabel}>Parentesco</Text>
                                <View style={styles.parentescoGrid}>
                                    {PARENTESCOS.map(p => (
                                        <TouchableOpacity
                                            key={p.id}
                                            style={[
                                                styles.parentescoBtn,
                                                member.parentesco === p.id && styles.parentescoBtnActive
                                            ]}
                                            onPress={() => updateFamilyMember(member.id, 'parentesco', p.id)}
                                        >
                                            <Text style={{ fontSize: 18 }}>{p.emoji}</Text>
                                            <Text style={[
                                                styles.parentescoText,
                                                member.parentesco === p.id && { color: '#FFF' }
                                            ]}>{p.label}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>

                                {/* Data Nascimento e Sexo */}
                                <View style={{ flexDirection: 'row', gap: 10 }}>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.memberLabel}>Data Nasc.</Text>
                                        <TextInput
                                            style={styles.memberInput}
                                            placeholder="DD/MM/AAAA"
                                            placeholderTextColor={Colors.textTertiary}
                                            value={member.dataNascimento}
                                            onChangeText={(v) => {
                                                // Auto-format date
                                                let formatted = v.replace(/\D/g, '');
                                                if (formatted.length > 2) formatted = formatted.slice(0, 2) + '/' + formatted.slice(2);
                                                if (formatted.length > 5) formatted = formatted.slice(0, 5) + '/' + formatted.slice(5, 9);
                                                updateFamilyMember(member.id, 'dataNascimento', formatted);
                                            }}
                                            keyboardType="numeric"
                                            maxLength={10}
                                        />
                                    </View>
                                    <View style={{ width: 100 }}>
                                        <Text style={styles.memberLabel}>Sexo</Text>
                                        <View style={{ flexDirection: 'row', gap: 8 }}>
                                            <TouchableOpacity
                                                style={[
                                                    styles.sexoBtn,
                                                    member.sexo === 'M' && styles.sexoBtnActive
                                                ]}
                                                onPress={() => updateFamilyMember(member.id, 'sexo', 'M')}
                                            >
                                                <Text style={member.sexo === 'M' ? { color: '#FFF', fontWeight: 'bold' } : {}}>M</Text>
                                            </TouchableOpacity>
                                            <TouchableOpacity
                                                style={[
                                                    styles.sexoBtn,
                                                    member.sexo === 'F' && styles.sexoBtnActive
                                                ]}
                                                onPress={() => updateFamilyMember(member.id, 'sexo', 'F')}
                                            >
                                                <Text style={member.sexo === 'F' ? { color: '#FFF', fontWeight: 'bold' } : {}}>F</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                </View>

                                {/* Indicador de Status */}
                                {isComplete ? (
                                    <View style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginTop: 12,
                                        paddingVertical: 8,
                                        backgroundColor: '#E8F5E9',
                                        borderRadius: 8,
                                        gap: 6
                                    }}>
                                        <Ionicons name="checkmark-circle" size={18} color="#4CAF50" />
                                        <Text style={{ color: '#2E7D32', fontWeight: '600', fontSize: 13 }}>
                                            Membro adicionado!
                                        </Text>
                                    </View>
                                ) : (
                                    <View style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginTop: 12,
                                        paddingVertical: 8,
                                        backgroundColor: '#FFF3E0',
                                        borderRadius: 8,
                                        gap: 6
                                    }}>
                                        <Ionicons name="information-circle" size={18} color="#F57C00" />
                                        <Text style={{ color: '#E65100', fontWeight: '500', fontSize: 13 }}>
                                            Preencha o nome para confirmar
                                        </Text>
                                    </View>
                                )}
                            </View>
                        );
                    })}

                    {familyMembers.length === 0 && (
                        <TouchableOpacity style={styles.emptyMemberCard} onPress={addFamilyMember}>
                            <Ionicons name="person-add-outline" size={32} color={Colors.textTertiary} />
                            <Text style={styles.emptyMemberText}>Toque para adicionar um membro</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* ADICIONAR PET */}
                <View style={[styles.familyCountCard, { marginTop: 16 }]}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Ionicons name="paw" size={28} color="#FF9800" />
                            <Text style={[styles.familyCountLabel, { marginLeft: 12 }]}>
                                Pets ({petMembers.length})
                            </Text>
                        </View>
                        <TouchableOpacity
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                backgroundColor: '#FF9800',
                                paddingHorizontal: 14,
                                paddingVertical: 8,
                                borderRadius: 20,
                                gap: 6,
                            }}
                            onPress={addPetMember}
                        >
                            <Ionicons name="paw" size={18} color="#FFF" />
                            <Text style={{ color: '#FFF', fontWeight: '600', fontSize: 13 }}>Adicionar</Text>
                        </TouchableOpacity>
                    </View>

                    {/* LISTA DE PETS */}
                    {petMembers.map((pet, index) => {
                        const isComplete = pet.nome && pet.nome.trim().length > 0;
                        return (
                            <View
                                key={pet.id}
                                style={[
                                    styles.memberCard,
                                    { borderLeftColor: isComplete ? '#4CAF50' : '#FF9800' },
                                    isComplete && { borderColor: '#4CAF5030' }
                                ]}
                            >
                                <View style={styles.memberHeader}>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                        {isComplete && (
                                            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                                        )}
                                        <Text style={styles.memberIndex}>
                                            {isComplete ? `🐾 ${pet.nome}` : `Pet ${index + 1}`}
                                        </Text>
                                    </View>
                                    <TouchableOpacity onPress={() => removePetMember(pet.id)}>
                                        <Ionicons name="close-circle" size={24} color="#F44336" />
                                    </TouchableOpacity>
                                </View>

                                {/* Nome do Pet */}
                                <TextInput
                                    style={[
                                        styles.memberInput,
                                        isComplete && { borderColor: '#4CAF50', backgroundColor: '#F1F8E9' }
                                    ]}
                                    placeholder="Nome do pet *"
                                    placeholderTextColor={Colors.textTertiary}
                                    value={pet.nome}
                                    onChangeText={(v) => updatePetMember(pet.id, 'nome', v)}
                                />

                                {/* Espécie */}
                                <Text style={styles.memberLabel}>Espécie</Text>
                                <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
                                    {['cachorro', 'gato', 'pássaro', 'outro'].map(esp => (
                                        <TouchableOpacity
                                            key={esp}
                                            style={[
                                                styles.parentescoBtn,
                                                { minWidth: 80 },
                                                pet.especie === esp && { backgroundColor: '#FF9800' }
                                            ]}
                                            onPress={() => updatePetMember(pet.id, 'especie', esp)}
                                        >
                                            <Text style={{ fontSize: 16 }}>
                                                {esp === 'cachorro' ? '🐕' : esp === 'gato' ? '🐈' : esp === 'pássaro' ? '🐦' : '🐾'}
                                            </Text>
                                            <Text style={[
                                                styles.parentescoText,
                                                pet.especie === esp && { color: '#FFF' }
                                            ]}>{esp.charAt(0).toUpperCase() + esp.slice(1)}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>

                                {/* Indicador de Status */}
                                {isComplete ? (
                                    <View style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginTop: 12,
                                        paddingVertical: 8,
                                        backgroundColor: '#E8F5E9',
                                        borderRadius: 8,
                                        gap: 6
                                    }}>
                                        <Ionicons name="checkmark-circle" size={18} color="#4CAF50" />
                                        <Text style={{ color: '#2E7D32', fontWeight: '600', fontSize: 13 }}>
                                            Pet adicionado!
                                        </Text>
                                    </View>
                                ) : (
                                    <View style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginTop: 12,
                                        paddingVertical: 8,
                                        backgroundColor: '#FFF3E0',
                                        borderRadius: 8,
                                        gap: 6
                                    }}>
                                        <Ionicons name="information-circle" size={18} color="#F57C00" />
                                        <Text style={{ color: '#E65100', fontWeight: '500', fontSize: 13 }}>
                                            Preencha o nome para confirmar
                                        </Text>
                                    </View>
                                )}
                            </View>
                        );
                    })}

                    {petMembers.length === 0 && (
                        <TouchableOpacity style={styles.emptyMemberCard} onPress={addPetMember}>
                            <Ionicons name="paw-outline" size={32} color={Colors.textTertiary} />
                            <Text style={styles.emptyMemberText}>Toque para adicionar um pet</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </ScrollView>
        );
    };

    const toggleAnswer = (questionId, sensitiveGroups) => {
        setAnswers(prev => {
            const newAnswers = { ...prev };
            if (newAnswers[questionId]) {
                delete newAnswers[questionId];
            } else {
                newAnswers[questionId] = true;
            }
            return newAnswers;
        });

        if (sensitiveGroups) {
            setActiveGroups(prev => {
                const newGroups = new Set(prev);
                sensitiveGroups.forEach(g => newGroups.add(g));
                return newGroups;
            });
        }
    };

    const renderAccessibility = () => (
        <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Necessidades de Acessibilidade</Text>
            <Text style={styles.stepDesc}>Selecione se alguém na casa possui:</Text>

            <ScrollView contentContainerStyle={styles.chipsGrid}>
                {ACCESSIBILITY_NEEDS.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        style={[styles.chipOption, accessibilityNeeds.includes(item) && styles.chipOptionActive]}
                        onPress={() => toggleSelection(accessibilityNeeds, setAccessibilityNeeds, item)}
                    >
                        <Text style={[styles.chipOptionText, accessibilityNeeds.includes(item) && styles.chipOptionTextActive]}>
                            {item}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );

    const renderMedical = () => (
        <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Condições Médicas</Text>
            <Text style={styles.stepDesc}>Selecione ou adicione condições importantes.</Text>

            <ScrollView style={{ width: '100%', maxHeight: 200, marginBottom: 16 }}>
                <View style={styles.chipsGrid}>
                    {MEDICAL_CONDITIONS.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[styles.chipOption, medicalConditions.includes(item) && styles.chipOptionActive]}
                            onPress={() => toggleSelection(medicalConditions, setMedicalConditions, item)}
                        >
                            <Text style={[styles.chipOptionText, medicalConditions.includes(item) && styles.chipOptionTextActive]}>
                                {item}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            <View style={styles.inputRow}>
                <View style={[styles.inputCard, { flex: 1 }]}>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: Diabetes, Hipertensão..."
                        placeholderTextColor={Colors.textTertiary}
                        value={customCondition}
                        onChangeText={setCustomCondition}
                    />
                </View>
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => {
                        if (customCondition.trim()) {
                            setMedicalConditions([...medicalConditions, customCondition.trim()]);
                            setCustomCondition('');
                        }
                    }}
                >
                    <Ionicons name="add" size={24} color="#FFF" />
                </TouchableOpacity>
            </View>

            <View style={styles.chipsContainer}>
                {medicalConditions.map((item, index) => (
                    <View key={index} style={styles.chip}>
                        <Text style={styles.chipText}>{item}</Text>
                        <TouchableOpacity onPress={() => {
                            setMedicalConditions(medicalConditions.filter((_, i) => i !== index));
                        }}>
                            <Ionicons name="close-circle" size={16} color={Colors.primary} />
                        </TouchableOpacity>
                    </View>
                ))}
            </View>
        </View>
    );

    const renderAllergies = () => (
        <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Alergias</Text>
            <Text style={styles.stepDesc}>Selecione ou adicione alergias conhecidas.</Text>

            <ScrollView style={{ width: '100%', maxHeight: 200, marginBottom: 16 }}>
                <View style={styles.chipsGrid}>
                    {ALLERGIES.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[styles.chipOption, allergies.includes(item) && styles.chipOptionActive]}
                            onPress={() => toggleSelection(allergies, setAllergies, item)}
                        >
                            <Text style={[styles.chipOptionText, allergies.includes(item) && styles.chipOptionTextActive]}>
                                {item}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            <View style={styles.inputRow}>
                <View style={[styles.inputCard, { flex: 1 }]}>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: Penicilina, Amendoim..."
                        placeholderTextColor={Colors.textTertiary}
                        value={customAllergy}
                        onChangeText={setCustomAllergy}
                    />
                </View>
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => {
                        if (customAllergy.trim()) {
                            setAllergies([...allergies, customAllergy.trim()]);
                            setCustomAllergy('');
                        }
                    }}
                >
                    <Ionicons name="add" size={24} color="#FFF" />
                </TouchableOpacity>
            </View>

            <View style={styles.chipsContainer}>
                {allergies.map((item, index) => (
                    <View key={index} style={styles.chip}>
                        <Text style={styles.chipText}>{item}</Text>
                        <TouchableOpacity onPress={() => {
                            setAllergies(allergies.filter((_, i) => i !== index));
                        }}>
                            <Ionicons name="close-circle" size={16} color={Colors.primary} />
                        </TouchableOpacity>
                    </View>
                ))}
            </View>
        </View>
    );

    const renderPets = () => (
        <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Pets na Residência</Text>
            <Text style={styles.stepDesc}>Você possui animais de estimação?</Text>

            <View style={styles.optionsGrid}>
                <TouchableOpacity
                    style={[styles.optionCard, answers['hasPets'] === true && styles.optionCardActive]}
                    onPress={() => {
                        setAnswers(prev => ({ ...prev, hasPets: true }));
                        setActiveGroups(prev => new Set([...prev, 'pets']));
                    }}
                >
                    <Ionicons name="paw" size={32} color={answers['hasPets'] === true ? Colors.primary : Colors.textSecondary} />
                    <Text style={[styles.optionLabel, answers['hasPets'] === true && styles.optionLabelActive]}>Sim</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.optionCard, answers['hasPets'] === false && styles.optionCardActive]}
                    onPress={() => {
                        setAnswers(prev => ({ ...prev, hasPets: false }));
                        setActiveGroups(prev => {
                            const newSet = new Set(prev);
                            newSet.delete('pets');
                            return newSet;
                        });
                    }}
                >
                    <Ionicons name="close-circle-outline" size={32} color={answers['hasPets'] === false ? Colors.primary : Colors.textSecondary} />
                    <Text style={[styles.optionLabel, answers['hasPets'] === false && styles.optionLabelActive]}>Não</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    const renderCompletion = () => (
        <View style={styles.stepContainer}>
            <Ionicons name="checkmark-circle" size={80} color={Colors.success} />
            <Text style={styles.stepTitle}>Perfil Configurado!</Text>
            <Text style={styles.stepDesc}>
                Agora o Vigilaro sabe exatamente o que monitorar na sua casa.
            </Text>

            <View style={styles.summaryCard}>
                <Text style={styles.summaryTitle}>Resumo do Perfil:</Text>
                <Text style={styles.summaryText}>• Nome: {name}</Text>
                <Text style={styles.summaryText}>• Imóvel: {propertyType}</Text>
                <Text style={styles.summaryText}>• Grupos de Risco: {Array.from(activeGroups).join(', ')}</Text>
                <Text style={styles.summaryText}>• Acessibilidade: {accessibilityNeeds.length}</Text>
                <Text style={styles.summaryText}>• Condições: {medicalConditions.length}</Text>
                <Text style={styles.summaryText}>• Alergias: {allergies.length}</Text>
                <Text style={styles.summaryText}>• Pets: {answers['hasPets'] ? 'Sim' : 'Não'}</Text>
            </View>
        </View>
    );

    const renderCurrentStep = () => {
        const stepId = filteredSteps[currentStep].id;
        switch (stepId) {
            case 'welcome': return renderWelcome();
            case 'property': return renderProperty();
            case 'family_routine': return renderFamilyRoutine();
            case 'accessibility': return renderAccessibility();
            case 'medical': return renderMedical();
            case 'allergies': return renderAllergies();
            case 'pets': return renderPets();
            case 'completion': return renderCompletion();
            default: return null;
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={handleBack} style={styles.backButton} hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}>
                        <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
                    </TouchableOpacity>
                    <View style={styles.progressBarBg}>
                        <Animated.View
                            style={[
                                styles.progressBarFill,
                                {
                                    width: progressAnim.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: ['0%', '100%']
                                    })
                                }
                            ]}
                        />
                    </View>
                    <Text style={styles.stepIndicator}>{currentStep + 1}/{filteredSteps.length}</Text>
                </View>

                {/* Content */}
                <View style={styles.content}>
                    {renderCurrentStep()}
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <TouchableOpacity
                        onPress={handleNext}
                        activeOpacity={0.8}
                    >
                        <View
                            style={[styles.nextButton, { backgroundColor: Colors.primary }]}
                        >
                            <Text style={styles.nextButtonText}>
                                {currentStep === filteredSteps.length - 1 ? 'Finalizar Configuração' : 'Continuar'}
                            </Text>
                            <Ionicons name="arrow-forward" size={24} color="#FFF" />
                        </View>
                    </TouchableOpacity>

                    { }
                    {currentStep === 0 && (
                        <TouchableOpacity
                            style={styles.resetButton}

                            onPress={() => {
                                Alert.alert(
                                    "Resetar Tudo?",
                                    "Isso apagará TODOS os perfis e configurações. Usar apenas para testes.",
                                    [
                                        { text: "Cancelar", style: "cancel" },
                                        {
                                            text: "Sim, limpar tudo",
                                            style: "destructive",
                                            onPress: async () => {
                                                await ProfileService.resetAllData();
                                                navigation.reset({
                                                    index: 0,
                                                    routes: [{ name: 'BoasVindas' }],
                                                });
                                            }
                                        }
                                    ]
                                );
                            }}
                        >
                            <Text style={styles.resetButtonText}>Limpar Dados (Dev)</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceVariant,
        backgroundColor: Colors.surface,
    },
    backButton: {
        padding: 4,
    },
    progressBarBg: {
        flex: 1,
        height: 8,
        backgroundColor: Colors.surfaceVariant,
        borderRadius: 4,
        marginHorizontal: Spacing.md,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: Colors.primary,
        borderRadius: 4,
    },
    stepIndicator: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textSecondary,
    },
    content: {
        flex: 1,
    },
    stepContainer: {
        flex: 1,
        padding: Spacing.lg,
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    scrollContent: {
        padding: Spacing.md,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: Colors.primary + '20',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.md,
        marginTop: Spacing.xl,
    },
    stepTitle: {
        fontSize: Typography.sizes.xxl,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        textAlign: 'center',
        marginBottom: Spacing.sm,
    },
    stepDesc: {
        fontSize: Typography.sizes.md,
        color: Colors.textSecondary,
        textAlign: 'center',
        marginBottom: Spacing.xl,
        lineHeight: 24,
    },
    label: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.xs,
        alignSelf: 'flex-start',
    },
    inputCard: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        paddingHorizontal: Spacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        ...Shadows.sm,
        height: 56,
        width: '100%',
    },
    inputIcon: {
        marginRight: Spacing.sm,
    },
    input: {
        flex: 1,
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
        height: '100%',
    },
    optionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 16,
        width: '100%',
    },
    optionCard: {
        width: '45%',
        aspectRatio: 1,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.xl,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
        ...Shadows.md,
    },
    optionCardActive: {
        borderColor: Colors.primary,
        backgroundColor: '#F0F9FF',
        ...Shadows.lg,
    },
    optionLabel: {
        marginTop: 12,
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.medium,
        color: Colors.textSecondary,
        textAlign: 'center',
    },
    optionLabelActive: {
        color: Colors.primary,
        fontFamily: Typography.fontFamily.bold,
    },
    questionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        padding: 20,
        borderRadius: BorderRadius.lg,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        ...Shadows.sm,
    },
    questionRowActive: {
        borderColor: Colors.primary,
        backgroundColor: '#F0F9FF',
        ...Shadows.md,
    },
    questionText: {
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
        lineHeight: 24,
        fontFamily: Typography.fontFamily.medium,
    },
    questionTextActive: {
        color: Colors.primary,
        fontFamily: Typography.fontFamily.bold,
    },
    checkbox: {
        width: 28,
        height: 28,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: Colors.textSecondary,
        marginLeft: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    inputRow: {
        flexDirection: 'row',
        width: '100%',
        gap: 12,
        marginBottom: 24,
    },
    addButton: {
        width: 56,
        height: 56,
        backgroundColor: Colors.primary,
        borderRadius: BorderRadius.md,
        justifyContent: 'center',
        alignItems: 'center',
        ...Shadows.sm,
    },
    chipsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        justifyContent: 'center',
    },
    chipOption: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: Colors.surface,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
    },
    chipOptionActive: {
        backgroundColor: Colors.primary + '20',
        borderColor: Colors.primary,
    },
    chipOptionText: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
    },
    chipOptionTextActive: {
        color: Colors.primary,
        fontFamily: Typography.fontFamily.bold,
    },
    chipsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 16,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E3F2FD',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        gap: 8,
    },
    chipText: {
        fontSize: Typography.sizes.sm,
        color: Colors.primary,
        fontFamily: Typography.fontFamily.medium,
    },
    genderButton: {
        flex: 1,
        paddingVertical: 12,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        alignItems: 'center',
    },
    genderButtonActive: {
        backgroundColor: '#E3F2FD',
        borderColor: Colors.primary,
    },
    genderButtonText: {
        fontSize: Typography.sizes.md,
        color: Colors.textSecondary,
    },
    genderButtonTextActive: {
        color: Colors.primary,
        fontFamily: Typography.fontFamily.bold,
    },
    deleteButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        padding: 16,
    },
    deleteButtonText: {
        color: Colors.error,
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.medium,
    },
    summaryCard: {
        backgroundColor: Colors.surface,
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        width: '100%',
        marginTop: Spacing.lg,
        ...Shadows.md,
    },
    summaryTitle: {
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
        marginBottom: Spacing.md,
    },
    summaryText: {
        fontSize: Typography.sizes.md,
        color: Colors.textSecondary,
        marginBottom: 8,
    },
    footer: {
        padding: Spacing.lg,
        backgroundColor: Colors.background,
    },
    nextButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderRadius: BorderRadius.md,
        gap: 8,
        ...Shadows.md,
    },
    nextButtonText: {
        color: '#FFF',
        fontSize: Typography.sizes.lg,
        fontFamily: Typography.fontFamily.bold,
    },
    resetButton: {
        marginTop: 16,
        alignItems: 'center',
    },
    resetButtonText: {
        color: Colors.error,
        fontSize: Typography.sizes.sm,
    },
    typeCard: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        gap: 8,
        ...Shadows.sm,
    },
    typeCardActive: {
        backgroundColor: '#E3F2FD',
        borderColor: Colors.primary,
        borderWidth: 2,
    },
    typeText: {
        fontSize: Typography.sizes.md,
        color: Colors.textSecondary,
        fontFamily: Typography.fontFamily.medium,
    },
    typeTextActive: {
        color: Colors.primary,
        fontFamily: Typography.fontFamily.bold,
    },
    // NOVO: Estilos para seletor de moradores/pets
    familyCountCard: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: 20,
        marginTop: 16,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        ...Shadows.sm,
    },
    familyCountLabel: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.semibold,
        color: Colors.textPrimary,
    },
    familyCountHint: {
        fontSize: Typography.sizes.sm,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    counterRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background,
        borderRadius: BorderRadius.md,
        padding: 4,
    },
    counterButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: Colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
    },
    counterValue: {
        fontSize: 20,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.primary,
        marginHorizontal: 16,
        minWidth: 24,
        textAlign: 'center',
    },
    // NOVOS ESTILOS PARA CARDS DE MEMBROS
    memberCard: {
        marginTop: 16,
        padding: 16,
        backgroundColor: Colors.background,
        borderRadius: BorderRadius.lg,
        borderLeftWidth: 4,
        borderLeftColor: Colors.primary,
    },
    memberHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    memberIndex: {
        fontSize: Typography.sizes.md,
        fontFamily: Typography.fontFamily.bold,
        color: Colors.textPrimary,
    },
    memberInput: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: Typography.sizes.md,
        color: Colors.textPrimary,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        marginBottom: 12,
    },
    memberLabel: {
        fontSize: Typography.sizes.sm,
        fontFamily: Typography.fontFamily.medium,
        color: Colors.textSecondary,
        marginBottom: 8,
    },
    parentescoGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 12,
    },
    parentescoBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        gap: 6,
    },
    parentescoBtnActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    parentescoText: {
        fontSize: Typography.sizes.sm,
        color: Colors.textPrimary,
    },
    sexoBtn: {
        flex: 1,
        paddingVertical: 10,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: Colors.surfaceVariant,
        alignItems: 'center',
        justifyContent: 'center',
    },
    sexoBtnActive: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    emptyMemberCard: {
        marginTop: 16,
        padding: 24,
        backgroundColor: Colors.background,
        borderRadius: BorderRadius.lg,
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: Colors.surfaceVariant,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyMemberText: {
        marginTop: 8,
        fontSize: Typography.sizes.sm,
        color: Colors.textTertiary,
    },
});


