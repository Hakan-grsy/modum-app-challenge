import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScreenWrapper } from '../App';

const ChatScreen = ({ navigation }) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: '1', text: 'Merhaba! MODUM destek ekibine hoş geldiniz. Size nasıl yardımcı olabiliriz?', sender: 'support', time: '10:00' },
    { id: '2', text: 'Merhaba, uygulama hakkında bir sorum olacaktı.', sender: 'user', time: '10:05' },
    { id: '3', text: 'Tabii, sizi dinliyoruz. Hangi konuda bilgi almak istersiniz?', sender: 'support', time: '10:06' },
  ]);

  const sendMessage = () => {
    // 1. Check if message is empty or whitespace
    if (!message || message.trim().length === 0) return;

    try {
      const newMessage = {
        id: Date.now().toString(),
        text: message.trim(),
        sender: 'user',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      // 2. Functional update to avoid mutation/stale state issues
      setMessages(prevMessages => [...prevMessages, newMessage]);
      setMessage('');
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const renderMessage = ({ item }) => {
    const isUser = item.sender === 'user';
    return (
      <View style={[styles.messageRow, isUser ? styles.userRow : styles.supportRow]}>
        <View style={[styles.bubble, isUser ? styles.userBubble : styles.supportBubble]}>
          <Text style={styles.messageText}>{item.text}</Text>
          <Text style={styles.timeText}>{item.time}</Text>
        </View>
      </View>
    );
  };

  return (
    <ScreenWrapper>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Bize Yazın</Text>
          <View style={styles.statusIndicator}>
            <View style={styles.onlineDot} />
            <Text style={styles.statusText}>Çevrimiçi</Text>
          </View>
        </View>

        <FlatList
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.chatContainer}
          showsVerticalScrollIndicator={false}
        />

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >
            <View style={styles.inputContainer}>
              <TouchableOpacity style={styles.iconButton}>
                <MaterialCommunityIcons name="camera" size={24} color="white" />
              </TouchableOpacity>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Mesajınızı yazın..."
                placeholderTextColor="rgba(255,255,255,0.5)"
                value={message}
                onChangeText={setMessage}
                multiline={true}
              />
            </View>
            <TouchableOpacity 
              style={[styles.sendButton, (!message || !message.trim()) && styles.disabledSend]} 
              onPress={sendMessage}
              disabled={!message || !message.trim()}
            >
              <MaterialCommunityIcons name="send" size={20} color="white" />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4ECDC4',
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
  },
  chatContainer: {
    padding: 20,
    paddingBottom: 20,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  userRow: {
    justifyContent: 'flex-end',
  },
  supportRow: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '80%',
    padding: 15,
    borderRadius: 20,
    borderWidth: 1,
  },
  userBubble: {
    backgroundColor: 'rgba(27, 204, 219, 0.3)',
    borderColor: 'rgba(27, 204, 219, 0.4)',
    borderBottomRightRadius: 5,
  },
  supportBubble: {
    backgroundColor: 'rgba(91, 36, 122, 0.4)',
    borderColor: 'rgba(91, 36, 122, 0.5)',
    borderBottomLeftRadius: 5,
  },
  messageText: {
    color: 'white',
    fontSize: 15,
    lineHeight: 20,
  },
  timeText: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.5)',
    marginTop: 5,
    textAlign: 'right',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    paddingBottom: Platform.OS === 'ios' ? 25 : 15, // Extra padding for iOS home indicator
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    marginBottom: 60, // Push up to clear the Bottom Tab Navigator (height 60)
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginHorizontal: 10,
    maxHeight: 100,
  },
  input: {
    color: 'white',
    fontSize: 16,
  },
  iconButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1BCCDB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledSend: {
    backgroundColor: 'rgba(27, 204, 219, 0.3)',
  },
});

export default ChatScreen;
