import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import { View } from 'react-native';
import FeedScreen from '../screens/FeedScreen';
import ExploreScreen from '../screens/ExploreScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import NotificationBadge from '../components/NotificationBadge';

const Tab = createBottomTabNavigator();

// A hardcoded count for now — in a real app this would come from
// state, Context, or a server. Used to drive the badge on Notifications.
const UNREAD_NOTIFICATIONS = 3;

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        // Custom tab bar colors — active vs inactive states
        tabBarActiveTintColor: '#2ecc71',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          backgroundColor: '#1e1e1e',
          borderTopWidth: 0,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        // Chooses which icon to show per tab, based on the route name
        tabBarIcon: ({ color, size }) => {
          let iconName = 'ellipse';

          if (route.name === 'Feed') iconName = 'newspaper-outline';
          else if (route.name === 'Explore') iconName = 'compass-outline';
          else if (route.name === 'Notifications') iconName = 'notifications-outline';

          // Wrap the Notifications icon so we can overlay the badge on top of it
          if (route.name === 'Notifications') {
            return (
              <View>
                <Icon name={iconName} size={size} color={color} />
                <NotificationBadge count={UNREAD_NOTIFICATIONS} />
              </View>
            );
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Feed" component={FeedScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
    </Tab.Navigator>
  );
}