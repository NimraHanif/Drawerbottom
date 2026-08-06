import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HelpScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Help</Text>
      {/* goBack() returns to whichever screen the user was on
          immediately before navigating to Help. */}
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
});