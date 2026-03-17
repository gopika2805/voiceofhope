import { router } from "expo-router";
import * as Speech from "expo-speech";
import { useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Splash() {
  useEffect(() => {
    Speech.speak("வணக்கம். இது Voice of Hope செயலி", { language: "ta-IN" });

    setTimeout(() => {
      router.replace("/welcome");
    }, 5000);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>Voice of Hope</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },

  logo: {
    width: 140,
    height: 140,
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
});
