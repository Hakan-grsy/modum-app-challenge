import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function MoodStatisticsScreen() {
    // Fotoğraftaki gibi emoji istatistiklerini tutan liste
    const moodStats = [
        { emoji: '😁', percent: '%100', label: 'Neşeli' },
        { emoji: '😢', percent: '%0', label: 'Üzgün' },
        { emoji: '😰', percent: '%0', label: 'Kaygılı' },
        { emoji: '😡', percent: '%0', label: 'Kızgın' },
        { emoji: '😌', percent: '%0', label: 'Sakin' },
        { emoji: '😴', percent: '%0', label: 'Yorgun' },
        { emoji: '😐', percent: '%0', label: 'Nötr' },
        { emoji: '🥳', percent: '%0', label: 'Coşkulu' },
        { emoji: '🤢', percent: '%0', label: 'Hasta' },
    ];

    return (
        <LinearGradient colors={['#3a1c71', '#120b29']} style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>

                {/* Üst Kısım: Büyük İstatistik Grafiği Alanı */}
                <View style={styles.chartContainer}>
                    <View style={styles.circle}>
                        <Text style={styles.circleTitle}>Aylık Özet</Text>
                        <Text style={styles.circlePercent}>%100</Text>
                        <Text style={styles.circleSubtitle}>Pozitif</Text>
                    </View>
                </View>

                {/* Alt Kısım: Emojiler ve Yüzdelik Dilimler */}
                <View style={styles.gridContainer}>
                    {moodStats.map((item, index) => (
                        <View key={index} style={styles.glassCard}>
                            <Text style={styles.emoji}>{item.emoji}</Text>
                            <Text style={styles.percentText}>{item.percent}</Text>
                            <Text style={styles.labelText}>{item.label}</Text>
                        </View>
                    ))}
                </View>

            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContainer: {
        padding: 20,
        alignItems: 'center',
        paddingBottom: 40,
    },
    chartContainer: {
        marginTop: 20,
        marginBottom: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    circle: {
        width: 200,
        height: 200,
        borderRadius: 100,
        borderWidth: 8,
        borderColor: '#00d2ff',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    circleTitle: {
        color: '#ccc',
        fontSize: 14,
        marginBottom: 5,
    },
    circlePercent: {
        color: '#fff',
        fontSize: 40,
        fontWeight: 'bold',
    },
    circleSubtitle: {
        color: '#00d2ff',
        fontSize: 16,
        marginTop: 5,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        width: '100%',
    },
    glassCard: {
        width: '30%',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 15,
        padding: 15,
        alignItems: 'center',
        marginBottom: 15,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    emoji: {
        fontSize: 32,
        marginBottom: 10,
    },
    percentText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    labelText: {
        color: '#ccc',
        fontSize: 12,
    },
});