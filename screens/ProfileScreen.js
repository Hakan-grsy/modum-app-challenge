import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Alert, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppContext, ScreenWrapper } from '../App';

const ProfileScreen = ({ navigation }) => {
  // App.js'ten giriş yapan kullanıcının verilerini ve silme fonksiyonlarını çekiyoruz
  const { studentId, age, setStudentId, setAge } = useContext(AppContext);

  // Çıkış yapma fonksiyonu
  const handleLogout = () => {
    Alert.alert(
      "Çıkış Yap",
      "Hesabınızdan çıkış yapmak istediğinize emin misiniz?",
      [
        { text: "İptal", style: "cancel" },
        {
          text: "Çıkış Yap",
          style: "destructive",
          onPress: () => {
            setStudentId(null); // ID silindiği an App.js bizi otomatik Login ekranına atar!
            setAge(null);
          }
        }
      ]
    );
  };

  // Butonların listesi ve görevleri
  const settingsOptions = [
    { id: 'notifications', title: 'Bildirimler', icon: 'bell-outline', action: () => Alert.alert("Bilgi", "Bildirim ayarları çok yakında eklenecektir.") },
    { id: 'privacy', title: 'Gizlilik', icon: 'shield-check-outline', action: () => Alert.alert("Bilgi", "Gizlilik politikası çok yakında eklenecektir.") },
    // Şikayet butonu az önce öğrendiğimiz o sihirli "iç içe" rota ile diğer sekmeye gidiyor!
    { id: 'complaints', title: 'Şikayet / Öneri', icon: 'message-alert-outline', action: () => navigation.navigate('HomeTab', { screen: 'Complaints' }) },
    { id: 'support', title: 'Yardım ve Destek', icon: 'help-circle-outline', action: () => Alert.alert("Bilgi", "Destek ekibiyle iletişime geçiliyor...") },
  ];

  return (
    <ScreenWrapper>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.container}>

          {/* Profil Kartı */}
          <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              <MaterialCommunityIcons name="account" size={60} color="#1BCCDB" />
            </View>
            <Text style={styles.nameText}>Öğrenci No: {studentId || 'Misafir'}</Text>
            <Text style={styles.ageText}>Yaş: {age || '-'}</Text>
          </View>

          <Text style={styles.sectionTitle}>Ayarlar</Text>

          {/* Ayarlar Listesi */}
          <View style={styles.settingsContainer}>
            {settingsOptions.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.settingItem}
                activeOpacity={0.7}
                onPress={item.action}
              >
                <View style={styles.settingIconContainer}>
                  <MaterialCommunityIcons name={item.icon} size={24} color="#FFF" />
                </View>
                <Text style={styles.settingText}>{item.title}</Text>
                <MaterialCommunityIcons name="chevron-right" size={24} color="rgba(255,255,255,0.5)" />
              </TouchableOpacity>
            ))}
          </View>

          {/* Çıkış Yap Butonu */}
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.8}>
            <MaterialCommunityIcons name="logout" size={24} color="#FF6B6B" />
            <Text style={styles.logoutText}>Çıkış Yap</Text>
          </TouchableOpacity>

        </ScrollView>
      </SafeAreaView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { padding: 20, paddingBottom: 40 },
  profileCard: { alignItems: 'center', marginBottom: 40, marginTop: 20 },
  avatarContainer: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center', marginBottom: 15, borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)' },
  nameText: { fontSize: 22, fontWeight: 'bold', color: '#FFF', marginBottom: 5 },
  ageText: { fontSize: 16, color: 'rgba(255,255,255,0.7)' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFF', marginBottom: 15, marginLeft: 10 },
  settingsContainer: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20, overflow: 'hidden', marginBottom: 30, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  settingItem: { flexDirection: 'row', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  settingIconContainer: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  settingText: { flex: 1, fontSize: 16, color: '#FFF', fontWeight: '500' },
  logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255, 107, 107, 0.15)', padding: 18, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255, 107, 107, 0.3)' },
  logoutText: { fontSize: 18, fontWeight: 'bold', color: '#FF6B6B', marginLeft: 10 }
});

export default ProfileScreen;