import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import {FontAwesome6} from '@react-native-vector-icons/fontawesome6';

import Home from   './screens/Home';
import Sobre from  './screens/Sobre';
import Mapa from './screens/Mapa';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor : '#F5F5DC',        
          tabBarActiveBackgroundColor : '#612a0a',  
          tabBarInactiveTintColor: '#F5F5DC',     
          tabBarInactiveBackgroundColor: '#8B4513', 
          headerStyle: { backgroundColor: '#582711' }, 
          headerTintColor: '#F5F5DC',              
          tabBarStyle: { backgroundColor: '#5C2E00' }, 
          tabBarShowLabel: true ,                       
        }}
      >

        <Tab.Screen 
          name='Página Inicial' 
          component={Home}
          options={{
            tabBarIcon: ({focused}) => 
              <FontAwesome6 
                name='house' 
                size={20} 
                iconStyle='solid' 
                color={focused ? '#612a0a' : '#F5F5DC'}
              />
          }}
        />
        
        <Tab.Screen 
          name='Sobre'          
          component={Sobre}
          options={{
            tabBarIcon: ({focused}) => 
              <FontAwesome6 
                name='circle-info' 
                size={20} 
                iconStyle='solid' 
                color={focused ? '#612a0a' : '#F5F5DC'}
              />
          }}
        />

        <Tab.Screen 
          name='Mapa'          
          component={Mapa}
          options={{
            tabBarIcon: ({focused}) => 
              <FontAwesome6 
                name='map-location-dot' 
                size={20} 
                iconStyle='solid' 
                color={focused ? '#612a0a' : '#F5F5DC'}
              />
          }}
        />
        
      </Tab.Navigator>
    </NavigationContainer>
    

  );
}
