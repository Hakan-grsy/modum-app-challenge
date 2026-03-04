import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Modal, Linking, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScreenWrapper } from '../App';

const StressReductionScreen = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [currentAction, setCurrentAction] = useState(null);

    const actions = [
      {
        id: 'manage_stress',
        title: 'Stresini Yönet',
        subtitle: 'Rahatlama teknikleri ve meditasyon',
        icon: 'emoticon-happy-outline',
        color: '#4ECDC4',
        url: 'https://www.youtube.com/results?search_query=stress+management+techniques'
      },
      {
        id: 'sleep_well',
        title: 'İyi Uyu',
        subtitle: 'Uyku kalitesini artırın',
        icon: 'sleep',
        color: '#45B7D1',
        url: 'https://www.youtube.com/results?search_query=sleep+meditation'
      }
    ];

  const handlePress = (action) => {
    setCurrentAction(action);
    setModalVisible(true);
  };

  const openYouTube = () => {
    if (currentAction && currentAction.url) {
      Linking.openURL(currentAction.url);
      setModalVisible(false);
    }
  };

  return (
    <ScreenWrapper>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="chevron-left" size={28} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Stres Azaltma</Text>
        </View>

        <View style={styles.container}>
          <Text style={styles.introText}>Zihnini rahatlat ve huzur bul.</Text>
          
          {actions.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.actionCard}
              onPress={() => handlePress(item)}
            >
              <View style={[styles.iconBox, { backgroundColor: item.color }]}>
                <MaterialCommunityIcons name={item.icon} size={40} color="white" />
              </View>
              <View style={styles.textBox}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
              </View>
                <MaterialCommunityIcons name="play-circle" size={32} color="white" />
            </TouchableOpacity>
          ))}
        </View>

        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.glassCard}>
              <View style={styles.modalHeader}>
                <MaterialCommunityIcons name="youtube" size={40} color="#FF0000" />
                <Text style={styles.modalTitle}>Video İzle</Text>
              </View>
              
              <Text style={styles.modalText}>
                Youtube uygulamasına yönlendiriliyorsun. En iyi sonuçlar için kulaklık kullanmanı öneririz.
              </Text>

              <View style={styles.modalButtons}>
                <TouchableOpacity 
                  style={[styles.modalButton, styles.cancelBtn]} 
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.btnText}>Geri</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.modalButton, styles.watchBtn]} 
                  onPress={openYouTube}
                >
                  <MaterialCommunityIcons name="play" size={20} color="white" style={{ marginRight: 5 }} />
                  <Text style={styles.btnText}>İzle</Text>
                </TouchableOpacity>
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 30,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 15,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  introText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 30,
    textAlign: 'center',
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 30,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  iconBox: {
    width: 70,
    height: 70,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  textBox: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  cardSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  glassCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 30,
    padding: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 10,
  },
  modalText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 15,
  },
  modalButton: {
    flex: 1,
    height: 55,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  cancelBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  watchBtn: {
    backgroundColor: '#FF0000',
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default StressReductionScreen;
