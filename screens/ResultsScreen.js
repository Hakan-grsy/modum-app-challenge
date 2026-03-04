import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScreenWrapper } from '../App';

const ResultsScreen = ({ navigation, route }) => {
  // Mock data or data from route params
  const resultData = route.params?.result || {
    category: "Genel Sağlık",
    score: "4.0",
    code: "K010",
    date: "11/05/2023"
  };

  return (
    <ScreenWrapper>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <View style={styles.resultCard}>
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons name="check-circle" size={80} color="#1BCCDB" />
            </View>

            <Text style={styles.congratsText}>Değerlendirme Tamamlandı!</Text>

            <View style={styles.divider} />

            <View style={styles.infoContainer}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Anket:</Text>
                <Text style={styles.infoValue}>{resultData.category}</Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Puan:</Text>
                <Text style={styles.infoValue}>{resultData.score}/5.0</Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Sonuç Kodu:</Text>
                <Text style={styles.infoValue}>{resultData.code}</Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Tarih:</Text>
                <Text style={styles.infoValue}>{resultData.date}</Text>
              </View>
            </View>

            <View style={styles.recommendationBox}>
              <Text style={styles.recommendationTitle}>Öneri</Text>
              <Text style={styles.recommendationText}>
                Harika gidiyorsun! Well-being hedeflerine ulaşmak için günlük aktivitelerini takip etmeye devam et.
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.doneButton, styles.ratingButton]}
            onPress={() => navigation.navigate('Rating')}
          >
            <MaterialCommunityIcons name="star" size={24} color="white" style={{ marginRight: 10 }} />
            <Text style={styles.doneButtonText}>Deneyimi Değerlendir</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => navigation.navigate('WellbeingHub')} // <-- Hedefi HOME yerine BURASI yaptık!
          >
            <Text style={styles.homeButtonText}>Merkeze Dön</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  resultCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 35,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  congratsText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginVertical: 20,
  },
  infoContainer: {
    width: '100%',
    gap: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoLabel: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 16,
  },
  infoValue: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  recommendationBox: {
    marginTop: 30,
    padding: 20,
    backgroundColor: 'rgba(27, 204, 219, 0.1)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(27, 204, 219, 0.3)',
  },
  recommendationTitle: {
    color: '#1BCCDB',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
  },
  recommendationText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
    lineHeight: 20,
  },
  doneButton: {
    marginTop: 30,
    backgroundColor: '#1BCCDB',
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    shadowColor: '#1BCCDB',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  ratingButton: {
    backgroundColor: 'rgba(255, 215, 0, 0.3)',
    borderColor: 'rgba(255, 215, 0, 0.5)',
    borderWidth: 1,
  },
  homeButton: {
    marginTop: 15,
    paddingVertical: 18,
    alignItems: 'center',
  },
  homeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  doneButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ResultsScreen;
