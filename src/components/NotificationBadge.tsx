import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type NotificationBadgeProps = {
  count: number;
};

// A small reusable red dot/number badge — used on the Notifications tab icon.
export default function NotificationBadge({ count }: NotificationBadgeProps) {
  if (count <= 0) return null; // don't show anything if there's nothing to notify

  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{count > 9 ? '9+' : count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: '#e74c3c',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  text: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});