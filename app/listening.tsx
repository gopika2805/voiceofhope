import { Audio } from "expo-av";
import * as Speech from "expo-speech";
import { addDoc, collection } from "firebase/firestore";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { db } from "../config/firebase";
import { OPENAI_API_KEY } from "../config/openai";

export default function Listening() {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [loading, setLoading] = useState(false);

  // Tamil voice guidance
  const speakGuide = () => {
    Speech.speak("மைக் பட்டனை அழுத்தி உங்கள் தேவையை சொல்லுங்கள்", {
      language: "ta-IN",
    });
  };

  // Start recording
  const startRecording = async () => {
    try {
      speakGuide();

      await Audio.requestPermissionsAsync();

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY,
      );

      setRecording(recording);
    } catch (err) {
      console.log("Recording error", err);
    }
  };

  // Stop recording
  const stopRecording = async () => {
    if (!recording) return;

    setLoading(true);

    try {
      await recording.stopAndUnloadAsync();

      const uri = recording.getURI();

      setRecording(null);

      if (uri) {
        await sendToOpenAI(uri);
      }
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  // Send audio to OpenAI Whisper
  const sendToOpenAI = async (audioUri: string) => {
    const formData = new FormData();

    formData.append("file", {
      uri: audioUri,
      name: "speech.m4a",
      type: "audio/m4a",
    } as any);

    formData.append("model", "whisper-1");

    try {
      const response = await fetch(
        "https://api.openai.com/v1/audio/transcriptions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${OPENAI_API_KEY}`,
            "Content-Type": "multipart/form-data",
          },
          body: formData,
        },
      );

      const data = await response.json();

      const text = data.text;

      console.log("User speech:", text);

      await saveRequest(text);
    } catch (error) {
      console.log("OpenAI error:", error);
    }
  };

  // Save request to Firebase
  const saveRequest = async (text: string) => {
    try {
      await addDoc(collection(db, "requests"), {
        request: text,
        status: "pending",
        createdAt: new Date(),
      });

      Alert.alert("Success", "Your request has been sent.");
    } catch (error) {
      console.log("Firebase error", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Voice Request</Text>

      <Text style={styles.subtitle}>
        Press the microphone and speak your need
      </Text>

      <TouchableOpacity
        style={styles.micButton}
        onPress={recording ? stopRecording : startRecording}
      >
        <Text style={styles.micText}>🎤</Text>
      </TouchableOpacity>

      {loading && <Text style={{ marginTop: 20 }}>Processing...</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: "gray",
    marginBottom: 40,
    textAlign: "center",
  },

  micButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#2ecc71",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  micText: {
    fontSize: 40,
  },
});
