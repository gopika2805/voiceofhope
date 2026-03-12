import { router } from "expo-router";
import * as Speech from "expo-speech";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Speak() {
  const start = () => {
    Speech.speak("மைக்ரோபோனை அழுத்தி உங்கள் தேவையை சொல்லுங்கள்", {
      language: "ta-IN",
    });

    router.push("/listening");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.mic}>🎤</Text>

      <Text style={styles.title}>Tap to Speak</Text>

      <TouchableOpacity style={styles.button} onPress={start}>
        <Text style={styles.buttonText}>Start Speaking</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  mic: {
    fontSize: 120,
  },

  title: {
    fontSize: 24,
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#27AE60",
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
  },
});
