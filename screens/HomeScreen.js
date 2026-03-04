import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { AppContext } from '../App';
import { LinearGradient } from 'expo-linear-gradient';

const moods = [
  { id: 'great', emoji: '🤩', label: 'Harika' },
  { id: 'good', emoji: '😊', label: 'İyi' },
  { id: 'okay', emoji: '😐', label: 'Normal' },
  { id: 'tired', emoji: '😴', label: 'Yorgun' },
  { id: 'anxious', emoji: '😰', label: 'Endişeli' },
  { id: 'sad', emoji: '😢', label: 'Üzgün' },
];

const HomeScreen = ({ navigation }) => {
  // App.js'ten senin öğrenci numaranı çekiyoruz
  const { studentId } = useContext(AppContext);
  // Duygu durumunu bu sayfada tutmak için ufak bir state ekledik
  const [mood, setMood] = useState(null);

  return (
    <LinearGradient colors={['#5B247A', '#1BCCDB']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.header}>
            <Text style={styles.welcome}>Merhaba, {studentId || 'Öğrenci'}</Text>
            <Text style={styles.question}>Bugün nasıl hissediyorsun?</Text>
          </View>

          <View style={styles.moodGrid}>
            {moods.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.moodCard,
                  mood === item.id && styles.selectedMood
                ]}
                onPress={() => setMood(item.id)}
              >
                <Text style={styles.emoji}>{item.emoji}</Text>
                <Text style={styles.moodLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.footer}>
            <Text style={styles.infoText}>
              Düzenli kontroller akademik yolculuğun için daha iyi destek sağlamamıza yardımcı olur.
            </Text>
            <TouchableOpacity
              style={styles.evaluateButton}
              onPress={() => navigation.navigate('WellbeingHub')}
            >
              <Text style={styles.evaluateButtonText}>Günlük Değerlendirme</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContainer: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 100, // Alt menü için boşluk bıraktık
  },
  header: {
    marginBottom: 32,
  },
  welcome: {
    fontSize: 24,
    color: '#FFF',
    fontWeight: 'bold',
  },
  question: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 8,
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  moodCard: {
    width: '46%',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  selectedMood: {
    backgroundColor: 'rgba(27, 204, 219, 0.4)',
    borderColor: '#1BCCDB',
    borderWidth: 2,
  },
  emoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  moodLabel: {
    color: '#FFF',
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
  },
  infoText: {
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
    marginBottom: 24,
    fontSize: 14,
  },
  evaluateButton: {
    backgroundColor: '#FFF',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  evaluateButtonText: {
    color: '#5B247A',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default HomeScreen;