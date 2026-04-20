import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { HomeScreen } from '../screens/HomeScreen';
import { Typography } from '../components/Typography';
import { MainTabParamList } from '../types';

const Tab = createBottomTabNavigator<MainTabParamList>();

/**
 * Senior Refactor: Placeholder component for non-implemented screens.
 * Uses Typography for consistent styles.
 */
const PlaceholderScreen = ({ title }: { title: string }) => (
  <View style={styles.placeholder}>
    <Typography variant="h3">{title} Screen</Typography>
  </View>
);

/**
 * Senior Refactor: Bottom Tab Navigator.
 * - Localized labels using useTranslation.
 * - Uses insets for safe area on all devices.
 * - Styling moved to centralized options.
 */
export const MainTabs: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#1B1631',
        tabBarInactiveTintColor: '#AFAFB4',
        tabBarStyle: {
          height: 60 + insets.bottom,
          paddingBottom: insets.bottom > 0 ? insets.bottom : 8,
          paddingTop: 8,
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#F4F5F4',
        },
        tabBarLabelStyle: {
          fontFamily: 'Geologica-Light',
          fontSize: 10,
          lineHeight: 14,
          fontWeight: '300',
        },
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ 
          tabBarLabel: t('tabs.home'),
          tabBarIcon: ({ color }) => (
            <Image 
              source={require('../assets/icons/01.png')} 
              style={{ width: 24, height: 24, tintColor: color }}
            />
          )
        }} 
      />
      <Tab.Screen 
        name="Orders" 
        children={() => <PlaceholderScreen title={t('tabs.orders')} />} 
        options={{ 
          tabBarLabel: t('tabs.orders'),
          tabBarIcon: ({ color }) => (
            <Image 
              source={require('../assets/icons/02.png')} 
              style={{ width: 24, height: 24, tintColor: color }}
            />
          )
        }} 
      />
      <Tab.Screen 
        name="CreateOrder" 
        children={() => <PlaceholderScreen title={t('tabs.create')} />} 
        options={{ 
          tabBarLabel: t('tabs.create'),
          tabBarLabelStyle: {
            fontFamily: 'Geologica-Light',
            fontSize: 10,
            lineHeight: 14,
            fontWeight: '300',
            color: '#05C0E6',
          },
          tabBarIcon: () => (
            <View style={styles.createBtnIcon}>
              <Image 
                source={require('../assets/icons/plus-02.png')} 
                style={styles.plusIcon}
              />
            </View>
          )
        }} 
      />
      <Tab.Screen 
        name="Notifications" 
        children={() => <PlaceholderScreen title={t('tabs.notifications')} />} 
        options={{ 
          tabBarLabel: t('tabs.notifications'),
          tabBarIcon: ({ color }) => (
            <Image 
              source={require('../assets/icons/04.png')} 
              style={{ width: 24, height: 24, tintColor: color }}
            />
          )
        }} 
      />
      <Tab.Screen 
        name="ProfileTab" 
        children={() => <PlaceholderScreen title={t('tabs.profile')} />} 
        options={{ 
          tabBarLabel: t('tabs.profile'),
          tabBarIcon: ({ color }) => (
            <Image 
              source={require('../assets/icons/05.png')} 
              style={{ width: 24, height: 24, tintColor: color }}
            />
          )
        }} 
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F4F5F4'
  },
  createBtnIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#05C0E6',
    justifyContent: 'center',
    alignItems: 'center'
  },
  plusIcon: {
    width: 20, 
    height: 20, 
    tintColor: '#FFFFFF'
  }
});
