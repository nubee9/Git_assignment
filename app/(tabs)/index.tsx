import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";

export default function LoginScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <Text style={styles.name}>Olunubi Tobi</Text>
        <Text style={styles.matric}>Matric No:RUN/CMP/22/12986</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#615353", // black background
    justifyContent: "center",
    alignItems: "center",
  },

  center: {
    alignItems: "center",
  },

  name: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#f5f5f5",
  },

  matric: {
    fontSize: 18,
    color: "#ccc",
    marginTop: 10,
  },
});