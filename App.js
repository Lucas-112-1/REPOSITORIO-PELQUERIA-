import React from "react";
import Navigation from "./navigation/Navigation";
import { useFonts, DancingScript_700Bold } from "@expo-google-fonts/dancing-script";
import { Text } from "react-native";
export default function App() {
  const [fontsLoaded] = useFonts({
    DancingScript_700Bold,
  });

  if (!fontsLoaded) {
    return <Text>Cargando...</Text>;
  }

  return <Navigation />;
}