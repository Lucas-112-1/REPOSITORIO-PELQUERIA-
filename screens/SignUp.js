import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Modal,
} from "react-native";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import { auth, db } from "../src/config/firebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function SignUp({ navigation }) {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showEmptyModal, setShowEmptyModal] = useState(false); // <-- nuevo modal

  const passwordChecks = {
    length: password.length >= 6,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
  };
  const isPasswordValid =
    passwordChecks.length &&
    passwordChecks.uppercase &&
    passwordChecks.lowercase &&
    passwordChecks.number;

  const isEmailValid = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);


  const handleSignUp = async () => {
  if (!name || !surname || !email || !phone || !password || !confirmPassword) {
    setShowEmptyModal(true);
    return;
  }

  if (!isEmailValid) {
    alert("Correo inválido. Ingrese un correo válido (ejemplo@gmail.com)");
    return;
  }

  if (!isPasswordValid) {
    alert(
      "Contraseña inválida. Debe tener al menos 6 caracteres, una mayúscula, una minúscula y un número."
    );
    return;
  }

  // 🔴 Se elimina el alert de contraseñas no coinciden
  if (password !== confirmPassword) {
    // No hace falta mostrar nada, ya se muestra el texto rojo en pantalla
    return;
  }

  try {
    setIsLoading(true);
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await setDoc(doc(db, "users", user.uid), {
      name,
      surname,
      phone,
      email,
      createdAt: new Date(),
    });

    setShowSuccessModal(true);
  } catch (error) {
    alert("Error: " + (error.message || "Revise los datos e intente de nuevo."));
  } finally {
    setIsLoading(false);
  }
};

  return (
    <ImageBackground source={require("../assets/fondo.png")} style={styles.background}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View style={styles.overlay}>
            <View style={styles.card}>
              <Text style={styles.title}>Registrarse</Text>

              <Text style={styles.label}>Ingrese su nombre:</Text>
              <View style={styles.inputContainer}>
                <FontAwesome name="user" size={18} color="#7B1FA2" />
                <TextInput
                  style={styles.input}
                  placeholder="Nombre/s"
                  value={name}
                  onChangeText={(text) => {
                    const cleanText = text.replace(/[^a-zA-ZÁÉÍÓÚáéíóúñÑ\s]/g, ""); // ← bloquea números y símbolos
                    setName(cleanText);
                  }}
                />
              </View>

              <Text style={styles.label}>Ingrese su apellido:</Text>
              <View style={styles.inputContainer}>
                <FontAwesome name="user-o" size={18} color="#7B1FA2" />
                <TextInput
                  style={styles.input}
                  placeholder="Apellido/s"
                  value={surname}
                  onChangeText={(text) => {
                    const cleanText = text.replace(/[^a-zA-ZÁÉÍÓÚáéíóúñÑ\s]/g, ""); // ← bloquea números y símbolos
                    setSurname(cleanText);
                  }}
                />
              </View>

              <Text style={styles.label}>Ingrese su teléfono:</Text>
              <View style={styles.inputContainer}>
                <FontAwesome name="phone" size={18} color="#7B1FA2" />
              <TextInput
                style={styles.input}
                placeholder="Teléfono"
                keyboardType="numeric"
                value={phone}
                onChangeText={(text) => {
                  const cleanNumber = text.replace(/[^0-9]/g, ""); // ← bloquea letras y símbolos
                  setPhone(cleanNumber);
                }}
              />
              </View>

              <Text style={styles.label}>Ingrese su correo electrónico:</Text>
              <View style={styles.inputContainer}>
                <FontAwesome name="envelope" size={18} color="#7B1FA2" />
                <TextInput
                  style={styles.input}
                  placeholder="Correo electrónico"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
              {email.length > 0 && !isEmailValid && (
                <Text style={styles.error}>Ingrese un correo válido (ejemplo@gmail.com)</Text>
              )}

              <Text style={styles.label}>Ingrese su contraseña:</Text>
              <View style={styles.inputContainer}>
                <FontAwesome name="lock" size={18} color="#7B1FA2" />
                <TextInput
                  style={styles.input}
                  placeholder="Contraseña"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons
                    name={showPassword ? "eye-off" : "eye"}
                    size={20}
                    color="#7B1FA2"
                    style={styles.iconRight}
                  />
                </TouchableOpacity>
              </View>

              {password.length > 0 && (
                <View style={styles.checkContainer}>
                  <CheckItem label="Mínimo 6 caracteres" valid={passwordChecks.length} />
                  <CheckItem label="Una letra mayúscula" valid={passwordChecks.uppercase} />
                  <CheckItem label="Una letra minúscula" valid={passwordChecks.lowercase} />
                  <CheckItem label="Un número" valid={passwordChecks.number} />
                </View>
              )}

              <Text style={styles.label}>Confirme su contraseña:</Text>
              <View style={styles.inputContainer}>
                <FontAwesome name="lock" size={18} color="#7B1FA2" />
                <TextInput
                  style={styles.input}
                  placeholder="Confirmar contraseña"
                  secureTextEntry={!showConfirmPassword}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />
                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <Ionicons
                    name={showConfirmPassword ? "eye-off" : "eye"}
                    size={20}
                    color="#7B1FA2"
                    style={styles.iconRight}
                  />
                </TouchableOpacity>
              </View>
              {confirmPassword.length > 0 && password !== confirmPassword && (
                <Text style={styles.error}>Las contraseñas no coinciden.</Text>
              )}

              <TouchableOpacity
                style={[styles.button, isLoading && styles.buttonDisabled]}
                onPress={handleSignUp}
              >
                <Text style={styles.buttonText}>
                  {isLoading ? "Creando cuenta..." : "Crear Cuenta"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text style={styles.link}>
                  ¿Ya tenés una cuenta? <Text style={{ fontWeight: "bold" }}>Inicia sesión</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Modal de campos vacíos */}
      <Modal transparent visible={showEmptyModal} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>⚠️ Campos Vacíos</Text>
            <Text style={styles.modalText}>Todos los campos son obligatorios.</Text>
            <TouchableOpacity
              style={[styles.button, { alignSelf: "center", marginTop: 10 }]}
              onPress={() => setShowEmptyModal(false)}
            >
              <Text style={styles.buttonText}>Entendido</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal de éxito */}
      <Modal transparent visible={showSuccessModal} animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => {
            setShowSuccessModal(false);
            navigation.replace("Login");
          }}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>¡Cuenta creada con éxito! 🎉</Text>
            <Text style={styles.modalText}>Tu cuenta fue creada correctamente. ¡Bienvenido!</Text>
          </View>
        </TouchableOpacity>
      </Modal>
    </ImageBackground>
  );
}

