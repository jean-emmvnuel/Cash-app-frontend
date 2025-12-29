import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
  Dimensions,
  Image
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const balance = 1240.0; // Exemple de solde
  
  const quickActions = [
    { icon: 'send', title: 'Envoyer', color: '#4A6FFF', gradient: ['#4A6FFF', '#6A8BFF'] },
    { icon: 'schedule', title: 'Programmer', color: '#32C766', gradient: ['#32C766', '#4CD964'] },
    { icon: 'payment', title: 'Paiements', color: '#A560FF', gradient: ['#A560FF', '#C280FF'] },
    { icon: 'account-balance', title: 'Banque', color: '#FF6B6B', gradient: ['#FF6B6B', '#FF8E8E'] },
    { icon: 'card-giftcard', title: 'Récompenses', color: '#FFA500', gradient: ['#FFA500', '#FFC04D'] },
    { icon: 'savings', title: 'Épargne', color: '#00C2FF', gradient: ['#00C2FF', '#4DDAFF'] },
  ];

  const recentTransactions = [
    {
      id: '1',
      type: 'send',
      name: 'Send Chap',
      amount: '-1.060F',
      date: 'Dec 15, 21:29',
      category: 'Transfert',
      icon: 'send',
    },
    {
      id: '2',
      type: 'receive',
      name: 'Adjé A',
      amount: '1.090F',
      date: 'Dec 15, 21:27',
      category: 'Reçu',
      icon: 'call-received',
    },
    {
      id: '3',
      type: 'send',
      name: 'Send Chap',
      amount: '-330F',
      date: 'Dec 11, 19:48',
      category: 'Transfert',
      icon: 'send',
    },
    {
      id: '4',
      type: 'receive',
      name: 'Ahossi K J E',
      amount: '305F',
      date: 'Dec 10, 14:20',
      category: 'Reçu',
      icon: 'call-received',
    },
  ];

  const budgetCategories = [
    {
      id: '1',
      name: 'Gas station',
      date: '03 Jan 2024',
      amount: '95,008',
      icon: 'local-gas-station',
      color: '#4A6FFF',
    },
    {
      id: '2',
      name: 'Taxi & Role shares',
      date: '02 Jan 2024',
      amount: '47,101',
      icon: 'local-taxi',
      color: '#32C766',
    },
    {
      id: '3',
      name: 'Agent',
      date: '24 Dec 2023',
      amount: '25,500',
      icon: 'person',
      color: '#A560FF',
    },
  ];

  const renderHeader = () => {
    return (
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.profileContainer}>
            <Image
              source={{ uri: 'https://via.placeholder.com/40' }}
              style={styles.profileImage}
            />
          </View>
          <View>
            <Text style={styles.greeting}>Bonjour 👋</Text>
            <Text style={styles.userName}>John Doe</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Icon name="notifications" size={24} color="#000" />
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationBadgeText}>3</Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  const renderBalanceSection = () => {
    return (
      <LinearGradient
        colors={['#667EEA', '#764BA2']}
        style={styles.balanceCard}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <View style={styles.balanceHeader}>
          <Text style={styles.balanceLabel}>Solde total</Text>
          <TouchableOpacity>
            <Icon name="visibility" size={20} color="rgba(255,255,255,0.8)" />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.balanceAmount}>{balance.toFixed(2)}F</Text>
        
        <View style={styles.balanceStats}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Revenus</Text>
            <Text style={styles.statValue}>+2.450F</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Dépenses</Text>
            <Text style={[styles.statValue, { color: '#FF6B6B' }]}>-1.210F</Text>
          </View>
        </View>
      </LinearGradient>
    );
  };

  const renderQuickActions = () => {
    return (
      <View style={styles.quickActionsSection}>
        <Text style={styles.sectionTitle}>Actions rapides</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.actionsScrollContent}
        >
          {quickActions.map((action, index) => (
            <TouchableOpacity key={index} style={styles.actionCard} activeOpacity={0.8}>
              <LinearGradient
                colors={action.gradient}
                style={styles.actionGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Icon name={action.icon} size={24} color="#FFF" />
              </LinearGradient>
              <Text style={styles.actionTitle}>{action.title}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  const renderTransactionItem = ({ item }) => {
    const isSend = item.type === 'send';
    
    return (
      <View style={styles.transactionCard}>
        <View style={[
          styles.transactionIconContainer,
          { backgroundColor: isSend ? 'rgba(255, 107, 107, 0.1)' : 'rgba(50, 199, 102, 0.1)' }
        ]}>
          <Icon
            name={item.icon}
            size={20}
            color={isSend ? '#FF6B6B' : '#32C766'}
          />
        </View>
        
        <View style={styles.transactionInfo}>
          <View style={styles.transactionHeader}>
            <Text style={styles.transactionName}>{item.name}</Text>
            <Text style={[
              styles.transactionAmount,
              { color: isSend ? '#FF6B6B' : '#32C766' }
            ]}>
              {item.amount}
            </Text>
          </View>
          <View style={styles.transactionDetails}>
            <Text style={styles.transactionCategory}>{item.category}</Text>
            <Text style={styles.transactionDate}>{item.date}</Text>
          </View>
        </View>
      </View>
    );
  };

  const renderBudgetItem = ({ item }) => {
    return (
      <View style={styles.budgetCard}>
        <View style={styles.budgetLeft}>
          <View style={[styles.budgetIconContainer, { backgroundColor: `${item.color}15` }]}>
            <Icon name={item.icon} size={20} color={item.color} />
          </View>
          <View>
            <Text style={styles.budgetName}>{item.name}</Text>
            <Text style={styles.budgetDate}>{item.date}</Text>
          </View>
        </View>
        <Text style={styles.budgetAmount}>{item.amount}F</Text>
      </View>
    );
  };

  const renderRecentTransactions = () => {
    return (
      <View style={styles.recentTransactionsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Transactions récentes</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>Voir tout</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.transactionsList}>
          {recentTransactions.map((item) => (
            <View key={item.id}>
              {renderTransactionItem({ item })}
            </View>
          ))}
        </View>
      </View>
    );
  };

  const renderBudgetSection = () => {
    return (
      <View style={styles.budgetSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Budget par catégorie</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>Voir tout</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.budgetList}>
          {budgetCategories.map((item) => (
            <View key={item.id}>
              {renderBudgetItem({ item })}
            </View>
          ))}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar 
        barStyle="light-content"
        backgroundColor="#667EEA"
      />
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {renderHeader()}
        {renderBalanceSection()}
        {renderQuickActions()}
        {renderRecentTransactions()}
        {renderBudgetSection()}
        
        {/* Espace en bas pour le bouton flottant */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bouton flottant IA financière */}
      <TouchableOpacity 
        style={styles.floatingButton}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={['#667EEA', '#764BA2']}
          style={styles.floatingButtonGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Icon name="psychology" size={28} color="#FFF" />
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 10 : 20,
    paddingBottom: 20,
    backgroundColor: '#F5F7FA',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileContainer: {
    marginRight: 12,
  },
  profileImage: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    borderWidth: 2,
    borderColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  greeting: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  notificationButton: {
    padding: 8,
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#FF3B30',
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#F5F7FA',
  },
  notificationBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  balanceCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 24,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  balanceLabel: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 20,
  },
  balanceStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  quickActionsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    marginLeft: 20,
    marginBottom: 16,
  },
  actionsScrollContent: {
    paddingHorizontal: 20,
    paddingRight: 10,
  },
  actionCard: {
    alignItems: 'center',
    marginRight: 16,
    width: 80,
  },
  actionGradient: {
    width: 60,
    height: 60,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  actionTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1A1A1A',
    textAlign: 'center',
  },
  recentTransactionsSection: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    color: '#667EEA',
    fontWeight: '500',
  },
  transactionsList: {
    paddingHorizontal: 20,
  },
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  transactionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  transactionName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '600',
  },
  transactionDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  transactionCategory: {
    fontSize: 13,
    color: '#666',
  },
  transactionDate: {
    fontSize: 13,
    color: '#999',
  },
  budgetSection: {
    marginBottom: 24,
  },
  budgetList: {
    paddingHorizontal: 20,
  },
  budgetCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  budgetLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  budgetIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  budgetName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  budgetDate: {
    fontSize: 13,
    color: '#999',
  },
  budgetAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  floatingButton: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  floatingButtonGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;