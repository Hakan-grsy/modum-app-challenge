import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Alert, FlatList } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScreenWrapper } from '../App';

const MentalWellbeingScreen = ({ navigation }) => {
    const mentalHealthCategories = [
      { id: 'anxiety', title: 'Anksiyete/Depresyon', icon: 'emoticon-sad' },
      { id: 'violence', title: 'Partner Şiddeti', icon: 'alert' },
      { id: 'addiction', title: 'Bağımlılık', icon: 'medical-bag' },
      { id: 'eating', title: 'Yeme Bozukluğu', icon: 'food-apple' },
      { id: 'sleep', title: 'Uyku Bozukluğu', icon: 'sleep' },
      { id: 'general', title: 'Genel Sağlık', icon: 'heart-pulse' },
      { id: 'other', title: 'Diğer', icon: 'dots-horizontal' },
    ];

  const handlePress = (item) => {
    Alert.alert(
      item.title,
      "Bu anketin sonunda 5 farklı sonuç alacaksın.",
      [
        { text: "Vazgeç", style: "cancel" },
        { 
          text: "Devam Et", 
          onPress: () => {
            if (item.id === 'general') {
              navigation.navigate('GeneralHealthSurvey');
            } else {
              navigation.navigate('Survey', { category: item.title });
            }
          } 
        }
      ]
    );
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.gridItem}
      onPress={() => handlePress(item)}
    >
      <View style={styles.iconWrapper}>
        <MaterialCommunityIcons name={item.icon} size={32} color="white" />
      </View>
      <Text style={styles.gridText} numberOfLines={2}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScreenWrapper>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="chevron-left" size={28} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Ruhsal İyi Oluş</Text>
        </View>

        <FlatList
          data={mentalHealthCategories}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.gridContainer}
          columnWrapperStyle={styles.columnWrapper}
          showsVerticalScrollIndicator={false}
        />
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
    marginBottom: 20,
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
  gridContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  gridItem: {
    width: '47%',
    aspectRatio: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 3,
  },
  iconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  gridText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default MentalWellbeingScreen;
