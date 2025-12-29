import { 
  View, 
  Text, 
  StyleSheet, 
  Dimensions,
  TextInput,
  ScrollView,
  Pressable,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native';
import { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  ArrowLeft,
  Bot,
  User,
  TrendingUp,
  PieChart,
  Shield,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react-native';
import { router } from 'expo-router';

const { width, height } = Dimensions.get('window');

const responsiveWidth = (percent: number) => width * (percent / 100);
const responsiveHeight = (percent: number) => height * (percent / 100);
const responsiveFontSize = (percent: number) => width * (percent / 100);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(4),
    paddingTop: responsiveHeight(2),
    paddingBottom: responsiveHeight(2),
    backgroundColor: '#2563eb',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  backButton: {
    padding: responsiveWidth(2),
    marginRight: responsiveWidth(2),
  },
  headerTitle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: responsiveWidth(3),
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitleText: {
    color: 'white',
    fontSize: responsiveFontSize(5),
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: responsiveFontSize(3.5),
  },
  chatContainer: {
    flex: 1,
    paddingHorizontal: responsiveWidth(4),
    paddingTop: responsiveHeight(2),
  },
  messageContainer: {
    marginBottom: responsiveHeight(2),
    maxWidth: '80%',
  },
  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#f3f4f6',
    borderRadius: 18,
    borderBottomLeftRadius: 4,
    padding: responsiveWidth(4),
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#2563eb',
    borderRadius: 18,
    borderBottomRightRadius: 4,
    padding: responsiveWidth(4),
  },
  botMessageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveHeight(1),
  },
  botIcon: {
    marginRight: responsiveWidth(2),
  },
  botName: {
    fontSize: responsiveFontSize(3.8),
    fontWeight: '600',
    color: '#374151',
  },
  userMessageText: {
    color: 'white',
    fontSize: responsiveFontSize(4),
    lineHeight: responsiveHeight(2.5),
  },
  botMessageText: {
    color: '#1f2937',
    fontSize: responsiveFontSize(4),
    lineHeight: responsiveHeight(2.5),
  },
  messageTime: {
    fontSize: responsiveFontSize(3),
    color: '#9ca3af',
    marginTop: responsiveHeight(0.5),
    textAlign: 'right',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(2),
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  input: {
    flex: 1,
    backgroundColor: '#f9fafb',
    borderRadius: 24,
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(1.5),
    fontSize: responsiveFontSize(4),
    color: '#1f2937',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginRight: responsiveWidth(2),
    maxHeight: responsiveHeight(15),
  },
  sendButton: {
    width: responsiveWidth(12),
    height: responsiveWidth(12),
    borderRadius: responsiveWidth(6),
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: responsiveWidth(4),
    paddingBottom: responsiveHeight(1),
  },
  quickAction: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 20,
    paddingHorizontal: responsiveWidth(3),
    paddingVertical: responsiveHeight(1),
    marginRight: responsiveWidth(2),
    marginBottom: responsiveHeight(1),
  },
  quickActionText: {
    fontSize: responsiveFontSize(3.5),
    color: '#374151',
    marginLeft: responsiveWidth(1),
  },
  suggestionCard: {
    backgroundColor: '#f0f9ff',
    borderRadius: 16,
    padding: responsiveWidth(4),
    marginHorizontal: responsiveWidth(4),
    marginBottom: responsiveHeight(2),
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  suggestionTitle: {
    fontSize: responsiveFontSize(4),
    fontWeight: '600',
    color: '#1e40af',
    marginBottom: responsiveHeight(1),
  },
  suggestionText: {
    fontSize: responsiveFontSize(3.8),
    color: '#374151',
    lineHeight: responsiveHeight(2.5),
    marginBottom: responsiveHeight(1.5),
  },
  suggestionActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: responsiveWidth(2),
  },
  suggestionButton: {
    paddingHorizontal: responsiveWidth(3),
    paddingVertical: responsiveHeight(0.8),
    borderRadius: 12,
    minWidth: responsiveWidth(20),
    alignItems: 'center',
  },
  acceptButton: {
    backgroundColor: '#10b981',
  },
  declineButton: {
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  suggestionButtonText: {
    fontSize: responsiveFontSize(3.5),
    fontWeight: '500',
  },
  acceptButtonText: {
    color: 'white',
  },
  declineButtonText: {
    color: '#374151',
  },
});

type Message = {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  time: string;
};

type Suggestion = {
  id: string;
  title: string;
  text: string;
  type: 'saving' | 'investment' | 'budget';
};

