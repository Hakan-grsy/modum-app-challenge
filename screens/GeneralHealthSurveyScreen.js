import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScreenWrapper } from '../App';

const QUESTIONS = [
  "Kendimi genellikle enerjik hissediyorum.",
  "Uyku düzenim sağlıklıdır.",
  "Fiziksel bir rahatsızlığım yok."
];

export default function GeneralHealthSurveyScreen({ navigation }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState(new Array(QUESTIONS.length).fill(null));

  const progress = ((currentStep + 1) / QUESTIONS.length) * 100;

  const handleSelect = (value) => {
    const newAnswers = [...answers];
    newAnswers[currentStep] = value;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate mock score (average of answers)
      const sum = answers.reduce((a, b) => a + b, 0);
      const score = (sum / QUESTIONS.length).toFixed(1);
      
      navigation.navigate('Results', {
        surveyName: 'Genel Sağlık',
        score: score,
        code: `K0${Math.floor(Math.random() * 90) + 10}`,
        date: new Date().toLocaleDateString('tr-TR')
      });
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const options = [
    { label: "Kesinlikle Katılmıyorum", value: 1 },
    { label: "Katılmıyorum", value: 2 },
    { label: "Kararsızım", value: 3 },
    { label: "Katılıyorum", value: 4 },
    { label: "Kesinlikle Katılıyorum", value: 5 },
  ];

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="close" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Genel Sağlık Anketi</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBarBackground}>
          <Animated.View style={[styles.progressBarFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>{currentStep + 1} / {QUESTIONS.length}</Text>
      </View>

      <View style={styles.questionCard}>
        <Text style={styles.questionText}>{QUESTIONS[currentStep]}</Text>
        
        <View style={styles.optionsContainer}>
          {options.map((opt) => (
            <TouchableOpacity 
              key={opt.value}
              style={[
                styles.optionButton,
                answers[currentStep] === opt.value && styles.optionButtonSelected
              ]}
              onPress={() => handleSelect(opt.value)}
            >
              <View style={[
                styles.radioButton,
                answers[currentStep] === opt.value && styles.radioButtonSelected
              ]} />
              <Text style={[
                styles.optionLabel,
                answers[currentStep] === opt.value && styles.optionLabelSelected
              ]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.navButton, currentStep === 0 && styles.disabledButton]} 
          onPress={handlePrev}
          disabled={currentStep === 0}
        >
          <Text style={styles.navButtonText}>Geri</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.navButton, styles.nextButton, !answers[currentStep] && styles.disabledButton]} 
          onPress={handleNext}
          disabled={!answers[currentStep]}
        >
          <Text style={styles.navButtonText}>
            {currentStep === QUESTIONS.length - 1 ? "Bitir" : "İleri"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  progressContainer: {
    paddingHorizontal: 20,
    marginTop: 30,
    alignItems: 'center',
  },
  progressBarBackground: {
    height: 8,
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#1BCCDB',
  },
  progressText: {
    color: 'white',
    marginTop: 10,
    fontSize: 14,
    opacity: 0.8,
  },
  questionCard: {
    flex: 1,
    margin: 20,
    padding: 25,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  questionText: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
  },
  optionsContainer: {
    width: '100%',
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  optionButtonSelected: {
    backgroundColor: 'rgba(27, 204, 219, 0.15)',
    borderColor: '#1BCCDB',
  },
  radioButton: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)',
    marginRight: 15,
  },
  radioButtonSelected: {
    borderColor: '#1BCCDB',
    backgroundColor: '#1BCCDB',
  },
  optionLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 16,
  },
  optionLabelSelected: {
    color: 'white',
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 40,
    justifyContent: 'space-between',
  },
  navButton: {
    flex: 1,
    padding: 18,
    borderRadius: 20,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginHorizontal: 5,
  },
  nextButton: {
    backgroundColor: '#1BCCDB',
  },
  navButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  disabledButton: {
    opacity: 0.3,
  },
});
