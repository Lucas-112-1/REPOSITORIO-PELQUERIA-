import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Empleados() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Pantalla Empleados (en blanco por ahora)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 18, color: "#4B1248" },
});
