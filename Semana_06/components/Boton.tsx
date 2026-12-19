import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";

type BotonProps = {
  texto: string;
  onPress: () => void;
};

export default function Boton({ texto, onPress }: BotonProps) {
  return (
    <Pressable style={styles.boton} onPress={onPress}>
      <Text style={styles.textoBoton}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    width: "100%",
    backgroundColor: "#007aff",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  botonPulsado: {
    backgroundColor: "#005bbb",
  },
  textoBoton: {
    color: "#ffff",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
});
