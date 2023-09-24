import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const BoardingScreen = ({ navigation }) => {
  const [selectedDisability, setSelectedDisability] = useState(null);

  const disabilities = [
    "Mobility Impairment",
    "Visual Impairment",
    "Hearing Impairment",
    "Cognitive Impairment",
  ];

  const handleSelectDisability = (disability) => {
    setSelectedDisability(disability);
  };

  const handleProceed = () => {
    if (selectedDisability) {
      // Navigate to the HomeScreen
      navigation.navigate("HomeScreen"); // "Home" should match the name of the screen in your navigator
    } else {
      alert("Please select a disability.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Your Disability:</Text>
      <View style={styles.radioContainer}>
        {disabilities.map((disability) => (
          <TouchableOpacity
            key={disability}
            style={[
              styles.radioButton,
              selectedDisability === disability && styles.selected,
            ]}
            onPress={() => handleSelectDisability(disability)}
          >
            <Text
              style={[
                styles.radioText,
                selectedDisability === disability && styles.selectedText,
              ]}
            >
              {disability}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.proceedButton} onPress={handleProceed}>
        <Text style={styles.buttonText}>Proceed</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#029EFB",
  },
  radioContainer: {
    width: "80%",
  },
  radioButton: {
    marginBottom: 10,
    padding: 16,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    elevation: 2,
  },
  selected: {
    backgroundColor: "#029EFB",
    borderColor: "#029EFB",
  },
  radioText: {
    fontSize: 18,
    color: "#333",
  },
  selectedText: {
    color: "#fff", // White color for selected text
  },
  proceedButton: {
    marginTop: 20,
    backgroundColor: "#029EFB",
    padding: 16,
    borderRadius: 8,
    elevation: 2,
  },
  buttonText: {
    fontSize: 18,
    color: "#fff",
    textAlign: "center",
  },
});

export default BoardingScreen;
