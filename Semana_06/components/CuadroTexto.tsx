import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { TextInput } from "react-native-paper";

type Icono = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

type CuadroTextoProps = {
  icono: Icono;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
};

export default function CuadroTexto({
  icono,
  placeholder,
  value,
  onChangeText,
}: CuadroTextoProps) {
  return (
    <View style={styles.contenedorCuadroTexto}>
      <MaterialCommunityIcons
        name={icono}
        style={{ fontSize: 24, color: "#1f2937" }}
      ></MaterialCommunityIcons>
      <TextInput
        style={styles.interiorCuadroTexto}
        placeholder={placeholder}
        onChangeText={onChangeText}
        value={value}
      ></TextInput>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedorCuadroTexto: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
  },

  interiorCuadroTexto: {
    color: "#f12937",
    marginLeft: 16,
  },
});
