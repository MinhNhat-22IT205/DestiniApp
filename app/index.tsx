// app/index.js
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';
import { story } from '../constants/storyData';

export default function StoryScreen() {
  const [currentStep, setCurrentStep] = useState('start');
  const stepData = story[currentStep] || { text: 'Error: Step not found', choices: [] };

  return (
    <View style={styles.container}>
      <Text style={styles.storyText}>{stepData.text}</Text>
      {stepData.choices.map((choice, idx) => (
        <TouchableOpacity
          key={idx}
          style={[styles.button, idx % 2 === 0 ? styles.redButton : styles.blueButton]}
          onPress={() => setCurrentStep(choice.next)} // Update state on click
        >
          <Text style={styles.buttonText}>{choice.text}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b1e3d',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  storyText: {
    color: 'white',
    fontSize: 24,
    marginBottom: 40,
    textAlign: 'center',
  },
  button: {
    padding: 15,
    marginVertical: 10,
    width: '100%',
    borderRadius: 10,
  },
  redButton: {
    backgroundColor: '#e74c3c',
  },
  blueButton: {
    backgroundColor: '#3498db',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
  },
});
