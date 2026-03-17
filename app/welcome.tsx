import { router } from "expo-router";
import * as Speech from "expo-speech";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Welcome() {
  useEffect(() => {
    // Tamil voice introduction
    Speech.speak(
      " இந்த செயலி மூலம் நீங்கள் உணவு அல்லது கல்வி உதவி பெறலாம். தயவு செய்து உங்கள் கோரிக்கையை பேசுங்கள்.",
      { language: "ta-IN" },
    );

    // Automatically move to next screen after 10 seconds
    const timer = setTimeout(() => {
      router.push("/listening");
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Voice Help App</Text>

      <Text style={styles.icon}>🍛</Text>
      <Text style={styles.label}>Food Support</Text>

      <Text style={styles.icon}>📚</Text>
      <Text style={styles.label}>Education Support</Text>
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
    fontWeight: "bold",
  },

  icon: {
    fontSize: 50,
  },

  label: {
    fontSize: 18,
    marginBottom: 10,
  },

  info: {
    marginTop: 20,
    fontSize: 16,
    color: "white",
  },
});
