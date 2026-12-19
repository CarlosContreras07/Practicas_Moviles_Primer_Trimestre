import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  Modal,
} from "react-native";
import React, { useState } from "react";
import { Text } from "react-native-paper";
import CuadroTexto from "./components/CuadroTexto";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Boton from "./components/Boton";
import Resultado from "./components/Resultado";

export default function App() {
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");
  const [imc, setImc] = useState<number>(-1);
  const [modalVisible, setModalVisible] = useState(false);

  function calcularImc() {
    const alturaNum = Number(altura);
    const pesoNum = Number(peso);

    if (alturaNum > 0 && pesoNum > 0) {
      const calculado: number = pesoNum / (alturaNum * alturaNum);
      setImc(calculado);
    } else {
      Alert.alert("Error");
    }
  }

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: "#F0F4F8" }}>
      {imc !== -1 && <Pressable style={styles.overlay} />}
      <View style={styles.contenedor}>
        <Text style={styles.estiloTitulo}>Calculadora IMC</Text>

        <CuadroTexto
          icono="scale-bathroom"
          placeholder="introduce tu peso en kilos"
          value={peso}
          onChangeText={setPeso}
        ></CuadroTexto>
        <CuadroTexto
          icono="human-male-height"
          placeholder="introduce tu altura en metros"
          value={altura}
          onChangeText={setAltura}
        ></CuadroTexto>
        <Boton texto="Calcular IMC" onPress={calcularImc}></Boton>
        {imc !== -1 && (
          <Modal animationType="slide" transparent={true}>
            <Pressable
              style={{ flex: 1 }}
              onPress={() => setImc(-1)}
            ></Pressable>
            <View style={styles.pestaña}>
              <Resultado imc={imc} />
            </View>
          </Modal>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    padding: 20,
    gap: 16,
    backgroundColor: "#f0f4f8",
  },

  estiloTitulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1f2937",
    marginTop: 32,
    marginBottom: 16,
  },
  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 80,
  },

  pestaña: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: "70%",
    padding: 10,
  },
});
