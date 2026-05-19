import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function GoalItem({ text, id, onDeleteGoal }) {
  return (
    <Pressable onPress={() => onDeleteGoal(id)}>
      <View style={styles.goalItem}>
        <Text style={styles.goalText}>{text}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  goalItem: {
    marginVertical: 8,
    padding: 10,
    backgroundColor: '#5e0acc',
    borderRadius: 6,
  },
  goalText: {
    color: 'white',
  },
});
