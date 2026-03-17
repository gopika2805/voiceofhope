import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Speech from "expo-speech";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";

export default function Success() {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Smooth icon animation
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Tamil speech
    Speech.speak(
      "உங்கள் கோரிக்கை வெற்றிகரமாக பதிவு செய்யப்பட்டுள்ளது. நன்றி.",
      { language: "ta-IN" },
    );

    // Redirect after 5 seconds
    const timer = setTimeout(() => {
      router.push("/welcome");
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Animated Tick */}
      <Animated.View
        style={[
          styles.iconContainer,
          { transform: [{ scale: scaleAnim }], opacity: opacityAnim },
        ]}
      >
        <MaterialIcons name="check-circle" size={130} color="#4CAF50" />
      </Animated.View>

      {/* Success Message */}
      <Animated.Text style={[styles.text, { opacity: opacityAnim }]}>
        Request Submitted{"\n"}Successfully
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  iconContainer: {
    marginBottom: 40,
  },

  text: {
    fontSize: 30,
    fontFamily: "Times New Roman",
    textAlign: "center",
    lineHeight: 42,
    letterSpacing: 1,
    color: "#222",
  },
});
