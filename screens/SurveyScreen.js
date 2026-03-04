import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScreenWrapper } from '../App';

const questions = [
  "I feel capable of managing my academic workload.",
  "I have a good balance between study and personal life.",
  "I feel supported by my peers and professors.",
  "I am optimistic about my future career prospects.",
  "I have been sleeping well and feeling rested."
];

const LikertOption = ({ value, label, selected, onPress }) => (
  <TouchableOpacity 
    style={[styles.optionContainer, selected && styles.selectedOption]} 
    onPress={onPress}
  >
    <View style={[styles.radioButton, selected && styles.selectedRadioButton]}>
      {selected && <View style={styles.radioButtonInner} />}
    </View>
    <Text style={[styles.optionText, selected && styles.selectedOptionText]}>{label}</Text>
  </TouchableOpacity>
);

const SurveyScreen = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(new Array(questions.length).fill(null));

  const handleSelect = (value) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = value;
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // End of survey - Navigate to Results
      navigation.navigate('Results', {
        result: {
          category: "Genel Sağlık",
          score: (answers.reduce((a, b) => a + b, 0) / questions.length).toFixed(1),
          code: "K" + Math.floor(Math.random() * 1000).toString().padStart(3, '0'),
          date: new Date().toLocaleDateString('tr-TR')
        }
      });
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const options = [
    { value: 1, label: "Strongly Disagree" },
    { value: 2, label: "Disagree" },
    { value: 3, label: "Neutral" },
    { value: 4, label: "Agree" },
    { value: 5, label: "Strongly Agree" },
  ];

  return (
    <ScreenWrapper>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <MaterialCommunityIcons name="close" size={28} color="#FFF" />
            </TouchableOpacity>
            <Text style={styles.progressText}>{currentIndex + 1} / {questions.length}</Text>
            <View style={{ width: 28 }} />
          </View>

          <View style={styles.progressBarContainer}>
            <View 
              style={[
                styles.progressBarFill, 
                { width: `${((currentIndex + 1) / questions.length) * 100}%` }
              ]} 
            />
          </View>

          <View style={styles.content}>
            <Text style={styles.questionText}>{questions[currentIndex]}</Text>

            <View style={styles.optionsList}>
              {options.map((opt) => (
                <LikertOption
                  key={opt.value}
                  label={opt.label}
                  value={opt.value}
                  selected={answers[currentIndex] === opt.value}
                  onPress={() => handleSelect(opt.value)}
                />
              ))}
            </View>
          </View>

          <View style={styles.navigation}>
            <TouchableOpacity 
              style={[styles.navButton, currentIndex === 0 && styles.disabledButton]} 
              onPress={prevQuestion}
              disabled={currentIndex === 0}
            >
              <Text style={styles.navButtonText}>Previous</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[
                styles.navButton, 
                styles.nextButton,
                answers[currentIndex] === null && styles.disabledButton
              ]} 
              onPress={nextQuestion}
              disabled={answers[currentIndex] === null}
            >
              <Text style={styles.nextButtonText}>
                {currentIndex === questions.length - 1 ? "Finish" : "Next"}
              </Text>
            </TouchableOpacity>
          </View>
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
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 20,
  },
  progressText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 3,
    marginBottom: 40,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#1BCCDB',
    borderRadius: 3,
  },
  content: {
    flex: 1,
  },
  questionText: {
    fontSize: 24,
    color: '#FFF',
    fontWeight: 'bold',
    marginBottom: 32,
    lineHeight: 32,
  },
  optionsList: {
    gap: 12,
  },
  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  selectedOption: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderColor: '#1BCCDB',
  },
  radioButton: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  selectedRadioButton: {
    borderColor: '#1BCCDB',
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#1BCCDB',
  },
  optionText: {
    color: '#FFF',
    fontSize: 16,
  },
  selectedOptionText: {
    fontWeight: 'bold',
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 20,
  },
  navButton: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    minWidth: 120,
    alignItems: 'center',
  },
  nextButton: {
    backgroundColor: '#1BCCDB',
  },
  disabledButton: {
    opacity: 0.4,
  },
  navButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  nextButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SurveyScreen;
