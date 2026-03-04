import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Modal, Pressable, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScreenWrapper } from '../App';

const SecurityScreen = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);

  const securityOptions = [
    { id: 'me', title: 'Kendimle İlgili', icon: 'account', color: '#1BCCDB' },
    { id: 'someone', title: 'Başkası İle İlgili', icon: 'account-group', color: '#5B247A' },
  ];

  return (
    <ScreenWrapper>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Güvenlik</Text>
        </View>

        <View style={styles.container}>
          {securityOptions.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('HomeTab', { screen: 'Complaints' })} // <-- Hedefi Şikayet sayfasına bağladık!
            >
              <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                <MaterialCommunityIcons name={item.icon} size={32} color="white" />
              </View>
              <Text style={styles.cardText}>{item.title}</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} color="rgba(255,255,255,0.5)" />
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={[styles.card, styles.kadesCard]}
            activeOpacity={0.8}
            onPress={() => setModalVisible(true)}
          >
            <View style={styles.kadesIconContainer}>
              <MaterialCommunityIcons name="alert" size={32} color="white" />
            </View>
            <Text style={[styles.cardText, styles.kadesText]}>KADES</Text>
            <MaterialCommunityIcons name="alert-circle" size={24} color="#FF6B6B" />
          </TouchableOpacity>
        </View>

        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <MaterialCommunityIcons name="alert-circle" size={80} color="#FF6B6B" style={styles.modalIcon} />
              <Text style={styles.modalTitle}>KADES Yönlendirmesi</Text>
              <Text style={styles.modalDescription}>
                Resmi KADES (Kadın Destek) uygulamasına yönlendiriliyorsunuz. Acil durumlarda lütfen devam edin.
              </Text>

              <View style={styles.modalButtons}>
                <Pressable
                  style={[styles.modalButton, styles.buttonCancel]}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.buttonText}>İptal</Text>
                </Pressable>
                <Pressable
                  style={[styles.modalButton, styles.buttonConfirm]}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={[styles.buttonText, { fontWeight: 'bold' }]}>Şimdi Yönlendir</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 40,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    gap: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 25,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 5,
  },
  kadesCard: {
    backgroundColor: 'rgba(255, 107, 107, 0.15)',
    borderColor: 'rgba(255, 107, 107, 0.3)',
    marginTop: 20,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  kadesIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  cardText: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
  },
  kadesText: {
    color: '#FF6B6B',
    fontWeight: '800',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 30,
    padding: 30,
    alignItems: 'center',
    width: '100%',
  },
  modalIcon: {
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  modalDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 15,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
  },
  buttonCancel: {
    backgroundColor: '#F5F5F5',
  },
  buttonConfirm: {
    backgroundColor: '#FF6B6B',
  },
  buttonText: {
    fontSize: 16,
    color: '#333',
  },
});

export default SecurityScreen;
