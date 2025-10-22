import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Modal,
  KeyboardAvoidingView,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db, auth } from "../src/config/firebaseConfig";
import { Ionicons } from "@expo/vector-icons";

export default function EditarPerfil({ navigation }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [alertType, setAlertType] = useState("success");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const user = auth.currentUser;
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) setUserData(docSnap.data());
      } catch (error) {
        console.error("Error al obtener datos del usuario:", error);
      }
    };
    fetchUserData();
  }, []);

  const handleImagePicker = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) {
      setUserData({ ...userData, photoURL: result.assets[0].uri });
    }
  };

  const handleUpdateProfile = async () => {
    if (
      !userData.name.trim() ||
      !userData.surname.trim() ||
      !userData.phone.trim()
    ) {
      setAlertType("error");
      setModalVisible(true);
      setTimeout(() => setModalVisible(false), 1500);
      return;
    }

    const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/;
    if (!nameRegex.test(userData.name) || !nameRegex.test(userData.surname)) {
      setAlertType("error");
      setModalVisible(true);
      setTimeout(() => setModalVisible(false), 1500);
      return;
    }

    setLoading(true);
    try {
      const user = auth.currentUser;
      const docRef = doc(db, "users", user.uid);
      await updateDoc(docRef, {
        name: userData.name,
        surname: userData.surname,
        phone: userData.phone,
        photoURL: userData.photoURL,
      });

      setAlertType("success");
      setModalVisible(true);
      setTimeout(() => {
        setModalVisible(false);
        navigation.goBack();
      }, 1500);
    } catch (error) {
      console.error("Error al actualizar perfil:", error);
      setAlertType("error");
      setModalVisible(true);
      setTimeout(() => setModalVisible(false), 1500);
    } finally {
      setLoading(false);
    }
  };

  if (!userData) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#A54BCC" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.container}>
            {/* Tarjeta */}
            <View style={styles.card}>
              <View style={styles.imageContainer}>
                <Image
                  source={
                    userData.photoURL
                      ? { uri: userData.photoURL }
                      : require("../assets/logo.png")
                  }
                  style={styles.profileImage}
                />
                <TouchableOpacity
                  style={styles.buttonSmall}
                  onPress={handleImagePicker}
                >
                  <Text style={styles.buttonTextSmall}>Cambiar foto</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.subtitle}>Modifica tu información personal</Text>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Nombre:</Text>
                <TextInput
                  style={styles.input}
                  value={userData.name}
                  onChangeText={(text) => {
                      const onlyLetters = text.replace(/[^A-Za-zÁÉÍÓÚáéíóúñÑ\s]/g, "");
                      setUserData({ ...userData, name: onlyLetters });
                    }}
                  />

                <Text style={styles.label}>Apellido:</Text>
                <TextInput
                  style={styles.input}
                  value={userData.surname}
                  onChangeText={(text) => {
                      const onlyLetters = text.replace(/[^A-Za-zÁÉÍÓÚáéíóúñÑ\s]/g, "");
                      setUserData({ ...userData, surname: onlyLetters });
                    }}
                />

                <Text style={styles.label}>Teléfono:</Text>
                <TextInput
                  style={styles.input}
                  value={userData.phone}
                  keyboardType="phone-pad"
                  onChangeText={(text) =>
                    setUserData({ ...userData, phone: text })
                  }
                />

                <Text style={styles.label}>Correo electrónico</Text>
                <TextInput
                  style={[styles.input, styles.disabledInput]}
                  value={userData.email}
                  editable={false}
                />
              </View>

              <TouchableOpacity
                style={[styles.button, loading && styles.disabledButton]}
                onPress={handleUpdateProfile}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Actualizar perfil</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Modal personalizado */}
          <Modal transparent visible={modalVisible} animationType="fade">
            <View style={styles.modalBackground}>
              <View
                style={[
                  styles.modalContainer,
                  alertType === "error"
                    ? styles.errorModal
                    : styles.successModal,
                ]}
              >
                <Ionicons
                  name={
                    alertType === "error"
                      ? "alert-circle"
                      : "checkmark-circle"
                  }
                  size={50}
                  color={alertType === "error" ? "#F8D210" : "#6EEB83"}
                />
                <Text style={styles.modalText}>
                  {alertType === "error"
                    ? "Completa correctamente todos los campos"
                    : "¡Perfil actualizado correctamente!"}
                </Text>
              </View>
            </View>
          </Modal>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

//  Estilos
const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 15,
  },
  container: {
    flex: 1,
    backgroundColor: "#F3EEF9",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    marginBottom: 15,
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "#A54BCC",
  },
  buttonSmall: {
    backgroundColor: "#A54BCC",
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 8,
  },
  buttonTextSmall: {
    color: "#fff",
    fontWeight: "600",
  },
  inputContainer: {
    width: "100%",
    marginBottom: 15,
  },
  label: {
    fontWeight: "600",
    marginBottom: 5,
    color: "#4B1248",
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 10,
  },
  disabledInput: {
    backgroundColor: "#EDEDED",
  },
  button: {
    backgroundColor: "#A54BCC",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  disabledButton: {
    opacity: 0.7,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 25,
    alignItems: "center",
    width: 260,
  },
  modalText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
    marginTop: 10,
  },
  successModal: {
    borderColor: "#6EEB83",
    borderWidth: 2,
  },
  errorModal: {
    borderColor: "#F8D210",
    borderWidth: 2,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
