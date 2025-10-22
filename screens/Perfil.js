import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  Image,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { auth, db } from "../src/config/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { useFocusEffect } from "@react-navigation/native";

export default function Perfil({ navigation }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const scale = new Animated.Value(1);

  const fetchUserData = async () => {
    try {
      const user = auth.currentUser;
      if (!user) return;
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) setUserData(docSnap.data());
    } catch (e) {
      console.log("Error cargando perfil:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await auth.signOut();
      navigation.replace("Login");
    } catch (error) {
      console.log("Error cerrando sesión:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchUserData();
    }, [])
  );

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#A54BCC" />
      </View>
    );
  }

  if (!userData) {
    return (
      <View style={styles.loader}>
        <Text>No se pudieron cargar los datos del perfil.</Text>
      </View>
    );
  }

  const handlePressIn = () => {
    Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, { toValue: 1, friction: 3, useNativeDriver: true }).start();
  };

  return (
    <LinearGradient colors={["#f2e4ff", "#ffffff"]} style={styles.gradient}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Tu Perfil</Text>

        {userData.photoURL ? (
          <Image source={{ uri: userData.photoURL }} style={styles.profileImage} />
        ) : (
          <Ionicons name="person-circle-outline" size={110} color="#A54BCC" />
        )}

        <Text style={styles.name}>
          {userData.name} {userData.surname}
        </Text>
        <Text style={styles.role}>Empleado</Text>

        {/* EMAIL */}
        <View style={styles.infoCard}>
          <Ionicons name="mail-outline" size={22} color="#A54BCC" />
          <Text style={styles.infoText}>{userData.email}</Text>
        </View>

        {/* TELÉFONO */}
        <View style={styles.infoCard}>
          <Ionicons name="call-outline" size={22} color="#A54BCC" />
          <Text style={styles.infoText}>{userData.phone || "No registrado"}</Text>
        </View>

        {/* BOTÓN EDITAR PERFIL */}
        <Animated.View style={{ transform: [{ scale }] }}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={() => navigation.navigate("EditarPerfil", { userData })}
          >
            <LinearGradient
              colors={["#A54BCC", "#8E44AD"]}
              start={[0, 0]}
              end={[1, 1]}
              style={styles.editButton}
            >
              <Text style={styles.editText}>Editar Perfil</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* BOTÓN CERRAR SESIÓN */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
          <Ionicons name="log-out-outline" size={20} color="#A54BCC" />
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    paddingVertical: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#7B1FA2",
    marginBottom: 15,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#cba0ff",
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
  },
  role: {
    fontSize: 14,
    color: "gray",
    marginBottom: 20,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f3e8ff",
    width: "85%",
    borderRadius: 12,
    padding: 12,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },
  infoText: {
    marginLeft: 10,
    fontSize: 16,
    color: "#333",
  },
  editButton: {
    marginTop: 25,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
    elevation: 4,
  },
  editText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 25,
    backgroundColor: "#f8e9ff",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  logoutText: {
    color: "#A54BCC",
    fontWeight: "bold",
    marginLeft: 8,
    fontSize: 15,
  },
});
