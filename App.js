// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, CATEGORIES } from './src/utils/constants';
import GeneralScreen from './src/screens/GeneralScreen';
import TechnologyScreen from './src/screens/TechnologyScreen';
import SportsScreen from './src/screens/SportsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'General') iconName = focused ? 'home' : 'home-outline';
            else if (route.name === 'Technology') iconName = focused ? 'code' : 'code-outline';
            else if (route.name === 'Sports') iconName = focused ? 'trophy' : 'trophy-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
        })}
      >
        <Tab.Screen name="General" component={GeneralScreen} />
        <Tab.Screen name="Technology" component={TechnologyScreen} />
        <Tab.Screen name="Sports" component={SportsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}