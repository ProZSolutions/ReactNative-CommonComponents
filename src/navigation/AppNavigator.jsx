// src/navigation/AppNavigator.jsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DemoScreen } from '../screens/DemoScreen';
import LoginScreen from '../screens/LoginScreen';
import CheckInScreen from '../screens/CheckInScreen';

const Stack = createNativeStackNavigator();

export function AppNavigator({ toggleTheme, isDark }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="Login"
        component={CheckInScreen}
        initialParams={{ toggleTheme, isDark }}
      />
    </Stack.Navigator>
  );
}
