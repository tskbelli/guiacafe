import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import styles from '../styles';

const cafeterias = [
    {
        nome: "Caffè Florian",
        descricao: "Uma das cafeterias mais antigas do mundo, localizada na Praça de São Marcos.",
        imagem: require('../assets/florian.jpg')
    },
    {
        nome: "Caffè Quadri",
        descricao: "Cafeteria histórica e elegante, também na Praça de São Marcos.",
        imagem: require('../assets/quadri.jpg')
    },
    {
        nome: "Torrefazione Cannaregio",
        descricao: "Famosa pela torrefação de café local e um ambiente mais moderno.",
        imagem: require('../assets/cannaregio.jpg')
    },
    {
        nome: "Pasticceria Tonolo",
        descricao: "Uma das pastelarias mais amadas de Veneza, com doces e cafés incríveis.",
        imagem: require('../assets/tonolo.jpg')
    },
    {
        nome: "Caffè del Doge",
        descricao: "Escondido em uma pequena rua, é conhecido por seus blends de café de alta qualidade.",
        imagem: require('../assets/doge.jpg')
    },
    {
        nome: "Rosa Salva",
        descricao: "Uma pastelaria histórica com várias localizações, servindo doces tradicionais e café.",
        imagem: require('../assets/salva.jpg')
    }
];

export default function Sobre(){
    const [expandedIndex, setExpandedIndex] = useState(null);

    const handleToggle = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    return (
        <ScrollView contentContainerStyle={localStyles.container}>
            <View style={localStyles.logoContainer}>
                <Image source={require('../assets/logo.png')} style={localStyles.logo} />
            </View>
            <Text style={styles.titulo}>Cafeterias em Destaque</Text>
            {cafeterias.map((cafe, index) => (
                <View key={index} style={localStyles.card}>
                    <Image source={cafe.imagem} style={localStyles.cardImagem} />
                    <View style={localStyles.cardConteudo}>
                        <Text style={localStyles.cardTitulo}>{cafe.nome}</Text>
                        {expandedIndex === index && (
                            <Text style={localStyles.cardDescricao}>{cafe.descricao}</Text>
                        )}
                        <TouchableOpacity style={localStyles.botao} onPress={() => handleToggle(index)}>
                            <Text style={localStyles.botaoTexto}>{expandedIndex === index ? 'Ver menos' : 'Saber mais'}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            ))}
        </ScrollView>
    );
}

const localStyles = StyleSheet.create({
    container: { 
        backgroundColor: styles.container.backgroundColor,
        alignItems: 'center',
        paddingTop: 20, 
        paddingHorizontal: 20,
        paddingBottom: 20, // Adiciona um respiro no final da lista
    },
    logoContainer: {
        height: 150,
        width: '100%',
        marginBottom: 20,
        // backgroundColor: '#ccc', // Apenas para visualização
    },
    logo: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    texto: { fontSize: 16, textAlign: 'center', marginBottom: 20 },
    card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FAF9F6', borderRadius: 8, padding: 15, marginBottom: 15, width: '100%', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.22, shadowRadius: 2.22, elevation: 3 },
    cardImagem: {
        width: 80,
        height: 80,
        borderRadius: 40,
        marginRight: 15,
    },
    cardConteudo: { flex: 1 },
    cardTitulo: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
    cardDescricao: { fontSize: 14, color: '#333', marginBottom: 15 },
    botao: {
        backgroundColor: '#A0522D',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 5,
        alignSelf: 'flex-start',
    },
    botaoTexto: { color: '#FFFFFF', fontWeight: 'bold' }
});