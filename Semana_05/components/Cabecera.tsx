import { ColorSchemeName, Image, StyleSheet, View } from "react-native";
import React from "react";

const IMAGENES = {
  light: require("../assets/granada_light.jpg"),
  dark: require("../assets/granada_dark.jpg"),
};

type CabeceraProps = {
  tema: ColorSchemeName;
};

export default function Cabecera({ tema }: CabeceraProps) {
  const imagen = tema === "light" ? IMAGENES.light : IMAGENES.dark;

  return (
    <View style={styles.contenedor}>
      <Image source={imagen} style={styles.imagen} />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    width: "100%",
    height: 250,
  },
  imagen: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
});
