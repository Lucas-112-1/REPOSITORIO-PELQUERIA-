import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Image,
  Modal,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from "react-native";
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../src/config/firebaseConfig";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Estado para modal
  const [modalVisible, setModalVisible] = useState(false);
  const [resetEmail, setResetEmail] = useState("");

  // Mensaje de error
  const [errorMessage, setErrorMessage] = useState("");

  // Login 
const handleLogin = async () => {
  if (!email || !password) {
    setErrorMessage("Por favor complete todos los campos.");
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    setErrorMessage("");
    navigation.navigate("Main");
  } catch (error) {
    console.log("Error de inicio de sesión:", error.code);

    if (error.code === "auth/user-not-found") {
      setErrorMessage("El correo no está registrado.");
    } else if (error.code === "auth/wrong-password") {
      setErrorMessage("Contraseña incorrecta.");
    } else if (error.code === "auth/invalid-email") {
      setErrorMessage("El formato del correo no es válido.");
    } else {
      setErrorMessage("Credenciales inválidas.");
    }
  }
};
  // Restablecer contra
  const handlePasswordReset = async () => {
    if (!resetEmail) {
      Alert.alert("Error", "Por favor ingrese su correo electrónico.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, resetEmail);
      Alert.alert(
        "Correo enviado",
        "Se ha enviado un enlace para restablecer su contraseña. Revise su bandeja de entrada o spam."
      );
      setResetEmail("");
      setModalVisible(false);
    } catch (error) {
      console.log("Error al enviar correo:", error.message);
      if (error.code === "auth/user-not-found") {
        Alert.alert("Error", "No existe ninguna cuenta registrada con ese correo.");
      } else if (error.code === "auth/invalid-email") {
        Alert.alert("Error", "El formato del correo no es válido.");
      } else {
        Alert.alert("Error", "No se pudo enviar el correo. Intente nuevamente.");
      }
    }
  };

  return (
    <ImageBackground
      source={require("../assets/fondo.png")}
      style={styles.background}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
          <View style={styles.overlay}>
            <View style={styles.card}>
              {/* Logo */}
              <Image source={require("../assets/logo.png")} style={styles.logo} />
              <Text style={styles.title}>L'Reina</Text>
              <Text style={styles.subtitle}>Iniciar sesión</Text>

              {/* Label Email */}
              <Text style={styles.label}>Ingrese su correo electrónico:</Text>
              <View style={styles.inputContainer}>
                <Icon name="account-outline" size={22} color="#7B1FA2" />
                <TextInput
                  style={styles.input}
                  placeholder="Correo electrónico"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              {/* Label Password */}
              <Text style={styles.label}>Ingrese su contraseña:</Text>
              <View style={styles.inputContainer}>
                <Icon name="lock-outline" size={22} color="#7B1FA2" />
                <TextInput
                  style={styles.input}
                  placeholder="Contraseña"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Icon
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={22}
                    color="#7B1FA2"
                  />
                </TouchableOpacity>
              </View>

              {/* Error */}
              {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

              {/* Forgot password */}
              <TouchableOpacity onPress={() => setModalVisible(true)}>
                <Text style={styles.forgotPassword}>¿Olvidaste tu contraseña?</Text>
              </TouchableOpacity>

              {/* Botón login */}
              <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Ingresar</Text>
              </TouchableOpacity>

              <View style={styles.separator} />

              {/* Link a registro */}
              <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
                <Text style={styles.link}>
                  ¿No tenés cuenta?{" "}
                  <Text style={{ fontWeight: "bold" }}>Regístrate</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Modal para restablecer contraseña */}
      <Modal
        transparent
        animationType="fade"
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Restablecer Contraseña</Text>
            <Text style={styles.modalText}>
              Ingrese el email asociado a su cuenta. Se enviará un enlace para
              restablecer la contraseña.
            </Text>

            {/* Input con icono */}
            <View style={styles.inputContainer}>
              <Icon name="email-outline" size={22} color="#7B1FA2" />
              <TextInput
                style={styles.input}
                placeholder="Correo electrónico"
                value={resetEmail}
                onChangeText={setResetEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

        {/* Validación de correo */}
          {resetEmail.length > 0 && !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[cC][oO][mM]$/.test(resetEmail) && (
            <Text style={styles.errorText}>Ingrese un correo válido.</Text>
          )}

        {/* Botón de envío real */}
          <TouchableOpacity
            style={[
               styles.button,
              {
                backgroundColor:
                  resetEmail.length > 0 &&
                  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[cC][oO][mM]$/.test(resetEmail)
                    ? "#9f2fd3ff"
                    : "#b57fd6", 
                opacity:
                  resetEmail.length > 0 &&/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[cC][oO][mM]$/.test(resetEmail) ? 1: 0.6,
          },
        ]}
        onPress={handlePasswordReset}
        disabled={
          !(
            resetEmail.length > 0 &&
            /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[cC][oO][mM]$/.test(resetEmail)
          )
        }
      >
        <Text style={styles.buttonText}>Restablecer</Text>
      </TouchableOpacity>

            {/* Cancelar */}
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.0)", 
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  card: { width: "90%", maxWidth: 400, backgroundColor: "#fff", borderRadius: 15, padding: 20, elevation: 8 },
  logo: { width: 90, height: 90, resizeMode: "contain", alignSelf: "center", marginBottom: 8, borderRadius: 80 },
  title: { fontSize: 35, textAlign: "center", fontFamily: "DancingScript_700Bold", color: "#4B1248" },
  subtitle: { fontSize: 25, textAlign: "center", marginBottom: 30, color: "#333", marginTop: 22 },
  label: { fontSize: 14, marginBottom: 4, color: "#333" },
  inputContainer: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#ccc", borderRadius: 25, marginBottom: 15, paddingHorizontal: 10, backgroundColor: "#f9f9f9" },
  input: { flex: 1, padding: 10 },
  errorText: { color: "red", fontSize: 13, marginBottom: 8 },
  forgotPassword: { color: "#1976D2", textAlign: "right", fontSize: 14, marginBottom: 15 },
  button: {
    backgroundColor: "#7B1FA2",
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 25,
    alignSelf: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  separator: { height: 1, backgroundColor: "#ccc", marginVertical: 15 },
  link: { textAlign: "center", color: "#7B1FA2", fontSize: 16 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
  modalCard: { width: "85%",maxWidth: 350, backgroundColor: "#fff", borderRadius: 15, padding: 20, elevation: 10 },
  modalTitle: { fontSize: 22, fontWeight: "bold", color: "#771f73ff", textAlign: "center", marginBottom: 10 },
  modalText: { fontSize: 14, textAlign: "center", marginBottom: 20, color: "#555555ff" },
  cancelText: { textAlign: "center", color: "#771f73ff", marginTop: 10, fontSize: 14, fontWeight: "bold" },
});
