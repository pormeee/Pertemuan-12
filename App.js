import 'react-native-gesture-handler';

import { Ionicons } from '@expo/vector-icons';

import { NavigationContainer } from '@react-navigation/native';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import HomeScreen from './src/screens/HomeScreen';
import CameraScreen from './src/screens/CameraScreen';
import MapScreen from './src/screens/MapScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SensorScreen from './src/screens/SensorScreen';

const Tab = createBottomTabNavigator();

export default function App() {

  return (
    <NavigationContainer>

      <Tab.Navigator
        screenOptions={({ route }) => ({

          tabBarIcon: ({ color, size }) => {

            let iconName;

            if (route.name === 'Home') {
              iconName = 'home';
            }

            else if (route.name === 'Camera') {
              iconName = 'camera';
            }

            else if (route.name === 'Map') {
              iconName = 'map';
            }

            else if (route.name === 'Profile') {
              iconName = 'person';
            }

            else if (route.name === 'Sensor') {
              iconName = 'phone-portrait';
            }

            return (
              <Ionicons
                name={iconName}
                size={size}
                color={color}
              />
            );
          },

          tabBarActiveTintColor: '#007bff',

          tabBarInactiveTintColor: 'gray',

          tabBarStyle: {
            height: 65,
            paddingBottom: 8,
            paddingTop: 5,
          },

          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },

          headerShown: false,

        })}
      >

        <Tab.Screen
          name="Home"
          component={HomeScreen}
        />

        <Tab.Screen
          name="Camera"
          component={CameraScreen}
        />

        <Tab.Screen
          name="Map"
          component={MapScreen}
        />

        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
        />

        <Tab.Screen
          name="Sensor"
          component={SensorScreen}
        />

      </Tab.Navigator>

    </NavigationContainer>
  );
}