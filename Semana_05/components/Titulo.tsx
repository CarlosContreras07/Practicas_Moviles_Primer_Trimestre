import { ColorValue } from "react-native";

import { StyleSheet, Text, View } from "react-native";
import React from "react";

type TituloProps = {
  texto: string;
  Color: ColorValue;
};

export default function Titulo({ texto, Color }: TituloProps) {
  return (
    <View>
      <Text style={[styles.estiloTexto, { color: Color }]}>{texto}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  estiloTexto: {
    fontSize: 24,
    marginVertical: 20,
  },
});
