import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";
import {
  TouchableOpacity,
  Text,
  View,
  Image,
  StyleSheet,
} from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../src/config/firebaseConfig";

// Pantallas
import Login from "../screens/Login";
import SignUp from "../screens/SignUp";
import Home from "../screens/Servicios";
import Perfil from "../screens/Perfil";
import EditarPerfil from "../screens/EditarPerfil";
import Dashboard from "../screens/Dashboard";
import StatsScreen from "../screens/StatsScreen";
import GestionarServicios from "../screens/GestionarServicios";
import Empleados from "../screens/Empleados";
import Ubicacion from "../screens/Ubicacion";

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

// ===============================
//  Drawer personalizado con logo
// ===============================
function CustomDrawerContent(props) {
  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.header}>
        <Image
          source={require("../assets/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
}

// Stack interno solo para el perfil
function PerfilStack() {
  const StackPerfil = createStackNavigator();

  return (
    <StackPerfil.Navigator>
      <StackPerfil.Screen
        name="Perfil"
        component={Perfil}
        options={{ headerShown: false }}
      />
      <StackPerfil.Screen
        name="EditarPerfil"
        component={EditarPerfil}
        options={{
          title: "Editar Perfil",
          headerStyle: { backgroundColor: "#A54BCC" },
          headerTintColor: "#fff",
          headerTitleAlign: "center",
        }}
      />
    </StackPerfil.Navigator>
  );
}

// Drawer principal (menú hamburguesa)
function DrawerScreens({ navigation }) {
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation.replace("Login");
    } catch (error) {
      alert("Error al cerrar sesión: " + error.message);
    }
  };

  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      initialRouteName="Dashboard"
      screenOptions={{
        headerStyle: { backgroundColor: "#E9D3F7" },
        headerTintColor: "#4B1248",
        drawerActiveTintColor: "#A54BCC",
        drawerLabelStyle: { fontSize: 16 },
      }}
    >
      {/* Dashboard */}
      <Drawer.Screen
        name="Dashboard"
        component={Dashboard}
        options={{
          title: "Inicio",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="analytics-outline" size={size} color={color} />
          ),
        }}
      />

      {/* StatsScreen (oculto) */}
      <Drawer.Screen
        name="StatsScreen"
        component={StatsScreen}
        options={{ drawerItemStyle: { height: 0 } }}
      />

      {/* Gestionar Servicios */}
      <Drawer.Screen
        name="Gestionar Servicios"
        component={GestionarServicios}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="cut-outline" size={size} color={color} />
          ),
        }}
      />

      {/* Empleados */}
      <Drawer.Screen
        name="Empleados"
        component={Empleados}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="people-outline" size={size} color={color} />
          ),
        }}
      />

      {/* Ubicación */}
      <Drawer.Screen
        name="Ubicacion"
        component={Ubicacion}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="location-outline" size={size} color={color} />
          ),
        }}
      />

      {/* Servicios */}
      <Drawer.Screen
        name="Servicios"
        component={Home}
        options={{
          title: "Servicios",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="cut-outline" size={size} color={color} />
          ),
        }}
      />

      {/* Mi Cuenta (stack con perfil y editar perfil) */}
      <Drawer.Screen
        name="Mi Cuenta"
        component={PerfilStack}
        options={{
          title: "Mi Cuenta",
          drawerIcon: ({ color, size }) => (
            <Ionicons
              name="person-circle-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* Cerrar sesión */}
      <Drawer.Screen
        name="Cerrar sesión"
        component={View}
        options={{
          drawerLabel: () => (
            <TouchableOpacity
              onPress={handleLogout}
              style={{
                paddingVertical: 8,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Ionicons
                name="log-out-outline"
                size={22}
                color="#A54BCC"
                style={{ marginRight: 10 }}
              />
              <Text
                style={{
                  color: "#A54BCC",
                  fontSize: 16,
                  fontWeight: "600",
                }}
              >
                Cerrar sesión
              </Text>
            </TouchableOpacity>
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

// Estilos
const styles = StyleSheet.create({
  header: {
    height: 150,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 45,
  },
});

// Stack principal
export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SignUp"
          component={SignUp}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Main"
          component={DrawerScreens}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
