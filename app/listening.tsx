import * as Location from "expo-location";
import { router } from "expo-router";
import * as Speech from "expo-speech";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { db } from "../config/firebase";
import { detectIntent } from "./intentDetection";

export default function Listening() {
  const [text, setText] = useState("");

  const timerRef = useRef<number | null>(null);
  const submittedRef = useRef(false);

  // Tamil voice instruction when screen opens
  useEffect(() => {
    Speech.speak(
      " கீழே உள்ள பெட்டியை அழுத்தி, உங்கள் கீபோர்டில் உள்ள மைக் பட்டனை அழுத்தி பேசுங்கள்.",
      { language: "ta-IN" },
    );
  }, []);

  const submitRequest = async (spokenText: string = text) => {
    if (!spokenText.trim() || submittedRef.current) return;

    submittedRef.current = true;

    try {
      // Detect intent
      const intent = detectIntent(spokenText);

      // Request location permission
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert("Location permission denied");
        return;
      }

      // Get location
      const location = await Location.getCurrentPositionAsync({});

      // Save request in Firebase
      await addDoc(collection(db, "requests"), {
        message: spokenText,
        intent: intent,
        location: {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        },
        status: "pending",
        createdAt: serverTimestamp(),
      });

      // Go to success screen
      router.push("/success");
    } catch (error) {
      console.log("Firebase error:", error);
      Alert.alert("Error saving request");
    }
  };

  const handleTextChange = (value: string) => {
    setText(value);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      submitRequest(value);
    }, 2000); // auto submit after 2 seconds
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Voice Request</Text>

      <Text style={styles.guide}>
        🎤 Speak your request. It will be sent automatically.
      </Text>

      <TextInput
        style={styles.input}
        multiline
        placeholder="Speak using keyboard microphone"
        value={text}
        onChangeText={handleTextChange}
      />

      {/* Optional submit button */}
      <TouchableOpacity style={styles.button} onPress={() => submitRequest()}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#ffffff",
  },

  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 10,
    fontWeight: "bold",
  },

  guide: {
    textAlign: "center",
    fontSize: 16,
    marginBottom: 20,
    color: "#555",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 15,
    minHeight: 120,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },

  button: {
    marginTop: 20,
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
