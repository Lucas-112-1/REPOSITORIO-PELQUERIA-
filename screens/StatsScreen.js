import React from "react";
import { View, Text, ScrollView, StyleSheet, Dimensions, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BarChart, PieChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

export default function StatsScreen({ route, navigation }) {
  const { tipo } = route.params;

  const data = {
    Clientes: {
      labels: ["Nuevos", "Recurrentes"],
      datasets: [{ data: [30, 70] }],
    },
    Turnos: {
      labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
      datasets: [{ data: [5, 8, 6, 10, 4, 7] }],
    },
    Servicios: [
      { name: "Corte", population: 45, color: "#A54BCC", legendFontColor: "#7F7F7F", legendFontSize: 14 },
      { name: "Peinado", population: 25, color: "#CFA3FF", legendFontColor: "#7F7F7F", legendFontSize: 14 },
      { name: "Color", population: 30, color: "#8E44AD", legendFontColor: "#7F7F7F", legendFontSize: 14 },
    ],
    Ingresos: {
      labels: ["Semana 1", "Semana 2", "Semana 3", "Semana 4"],
      datasets: [{ data: [5000, 7000, 6500, 8000] }],
    },
  };

  return (
    <ScrollView style={styles.container}>
      {/* Botón volver atrás */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back-outline" size={28} color="#A54BCC" />
      </TouchableOpacity>

      {/* Título de la pantalla */}
      <Text style={styles.title}>{tipo}</Text>

      {/* Gráfico */}
      {tipo === "Servicios" ? (
        <PieChart
          data={data.Servicios}
          width={screenWidth - 40}
          height={220}
          chartConfig={{ color: (opacity = 1) => `rgba(0,0,0,${opacity})` }}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="15"
          absolute
          style={{ marginVertical: 20, borderRadius: 16 }}
        />
      ) : (
        <BarChart
          data={data[tipo]}
          width={screenWidth - 40}
          height={220}
          yAxisLabel={tipo === "Ingresos" ? "$" : ""}
          chartConfig={{
            backgroundGradientFrom: "#fff",
            backgroundGradientTo: "#fff",
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(165, 75, 204, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
          }}
          style={{ marginVertical: 20, borderRadius: 16 }}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  backButton: {
    position: "absolute",
    top: 10, // Ajusta para que quede debajo del botón hamburguesa
    left: 10,
    zIndex: 10,
    padding: 5,
    borderRadius: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4B1248",
    textAlign: "center",
    marginTop: 40, // deja espacio para el botón de volver
    marginBottom: 20,
  },
});