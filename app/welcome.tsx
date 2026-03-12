import { router } from "expo-router";
import * as Speech from "expo-speech";
import { useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Welcome() {
  useEffect(() => {
    Speech.speak("இந்த செயலி மூலம் நீங்கள் உணவு அல்லது கல்வி உதவி பெறலாம்", {
      language: "ta-IN",
    });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>We Provide Help For</Text>

      <Text style={styles.icon}>🍛</Text>
      <Text style={styles.label}>Food Support</Text>

      <Text style={styles.icon}>📚</Text>
      <Text style={styles.label}>Education Support</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/speak")}
      >
        <Text style={styles.buttonText}>🎤 Speak Your Request</Text>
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

  title: {
    fontSize: 24,
    marginBottom: 20,
  },

  icon: {
    fontSize: 50,
  },

  label: {
    fontSize: 18,
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#2F80ED",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
  },
});
