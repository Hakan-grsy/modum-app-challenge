import React, { createContext, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native';

// Bütün Sayfaların İçe Aktarımı
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import WellbeingHubScreen from './screens/WellbeingHubScreen';
import MentalWellbeingScreen from './screens/MentalWellbeingScreen';
import PhysicalWellbeingScreen from './screens/PhysicalWellbeingScreen';
import StressReductionScreen from './screens/StressReductionScreen';
import SecurityScreen from './screens/SecurityScreen';
import ChatScreen from './screens/ChatScreen';
import ProfileScreen from './screens/ProfileScreen';
import ComplaintsScreen from './screens/ComplaintsScreen';
import SurveyScreen from './screens/SurveyScreen';
import GeneralHealthSurveyScreen from './screens/GeneralHealthSurveyScreen';
import ResultsScreen from './screens/ResultsScreen';
import RatingScreen from './screens/RatingScreen';
import MoodStatisticsScreen from './screens/MoodStatisticsScreen';

// Global State (Context API)
export const AppContext = createContext();
// Bütün sayfaları kurtaran sihirli kılıfımız!
export const ScreenWrapper = ({ children }) => {
  return (
    <LinearGradient colors={['#5B247A', '#1BCCDB']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        {children}
      </SafeAreaView>
    </LinearGradient>
  );
};

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Alt Menü (Bottom Tabs)
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { backgroundColor: '#120b29', borderTopWidth: 0 },
        tabBarActiveTintColor: '#00d2ff',
        tabBarInactiveTintColor: '#888',
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'HomeTab') iconName = 'home';
          else if (route.name === 'SecurityTab') iconName = 'shield-check';
          else if (route.name === 'ChatTab') iconName = 'chat-processing';
          else if (route.name === 'ProfileTab') iconName = 'account';
          return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'Ana Sayfa' }} />
      <Tab.Screen name="SecurityTab" component={SecurityScreen} options={{ title: 'Güvenlik', headerTitle: 'Güvenlik', headerShown: true, headerStyle: { backgroundColor: '#3a1c71' }, headerTintColor: '#fff' }} />
      <Tab.Screen name="ChatTab" component={ChatScreen} options={{ title: 'Bize Yazın', headerTitle: 'Bize Yazın', headerShown: true, headerStyle: { backgroundColor: '#3a1c71' }, headerTintColor: '#fff' }} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ title: 'Profil', headerTitle: 'Profil', headerShown: true, headerStyle: { backgroundColor: '#3a1c71' }, headerTintColor: '#fff' }} />
    </Tab.Navigator>
  );
}

// İç İçe Sayfalar (Home Stack)
function HomeStack() {
  return (
    <Stack.Navigator
      initialRouteName="Home" // <-- Tekrar Emoji sayfasını başlangıç yaptık
      screenOptions={{
        headerStyle: { backgroundColor: '#3a1c71' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Duygu Durumu', headerLeft: () => null }} />
      {/* Diğer sayfalar aynı kalacak */}
      <Stack.Screen name="WellbeingHub" component={WellbeingHubScreen} options={{ title: 'İyi Oluş Merkezi' }} />
      <Stack.Screen name="MentalWellbeing" component={MentalWellbeingScreen} options={{ title: 'Ruhsal İyi Oluş' }} />
      <Stack.Screen name="PhysicalWellbeing" component={PhysicalWellbeingScreen} options={{ title: 'Fiziksel İyi Oluş' }} />
      <Stack.Screen name="StressReduction" component={StressReductionScreen} options={{ title: 'Stres Azaltma' }} />
      <Stack.Screen name="Survey" component={SurveyScreen} options={{ title: 'Anket' }} />
      <Stack.Screen name="GeneralHealthSurvey" component={GeneralHealthSurveyScreen} options={{ title: 'Genel Sağlık' }} />
      <Stack.Screen name="Results" component={ResultsScreen} options={{ title: 'Sonuçlar', headerLeft: () => null }} />
      <Stack.Screen name="Rating" component={RatingScreen} options={{ title: 'Değerlendir', headerLeft: () => null }} />
      <Stack.Screen name="MoodStatistics" component={MoodStatisticsScreen} options={{ title: 'Duygu İstatistikleri' }} />
      <Stack.Screen name="Complaints" component={ComplaintsScreen} options={{ title: 'Şikayet / Öneri' }} />
    </Stack.Navigator>
  );
}

// Ana Uygulama Çatısı
export default function App() {
  // Öğrenci bilgilerini tuttuğumuz yer
  const [studentId, setStudentId] = useState(null);
  const [age, setAge] = useState(null);

  return (
    <AppContext.Provider value={{ studentId, setStudentId, age, setAge }}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {/* Öğrenci no girilmediyse Login ekranı, girildiyse Ana Uygulama */}
          {!studentId ? (
            <Stack.Screen name="Login" component={LoginScreen} />
          ) : (
            <Stack.Screen name="Main" component={MainTabs} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </AppContext.Provider>
  );
}