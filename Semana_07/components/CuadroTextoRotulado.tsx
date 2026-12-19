import { Pressable, StyleSheet, View } from "react-native";
import React from "react";
import { Text, TextInput } from "react-native-paper";

type CuadroTextoRotuladoProps = {
  rotulo: string;
  placeholder: string;
  value?: string;
  onChangeText?: (text: string) => void;
};

export default function CuadroTextoRotulado({
  rotulo,
  placeholder,
  value,
  onChangeText,
}: CuadroTextoRotuladoProps) {
  return (
    <View>
      <Text style={styles.rotulo} variant="titleSmall">
        {rotulo}
      </Text>

      <TextInput
        mode="outlined"
        style={styles.cuadroTexto}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  rotulo: {
    fontWeight: "bold",
    color: "black",
    marginBottom: 6,
  },
  cuadroTexto: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
});
