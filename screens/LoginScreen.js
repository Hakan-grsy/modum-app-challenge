import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert
} from 'react-native';
import Slider from '@react-native-community/slider';
import { LinearGradient } from 'expo-linear-gradient';
import { AppContext } from '../App';

const LoginScreen = () => {
  const { setStudentId, setAge: setGlobalAge } = useContext(AppContext);

  // Uygulamanın geçici veri tabanı (Hafızası)
  const [registeredUsers, setRegisteredUsers] = useState([]);

  // Sayfa Modu: true ise "Giriş Yap", false ise "Kayıt Ol"
  const [isLoginMode, setIsLoginMode] = useState(true);

  // Form Verileri
  const [inputId, setInputId] = useState('');
  const [inputPassword, setInputPassword] = useState('');
  const [inputAge, setInputAge] = useState(18);

  const handleSubmit = () => {
    // Boş alan kontrolü
    if (!inputId.trim() || !inputPassword.trim()) {
      Alert.alert("Uyarı", "Lütfen tüm alanları doldurun.");
      return;
    }

    if (isLoginMode) {
      // --- GİRİŞ YAP MANTIĞI ---
      // Hafızada bu numara ve şifreyle eşleşen biri var mı diye bakıyoruz
      const foundUser = registeredUsers.find(
        (user) => user.id === inputId && user.password === inputPassword
      );

      if (foundUser) {
        // Eşleşme bulundu, içeri al!
        setGlobalAge(foundUser.age);
        setStudentId(foundUser.id);
      } else {
        // Eşleşme yok, hata ver!
        Alert.alert("Hata", "Öğrenci numarası veya şifre hatalı! Eğer hesabınız yoksa önce kayıt olun.");
      }
    } else {
      // --- KAYIT OL MANTIĞI ---
      // Bu numara daha önce kayıt olmuş mu kontrolü
      const userExists = registeredUsers.some((user) => user.id === inputId);

      if (userExists) {
        Alert.alert("Hata", "Bu öğrenci numarası zaten sisteme kayıtlı!");
        return;
      }

      // Yeni kullanıcıyı hafızaya ekle
      const newUser = { id: inputId, password: inputPassword, age: inputAge };
      setRegisteredUsers([...registeredUsers, newUser]);

      Alert.alert("Harika!", "Kaydınız başarıyla oluşturuldu. Şimdi giriş yapabilirsiniz.");

      // Kayıt başarılı olunca ekranı "Giriş Yap" moduna çevir ve şifreyi temizle
      setIsLoginMode(true);
      setInputPassword('');
    }
  };

  return (
    <LinearGradient colors={['#5B247A', '#1BCCDB']} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inner}
      >
        <Text style={styles.logo}>MODUM</Text>
        <Text style={styles.subtitle}>Öğrenci İyi Oluş Platformu</Text>

        <View style={styles.glassCard}>
          <Text style={styles.formTitle}>
            {isLoginMode ? 'Sisteme Giriş Yap' : 'Yeni Hesap Oluştur'}
          </Text>

          <Text style={styles.label}>Öğrenci Numarası</Text>
          <TextInput
            style={styles.input}
            placeholder="Örn: 202410293"
            placeholderTextColor="rgba(255,255,255,0.6)"
            value={inputId}
            onChangeText={setInputId}
            keyboardType="numeric"
          />

          {!isLoginMode && (
            <View style={styles.ageContainer}>
              <Text style={styles.label}>Yaş: {Math.round(inputAge)}</Text>
              <Slider
                style={styles.slider}
                minimumValue={16}
                maximumValue={35}
                step={1}
                value={inputAge}
                onValueChange={setInputAge}
                minimumTrackTintColor="#1BCCDB"
                maximumTrackTintColor="rgba(255,255,255,0.3)"
                thumbTintColor="#FFF"
              />
            </View>
          )}

          <Text style={styles.label}>Şifre</Text>
          <TextInput
            style={styles.input}
            placeholder="Şifrenizi girin"
            placeholderTextColor="rgba(255,255,255,0.6)"
            value={inputPassword}
            onChangeText={setInputPassword}
            secureTextEntry={true}
          />

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <LinearGradient
              colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>
                {isLoginMode ? 'Giriş Yap' : 'Kayıt Ol'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.switchButton}
            onPress={() => {
              setIsLoginMode(!isLoginMode);
              setInputPassword('');
            }}
          >
            <Text style={styles.switchText}>
              {isLoginMode
                ? "Hesabın yok mu? Hemen Kayıt Ol"
                : "Zaten bir hesabın var mı? Giriş Yap"}
            </Text>
          </TouchableOpacity>

        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: { flex: 1, justifyContent: 'center', padding: 24 },
  logo: { fontSize: 48, fontWeight: 'bold', color: '#FFF', textAlign: 'center', marginBottom: 8, letterSpacing: 4 },
  subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.8)', textAlign: 'center', marginBottom: 30 },
  glassCard: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20, padding: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' },
  formTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  label: { color: '#FFF', fontSize: 16, marginBottom: 8, fontWeight: '600' },
  input: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: 16, color: '#FFF', marginBottom: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  ageContainer: { marginBottom: 10 },
  slider: { width: '100%', height: 40, marginBottom: 10 },
  button: { borderRadius: 12, overflow: 'hidden', marginTop: 10 },
  buttonGradient: { padding: 16, alignItems: 'center' },
  buttonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  switchButton: { marginTop: 20, alignItems: 'center' },
  switchText: { color: '#1BCCDB', fontSize: 14, fontWeight: 'bold', textDecorationLine: 'underline' }
});

export default LoginScreen;