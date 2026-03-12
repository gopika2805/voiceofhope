import * as Speech from "expo-speech";
import { useEffect } from "react";
import { Text, View } from "react-native";

export default function Success() {
  useEffect(() => {
    Speech.speak("உங்கள் கோரிக்கை அனுப்பப்பட்டுள்ளது", { language: "ta-IN" });
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 70 }}>✔</Text>

      <Text style={{ fontSize: 24 }}>Request Sent</Text>

      <Text>Help will reach you soon</Text>
    </View>
  );
}
