import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  Image,
  useWindowDimensions,
  Animated,
  Pressable,
  TextInput,
} from "react-native";

// 🖼️ Carrusel de imágenes
const images = [
  require("../assets/corte1.png"),
  require("../assets/corte2.png"),
  require("../assets/corte25.png"),
  require("../assets/corte4.png"),
  require("../assets/hola.png"),
  require("../assets/corte6.png"),
  require("../assets/corte7.png"),
  require("../assets/corte8.png"),
  require("../assets/corte9.png"),
  require("../assets/corte10.png"),
];

// 💇 Catálogo de servicios
const servicesSeed = [
  { id: 1, name: "COLORACIÓN CAPILAR", price: "$8000-17000", image: require("../assets/ejemplo1.png") },
  { id: 2, name: "CORTE DE CABELLO", price: "$6000", image: require("../assets/ejemplo2.png") },
  { id: 3, name: "BAÑO DE KERATINA", price: "$7500", image: require("../assets/ejemplo3.png") },
  { id: 4, name: "ALISADO", price: "$8500", image: require("../assets/corte30.png") },
  { id: 5, name: "HIDRATACIÓN Y NUTRICIÓN", price: "$10000", image: require("../assets/ejemplo5.png") },
  { id: 6, name: "PEINADOS", price: "$7000", image: require("../assets/ejemplo6.png") },
];

// 🪄 Animación al presionar tarjetas
function ServiceCard({ service }) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, { toValue: 1.05, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  };

  return (
    <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut} style={{ padding: 6 }}>
      <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
        <Image source={service.image} style={styles.cardImage} />
        <Text style={styles.cardTitle}>{service.name}</Text>
        <Text style={styles.cardPrice}>{service.price}</Text>
        <TouchableOpacity style={styles.cardButton}>
          <Text style={styles.cardButtonText}>SACAR TURNO</Text>
        </TouchableOpacity>
      </Animated.View>
    </Pressable>
  );
}

export default function Home() {
  const [index, setIndex] = useState(0);
  const { width } = useWindowDimensions();
  const [search, setSearch] = useState("");
  const [services] = useState(servicesSeed);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const numColumns = width > 1000 ? 3 : width > 600 ? 2 : 1;
  const filtered = services.filter((s) =>
    s.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 50 }}>
        {/* HERO */}
        <ImageBackground source={images[index]} style={styles.hero} resizeMode="cover">
          <View style={styles.overlay}>
            <Text style={styles.heroText}>Tu estilo, tu momento, nuestra pasión</Text>
          </View>
        </ImageBackground>

        {/* BUSCADOR */}
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Buscar servicio..."
            placeholderTextColor="rgba(0,0,0,0.6)"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <Text style={styles.sectionTitle}>¿Qué servicios ofrecemos?</Text>

        {/* SERVICIOS */}
        <View style={styles.servicesContainer}>
          {filtered.length === 0 ? (
            <Text style={{ textAlign: "center", width: "100%", marginVertical: 20 }}>
              No se encontraron servicios
            </Text>
          ) : (
            filtered.map((service) => {
              const percent = Math.max(100 / numColumns - 6, 28);
              return (
                <View key={service.id} style={{ width: `${percent}%`, minWidth: 240 }}>
                  <ServiceCard service={service} />
                </View>
              );
            })
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f8f8" },

  hero: { width: "100%", height: 300, justifyContent: "center", alignItems: "center" },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.36)",
    justifyContent: "center",
    alignItems: "center",
  },
  heroText: { fontSize: 28, fontWeight: "700", color: "#fff", textAlign: "center", paddingHorizontal: 20 },

  searchContainer: { marginTop: -30, marginHorizontal: 20, zIndex: 2 },
  searchInput: {
    backgroundColor: "rgba(255,255,255,0.75)",
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 12,
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },

  sectionTitle: { fontSize: 24, fontWeight: "700", textAlign: "center", marginVertical: 20 },
  servicesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    paddingHorizontal: 18,
    gap: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    margin: 12,
    padding: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
  cardImage: { width: "100%", height: 150, borderRadius: 10, resizeMode: "cover" },
  cardTitle: { fontSize: 15, fontWeight: "700", marginTop: 10, textAlign: "center" },
  cardPrice: { fontSize: 13, color: "#555", marginVertical: 8 },
  cardButton: {
    backgroundColor: "#a54bcc",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginTop: 8,
  },
  cardButtonText: { color: "#fff", fontSize: 13, fontWeight: "700" },
});