export default function AIChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Bonjour John ! Je suis votre assistant financier IA. Je peux vous aider à analyser vos dépenses, optimiser votre budget et trouver des opportunités d\'investissement.',
      sender: 'bot',
      time: '10:00'
    },
    {
      id: '2',
      text: 'Bonjour ! Pouvez-vous analyser mes dépenses ce mois-ci ?',
      sender: 'user',
      time: '10:01'
    },
    {
      id: '3',
      text: 'Absolument ! J\'ai analysé vos transactions. Vos dépenses en divertissement ont augmenté de 15% ce mois-ci. Je peux vous suggérer quelques ajustements pour économiser environ 150€.',
      sender: 'bot',
      time: '10:02'
    },
  ]);
  
  const [inputText, setInputText] = useState('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([
    {
      id: '1',
      title: 'Optimisation budget',
      text: 'Réduire les abonnements inutilisés pourrait vous faire économiser 45€/mois',
      type: 'saving'
    },
  ]);
  
  const scrollViewRef = useRef<ScrollView>(null);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    // Auto-scroll vers le bas quand de nouveaux messages arrivent
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  const handleSendMessage = () => {
    if (inputText.trim() === '') return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, newMessage]);
    setInputText('');

    // Simulation de réponse de l'IA
    setTimeout(() => {
      const responses = [
        "J'ai bien noté votre question. Laissez-moi analyser vos données...",
        "C'est une excellente question ! Voici ce que je recommande...",
        "D'après vos habitudes de dépenses, je suggère...",
        "Voici une stratégie qui pourrait vous aider à atteindre vos objectifs...",
      ];
      
      const botResponse: Message = {
        id: Date.now().toString(),
        text: responses[Math.floor(Math.random() * responses.length)],
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleQuickAction = (action: string) => {
    const quickMessages: Record<string, string> = {
      'Analyse budget': "Pouvez-vous analyser mon budget ce mois-ci ?",
      'Conseils économies': "Quels sont vos meilleurs conseils pour économiser ?",
      'Investissements': "Quelles opportunités d'investissement me recommandez-vous ?",
      'Dépenses': "Comment puis-je réduire mes dépenses inutiles ?",
    };

    setInputText(quickMessages[action] || action);
    inputRef.current?.focus();
  };

  const handleAcceptSuggestion = (suggestionId: string) => {
    console.log('Suggestion acceptée:', suggestionId);
    setSuggestions(prev => prev.filter(s => s.id !== suggestionId));
    
    const thankYouMessage: Message = {
      id: Date.now().toString(),
      text: "J'ai accepté votre suggestion. Merci !",
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    
    setMessages(prev => [...prev, thankYouMessage]);
  };

  const handleDeclineSuggestion = (suggestionId: string) => {
    console.log('Suggestion déclinée:', suggestionId);
    setSuggestions(prev => prev.filter(s => s.id !== suggestionId));
  };

  const quickActions = [
    { id: '1', icon: PieChart, text: 'Analyse budget' },
    { id: '2', icon: TrendingUp, text: 'Conseils économies' },
    { id: '3', icon: Shield, text: 'Investissements' },
    { id: '4', icon: Clock, text: 'Dépenses' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={28} color="white" />
        </Pressable>
        <View style={styles.headerTitle}>
          <View style={styles.headerIcon}>
            <Bot size={32} color="white" />
          </View>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitleText}>Assistant Financier IA</Text>
            <Text style={styles.headerSubtitle}>En ligne • Conseils personnalisés</Text>
          </View>
        </View>
      </View>

      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={{ flex: 1 }}>
            {/* Suggestions */}
            {suggestions.length > 0 && suggestions.map(suggestion => (
              <View key={suggestion.id} style={styles.suggestionCard}>
                <Text style={styles.suggestionTitle}>{suggestion.title}</Text>
                <Text style={styles.suggestionText}>{suggestion.text}</Text>
                <View style={styles.suggestionActions}>
                  <Pressable 
                    style={[styles.suggestionButton, styles.declineButton]}
                    onPress={() => handleDeclineSuggestion(suggestion.id)}
                  >
                    <Text style={[styles.suggestionButtonText, styles.declineButtonText]}>
                      Plus tard
                    </Text>
                  </Pressable>
                  <Pressable 
                    style={[styles.suggestionButton, styles.acceptButton]}
                    onPress={() => handleAcceptSuggestion(suggestion.id)}
                  >
                    <Text style={[styles.suggestionButtonText, styles.acceptButtonText]}>
                      Appliquer
                    </Text>
                  </Pressable>
                </View>
              </View>
            ))}

            {/* Messages */}
            <ScrollView 
              ref={scrollViewRef}
              style={styles.chatContainer}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: responsiveHeight(2) }}
            >
              {messages.map((message) => (
                <View 
                  key={message.id} 
                  style={[
                    styles.messageContainer,
                    message.sender === 'bot' ? styles.botMessage : styles.userMessage
                  ]}
                >
                  {message.sender === 'bot' && (
                    <View style={styles.botMessageHeader}>
                      <Bot size={18} color="#2563eb" style={styles.botIcon} />
                      <Text style={styles.botName}>Assistant IA</Text>
                    </View>
                  )}
                  <Text style={
                    message.sender === 'bot' 
                      ? styles.botMessageText 
                      : styles.userMessageText
                  }>
                    {message.text}
                  </Text>
                  <Text style={styles.messageTime}>{message.time}</Text>
                </View>
              ))}
            </ScrollView>

            {/* Actions rapides */}
            <ScrollView 
              horizontal
              style={styles.quickActions}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingRight: responsiveWidth(4) }}
            >
              {quickActions.map((action) => (
                <Pressable
                  key={action.id}
                  style={styles.quickAction}
                  onPress={() => handleQuickAction(action.text)}
                >
                  <action.icon size={16} color="#2563eb" />
                  <Text style={styles.quickActionText}>{action.text}</Text>
                </Pressable>
              ))}
            </ScrollView>

            {/* Input */}
            <View style={styles.inputContainer}>
              <TextInput
                ref={inputRef}
                style={styles.input}
                value={inputText}
                onChangeText={setInputText}
                placeholder="Posez votre question..."
                placeholderTextColor="#9ca3af"
                multiline
                maxLength={500}
                onSubmitEditing={handleSendMessage}
              />
              <Pressable 
                style={styles.sendButton}
                onPress={handleSendMessage}
                disabled={inputText.trim() === ''}
              >
                <Send size={24} color="white" />
              </Pressable>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}