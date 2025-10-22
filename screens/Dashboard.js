import React, { useRef } from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView, Animated, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LineChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

export default function Dashboard() {
  const cards = [
    { title: "Turnos Confirmados", value: "2", icon: "calendar-outline", color: "#B47BFF" },
    { title: "Clientes Registrados", value: "28", icon: "people-outline", color: "#9A4DFF" },
    { title: "Ingresos por Servicio", value: "$35.000", icon: "cash-outline", color: "#C77DFF" },
    { title: "Servicio más Solicitado", value: "Coloración Capilar", icon: "cut-outline", color: "#A54BCC" },
  ];

  const chartData = {
    labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
    datasets: [
      {
        data: [8, 4, 12, 6, 10, 9, 7],
        color: () => "#A54BCC",
        strokeWidth: 2,
      },
    ],
  };

  const FloatingCard = ({ children }) => {
    const scale = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
      Animated.spring(scale, {
        toValue: 1.05,
        useNativeDriver: true,
      }).start();
    };

    const handlePressOut = () => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }).start();
    };

    return (
      <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut}>
        <Animated.View style={{ transform: [{ scale }] }}>{children}</Animated.View>
      </Pressable>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.welcome}>¡Bienvenido!</Text>

      {/* Tarjetas principales */}
      <View style={styles.grid}>
        {cards.map((card, index) => (
          <FloatingCard key={index}>
            <View style={[styles.card, { shadowColor: card.color }]}>
              <Ionicons name={card.icon} size={38} color={card.color} />
              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={[styles.cardValue, { color: card.color }]}>{card.value}</Text>
            </View>
          </FloatingCard>
        ))}
      </View>

      {/* Servicios más solicitados */}
      <FloatingCard>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>Servicios más solicitados</Text>
          <Text style={styles.summaryService}>Coloración Capilar</Text>
          <Text style={styles.summarySubtitle}>Total semanal</Text>

          <View style={styles.paymentBox}>
            <View style={styles.paymentRow}>
              <View style={[styles.dot, { backgroundColor: "#B47BFF" }]} />
              <Text style={styles.paymentText}>Coloración Capilar</Text>
              <Text style={styles.paymentAmount}>16</Text>
            </View>
            <View style={styles.paymentRow}>
              <View style={[styles.dot, { backgroundColor: "#B47BFF" }]} />
              <Text style={styles.paymentText}>Corte de Cabello</Text>
              <Text style={styles.paymentAmount}>12</Text>
            </View>
            <View style={styles.paymentRow}>
              <View style={[styles.dot, { backgroundColor: "#B47BFF" }]} />
              <Text style={styles.paymentText}>Alisado</Text>
              <Text style={styles.paymentAmount}>9</Text>
            </View>
          </View>
        </View>
      </FloatingCard>

      {/*  Gráfico de turnos semanales */}
      <FloatingCard>
        <View style={styles.chartBox}>
          <Text style={styles.chartTitle}>Turnos semanales</Text>
          <Text style={styles.chartSubtitle}>📅 Turnos por día </Text>

          <LineChart
            data={chartData}
            width={screenWidth - 40}
            height={220}
            yAxisSuffix=" "
            yLabelsOffset={10}
            fromZero
            yAxisInterval={1}
            chartConfig={{
              backgroundColor: "#fff",
              backgroundGradientFrom: "#fff",
              backgroundGradientTo: "#fff",
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(165, 75, 204, ${opacity})`,
              labelColor: () => "#4B1248",
              propsForDots: {
                r: "5",
                strokeWidth: "2",
                stroke: "#fff",
              },
            }}
            bezier
            style={styles.chart}
          />
        </View>
      </FloatingCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EDE6F7", 
  },
  welcome: {
    fontSize: 35,
    fontWeight: "bold",
    color: "#A54BCC",
    textAlign: "center",
    marginTop: 40,
    marginBottom: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    width: (screenWidth - 60) / 2,
    backgroundColor: "#ffffffff",
    borderRadius: 14,
    paddingVertical:2,
    margin: 5,
    alignItems: "center",
    elevation: 6,
    borderWidth: 1.3,
    borderColor: "#c9b8b8ff",
  },
  cardTitle: {
    marginTop: 6,
    fontSize: 13,
    color: "#4B1248",
    textAlign: "center",
    fontWeight: "500",
  },
  cardValue: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: "700",
  },
  summaryBox: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 20,
    padding: 20,
    elevation: 5,
    borderWidth: 1.3,
    borderColor: "#c9b8b8ff",
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#4B1248",
    textAlign: "center",
  },
  summaryService: {
    fontSize: 26,
    color: "#A54BCC",
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 8,
  },
  summarySubtitle: {
    fontSize: 13,
    color: "#555",
    textAlign: "center",
  },
  paymentBox: {
    marginTop: 10,
  },
  paymentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 4,
  },
  paymentText: {
    flex: 1,
    marginLeft: 10,
    color: "#4B1248",
    fontWeight: "500",
  },
  paymentAmount: {
    color: "#4B1248",
    fontWeight: "700",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  chartBox: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 20,
    paddingVertical: 10,
    alignItems: "center",
    elevation: 5,
    borderWidth: 1.3,
    borderColor: "#c9b8b8ff",
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#4B1248",
  },
  chartSubtitle: {
    fontSize: 14,
    color: "#888",
    marginBottom: 5,
  },
  chart: {
    borderRadius: 16,
  },
}); 