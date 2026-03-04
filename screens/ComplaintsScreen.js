import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScreenWrapper } from '../App';

export default function ComplaintsScreen({ navigation }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [type, setType] = useState('');
  const [text, setText] = useState('');

  const openForm = (selectedType) => {
    setType(selectedType);
    setModalVisible(true);
  };

  const handleSubmit = () => {
    alert(`${type} için geri bildiriminiz alınmıştır. Teşekkür ederiz!`);
    setModalVisible(false);
    setText('');
    // Gönderdikten sonra otomatik olarak geldiği sayfaya dönsün!
    navigation.goBack();
  };

  return (
    <ScreenWrapper>
      <View style={styles.content}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => openForm('Kampüs İçi')}
        >
          <MaterialCommunityIcons name="office-building" size={50} color="#1BCCDB" />
          <Text style={styles.cardText}>Kampüs İçi</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => openForm('Kampüs Dışı')}
        >
          <MaterialCommunityIcons name="map-marker-radius" size={50} color="#1BCCDB" />
          <Text style={styles.cardText}>Kampüs Dışı</Text>
        </TouchableOpacity>
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{type} Bildirimi</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="white" />
              </TouchableOpacity>
            </View>

            <TextInput
              style={styles.input}
              placeholder="Şikayet veya önerinizi buraya yazın..."
              placeholderTextColor="#aaa"
              multiline={true}
              numberOfLines={6}
              value={text}
              onChangeText={setText}
            />

            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
              <Text style={styles.submitText}>Gönder</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  cardText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '600',
    marginTop: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#2D1B4E',
    borderRadius: 25,
    padding: 20,
    borderWidth: 1,
    borderColor: '#1BCCDB',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 15,
    color: 'white',
    padding: 15,
    height: 150,
    textAlignVertical: 'top',
    fontSize: 16,
    marginBottom: 20,
  },
  submitButton: {
    backgroundColor: '#1BCCDB',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
  },
  submitText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  }
});