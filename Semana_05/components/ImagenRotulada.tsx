import {
  ColorValue,
  ImageBackground,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";

type ImagenRotuladaProps = {
  foto: ImageSourcePropType;
  texto: String;
  Color: ColorValue;
};

export default function ImagenRotulada({
  foto,
  texto,
  Color,
}: ImagenRotuladaProps) {
  return (
    <View>
      <ImageBackground style={styles.estiloImagen} source={foto}>
        <Text style={[styles.titulo, { color: Color }]}>{texto}</Text>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  titulo: {
    fontFamily: "BebasNeue",
    fontSize: 48,
    textShadowColor: "#000",
    textShadowOffset: {
      width: 0,
      height: 3,
    },
    textShadowRadius: 4.65,
    elevation: 6,
  },

  estiloImagen: {
    width: "100%",
    height: 200,
    marginVertical: 5,
    alignItems: "center",
    justifyContent: "center",
  },
});
