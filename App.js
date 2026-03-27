import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './screens/Home';
import Faculties from './screens/Faculties';
import Courses from './screens/Courses';
import Quiz from './screens/Quiz';


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#4A90E2' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={Home} 
          options={{ title: 'Home' }}
        />

        <Stack.Screen 
          name="Faculties" 
          component={Faculties} 
          options={{ title: 'Faculties' }}
        />

        <Stack.Screen 
          name="Courses" 
          component={Courses}
          options={({ route }) => ({
            title: route.params?.faculty?.name || 'Courses'
          })}
        />

        <Stack.Screen 
          name="Quiz" 
          component={Quiz} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}