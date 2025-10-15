import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const screenWidth = Dimensions.get("window").width;
const cardWidth = (screenWidth - 60) / 2; // ancho de tarj

export default function Dashboard({ navigation }) {
  const cards = [
    { title: "Clientes", icon: "person-circle-outline", tipo: "Clientes" },
    { title: "Turnos Confirmados", icon: "calendar-outline", tipo: "Turnos" },
    { title: "Servicios Populares", icon: "cut-outline", tipo: "Servicios" },
    { title: "Ingresos Generados", icon: "cash-outline", tipo: "Ingresos" },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {cards.map((card, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => navigation.navigate("StatsScreen", { tipo: card.tipo })}
          >
            <Ionicons name={card.icon} size={50} color="#A54BCC" />
            <Text style={styles.cardText}>{card.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EDE6F7",
    alignItems: "center",      
    justifyContent: "flex-start",
    paddingTop: 60,          
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    width: cardWidth,
    height: 150,
    backgroundColor: "#F3E8FF",
    borderRadius: 20,
    margin: 10,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#A54BCC",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
    // Efecto hover
  },
  cardText: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "600",
    color: "#4B1248",
    textAlign: "center",
  },
});