function CheckItem({ label, valid }) {
  return (
    <View style={styles.checkItem}>
      <Ionicons
        name={valid ? "checkmark-circle" : "close-circle"}
        size={16}
        color={valid ? "green" : "gray"}
      />
      <Text style={[styles.checkLabel, { color: valid ? "green" : "#666" }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width: "100%", height: "100%" },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.0)",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 30,
  },
  card: {
    width: "90%",
    maxWidth: 420,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 20,
    elevation: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 18,
    color: "#4B1248",
  },
  label: { fontSize: 13, marginBottom: 6, color: "#333" },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginBottom: 10,
    paddingHorizontal: 10,
    backgroundColor: "#fafafa",
  },
  input: { flex: 1, paddingVertical: 10, paddingHorizontal: 6 },
  iconRight: { marginLeft: 8 },
  checkContainer: { marginTop: 6, marginBottom: 10 },
  checkItem: { flexDirection: "row", alignItems: "center", marginVertical: 4 },
  checkLabel: { marginLeft: 8, fontSize: 13 },
  error: { color: "red", fontSize: 12, marginBottom: 8, marginLeft: 4 },
  button: {
    backgroundColor: "#7B1FA2",
    paddingVertical: 12,
    paddingHorizontal: 70,
    borderRadius: 25,
    alignSelf: "center",
    marginTop: 10,
  },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: "#fff", fontSize: 15, fontWeight: "700" },
  link: { textAlign: "center", color: "#7B1FA2", fontSize: 14, marginTop: 8 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCard: {
    width: "70%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#771f73ff",
    textAlign: "center",
    marginBottom: 10,
  },
  modalText: { fontSize: 14, textAlign: "center", color: "#555555ff" },
});