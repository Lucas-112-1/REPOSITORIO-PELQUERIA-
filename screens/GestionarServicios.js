import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, Image, StyleSheet, Alert, ScrollView } from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function GestionarServicios() {
  const [servicios, setServicios] = useState([]);
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [imagen, setImagen] = useState(null);
  const [editIndex, setEditIndex] = useState(null);

  // Elegir imagen desde galería
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setImagen(result.assets[0].uri);
    }
  };

  // Agregar o actualizar servicio
  const agregarServicio = () => {
    if (!nombre.trim() || !precio.trim() || !imagen) {
      Alert.alert("Error", "Completa nombre, precio y selecciona una imagen");
      return;
    }

    const nuevoServicio = { nombre, precio, imagen };

    if (editIndex !== null) {
      let copy = [...servicios];
      copy[editIndex] = nuevoServicio;
      setServicios(copy);
      setEditIndex(null);
    } else {
      setServicios([...servicios, nuevoServicio]);
    }

    setNombre("");
    setPrecio("");
    setImagen(null);
  };

  // Editar servicio
  const editarServicio = (index) => {
    const serv = servicios[index];
    setNombre(serv.nombre);
    setPrecio(serv.precio);
    setImagen(serv.imagen);
    setEditIndex(index);
  };

  // Eliminar servicio
  const eliminarServicio = (index) => {
    Alert.alert(
      "Eliminar Servicio",
      "¿Estás seguro?",
      [
        { text: "Cancelar" },
        {
          text: "Eliminar",
          onPress: () => {
            let copy = [...servicios];
            copy.splice(index, 1);
            setServicios(copy);
          },
          style: "destructive",
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Gestionar Servicios</Text>

      <TextInput
        placeholder="Nombre del servicio"
        value={nombre}
        onChangeText={setNombre}
        style={styles.input}
      />
      <TextInput
        placeholder="Precio"
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
        style={styles.input}
      />

      <TouchableOpacity onPress={pickImage} style={styles.imageButton}>
        <Text style={styles.buttonText}>{imagen ? "Cambiar Imagen" : "Agregar Imagen"}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={agregarServicio} style={styles.button}>
        <Text style={styles.buttonText}>{editIndex !== null ? "Actualizar" : "Agregar"}</Text>
      </TouchableOpacity>

      <FlatList
        data={servicios}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.item}>
            <Image source={{ uri: item.imagen }} style={styles.itemImage} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.itemText}>{item.nombre}</Text>
              <Text style={styles.itemText}>${item.precio}</Text>
            </View>
            <View style={styles.itemButtons}>
              <TouchableOpacity onPress={() => editarServicio(index)} style={styles.editButton}>
                <Text style={styles.buttonText}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => eliminarServicio(index)} style={styles.deleteButton}>
                <Text style={styles.buttonText}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        style={{ marginTop: 10 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#EDE6F7" },
  title: { fontSize: 24, fontWeight: "bold", color: "#4B1248", marginBottom: 20, textAlign: "center" },
  input: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#A54BCC",
  },
  button: {
    backgroundColor: "#A54BCC",
    padding: 10,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: "center",
  },
  imageButton: {
    backgroundColor: "#8E44AD",
    padding: 10,
    borderRadius: 15,
    marginBottom: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3E8FF",
    borderRadius: 15,
    padding: 10,
    marginBottom: 10,
  },
  itemImage: { width: 60, height: 60, borderRadius: 10 },
  itemText: { color: "#4B1248", fontSize: 16 },
  itemButtons: { flexDirection: "row" },
  editButton: {
    backgroundColor: "#8E44AD",
    padding: 5,
    borderRadius: 10,
    marginRight: 5,
  },
  deleteButton: {
    backgroundColor: "#FF4D4D",
    padding: 5,
    borderRadius: 10,
  },
});
