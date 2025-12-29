import { Tabs } from 'expo-router';
import { StyleSheet, View, Platform } from 'react-native';
import { Home, CreditCard, QrCode, Users, Lock } from 'lucide-react-native';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#2563eb',
                tabBarInactiveTintColor: '#9ca3af',
                tabBarStyle: styles.tabBar,
                tabBarLabelStyle: styles.tabBarLabel,
                headerShown: false,
                tabBarHideOnKeyboard: true,
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Accueil',
                    tabBarIcon: ({ color, size, focused }) => (
                        <View style={focused ? styles.iconContainerActive : styles.iconContainer}>
                            <Home 
                                size={size} 
                                color={focused ? '#2563eb' : '#9ca3af'} 
                                strokeWidth={focused ? 2.5 : 2}
                            />
                            {focused && <View style={styles.activeDot} />}
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="transactions"
                options={{
                    title: 'Transaction',
                    tabBarIcon: ({ color, size, focused }) => (
                        <View style={focused ? styles.iconContainerActive : styles.iconContainer}>
                            <CreditCard 
                                size={size} 
                                color={focused ? '#2563eb' : '#9ca3af'} 
                                strokeWidth={focused ? 2.5 : 2}
                            />
                            {focused && <View style={styles.activeDot} />}
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="qr-code"
                options={{
                    title: 'QR Code',
                    tabBarIcon: ({ color, size, focused }) => (
                        <View style={focused ? styles.iconContainerActive : styles.iconContainer}>
                            <QrCode 
                                size={size} 
                                color={focused ? '#2563eb' : '#9ca3af'} 
                                strokeWidth={focused ? 2.5 : 2}
                            />
                            {focused && <View style={styles.activeDot} />}
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="tontine"
                options={{
                    title: 'Tontine',
                    tabBarIcon: ({ color, size, focused }) => (
                        <View style={focused ? styles.iconContainerActive : styles.iconContainer}>
                            <Users 
                                size={size} 
                                color={focused ? '#2563eb' : '#9ca3af'} 
                                strokeWidth={focused ? 2.5 : 2}
                            />
                            {focused && <View style={styles.activeDot} />}
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="coffre"
                options={{
                    title: 'Coffre',
                    tabBarIcon: ({ color, size, focused }) => (
                        <View style={focused ? styles.iconContainerActive : styles.iconContainer}>
                            <Lock 
                                size={size} 
                                color={focused ? '#2563eb' : '#9ca3af'} 
                                strokeWidth={focused ? 2.5 : 2}
                            />
                            {focused && <View style={styles.activeDot} />}
                        </View>
                    ),
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#ffffff',
    borderTopColor: '#f1f5f9',
    borderTopWidth: 1,
    height: Platform.OS === 'ios' ? 88 : 72, // Plus grand sur iOS pour éviter la Home Indicator
    paddingBottom: Platform.OS === 'ios' ? 30 : 0, // Padding supplémentaire pour iOS
    paddingTop: 12,
    elevation: 0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 4,
    letterSpacing: 0.3,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 40,
    borderRadius: 12,
    paddingBottom: 4,
  },
  iconContainerActive: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#eff6ff',
  },
  activeDot: {
    position: 'absolute',
    top: -6,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#2563eb',
  },
});