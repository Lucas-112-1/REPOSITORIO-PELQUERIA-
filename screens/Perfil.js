import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { auth, db, storage } from "../src/config/firebaseConfig";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import * as ImagePicker from "expo-image-picker";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function Perfil() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const [photo, setPhoto] = useState(null);
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [phone, setPhone] = useState("");

  // 🔔 Estado para el alert personalizado
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertData, setAlertData] = useState({ title: "", message: "" });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const user = auth.currentUser;
        if (!user) {
          setLoading(false);
          return;
        }

        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setUserData(data);
          setPhoto(data.photoURL || null);
          setName(data.name);
          setSurname(data.surname);
          setPhone(data.phone);
        }
      } catch (error) {
        console.log("Error al cargar datos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (!result.canceled) {
        const uri = result.assets[0].uri;

        const response = await fetch(uri);
        const blob = await response.blob();

        const user = auth.currentUser;
        if (!user) return;

        const storageRef = ref(storage, `profilePhotos/${user.uid}.jpg`);
        await uploadBytes(storageRef, blob);

        const downloadURL = await getDownloadURL(storageRef);
        setPhoto(downloadURL);

        const docRef = doc(db, "users", user.uid);
        await updateDoc(docRef, { photoURL: downloadURL });

        setAlertData({
          title: "¡Foto actualizada!",
          message: "Tu foto de perfil se ha guardado correctamente ✅",
        });
        setAlertVisible(true);
      }
    } catch (error) {
      console.log("Error al subir la foto:", error);
      setAlertData({
        title: "Error",
        message: "No se pudo actualizar la foto",
      });
      setAlertVisible(true);
    }
  };

  const handleSave = async () => {
    try {
      const user = auth.currentUser;
      if (!user) return;

      const docRef = doc(db, "users", user.uid);
      await updateDoc(docRef, {
        name,
        surname,
        phone,
      });

      setUserData({ ...userData, name, surname, phone, photoURL: photo });
      setEditing(false);

      setAlertData({
        title: "Los datos han sido guardados con éxito!",
      });
      setAlertVisible(true);
    } catch (error) {
      console.log("Error al actualizar:", error);
      setAlertData({
        title: "Error",
        message: "No se pudieron actualizar los datos",
      });
      setAlertVisible(true);
    }
  };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#4B1248" />
      </View>
    );
  }

  if (!userData) {
    return (
      <View style={styles.loaderContainer}>
        <Text>No se pudieron cargar datos</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#f8f8f8" }}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <TouchableOpacity onPress={pickImage}>
            {photo ? (
              <Image source={{ uri: photo }} style={styles.profileImage} />
            ) : (
              <Ionicons
                name="person-circle"
                size={100}
                color="#4B1248"
                style={styles.userIcon}
              />
            )}
          </TouchableOpacity>

          <Text style={styles.title}>Mi Perfil</Text>

          <View style={styles.infoBox}>
            <Text style={styles.label}>Nombre</Text>
            {editing ? (
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
              />
            ) : (
              <Text style={styles.value}>{userData.name}</Text>
            )}
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.label}>Apellido</Text>
            {editing ? (
              <TextInput
                style={styles.input}
                value={surname}
                onChangeText={setSurname}
              />
            ) : (
              <Text style={styles.value}>{userData.surname}</Text>
            )}
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{userData.email}</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.label}>Teléfono</Text>
            {editing ? (
              <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            ) : (
              <Text style={styles.value}>{userData.phone}</Text>
            )}
          </View>

          <TouchableOpacity
            style={editing ? styles.saveButton : styles.editButton}
            onPress={editing ? handleSave : () => setEditing(true)}
          >
            <Text style={styles.buttonText}>
              {editing ? "Guardar Cambios" : "Editar Perfil"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* modal Alert */}
      <Modal visible={alertVisible} transparent animationType="fade">
        <View style={styles.alertOverlay}>
          <View style={styles.alertBox}>
            <Ionicons name="checkmark-circle" size={60} color="#7B1FA2" />
            <Text style={styles.alertTitle}>{alertData.title}</Text>
            <Text style={styles.alertMessage}>{alertData.message}</Text>
            <TouchableOpacity
              style={styles.alertButton}
              onPress={() => setAlertVisible(false)}
            >
              <Text style={styles.alertButtonText}>Aceptar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  card: {
    width: "90%",
    maxWidth: 420,
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 25,
    elevation: 8,
    alignItems: "center",
  },
  userIcon: {
    marginBottom: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#A54BCC",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#4B1248",
    textAlign: "center",
    marginBottom: 25,
  },
  infoBox: {
    width: "100%",
    marginBottom: 15,
    borderBottomWidth: 1,
    borderColor: "#ddd",
    paddingBottom: 8,
  },
  label: {
    fontSize: 15,
    color: "#7B1FA2",
    fontWeight: "bold",
  },
  value: {
    fontSize: 16,
    color: "#333",
  },
  input: {
    fontSize: 16,
    color: "#333",
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderColor: "#A54BCC",
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  editButton: {
    backgroundColor: "#A54BCC",
    padding: 12,
    borderRadius: 15,
    marginTop: 20,
    width: "80%",
    alignItems: "center",
  },
  saveButton: {
    backgroundColor: "#7B1FA2",
    padding: 12,
    borderRadius: 15,
    marginTop: 20,
    width: "80%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  // Alert personalizado
  alertOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  alertBox: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    elevation: 10,
  },
  alertTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#4B1248",
    marginTop: 10,
    textAlign: "center",
  },
  alertMessage: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    marginVertical: 10,
  },
  alertButton: {
    backgroundColor: "#A54BCC",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 12,
    marginTop: 10,
  },
  alertButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});