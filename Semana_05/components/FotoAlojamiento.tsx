import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";

type FotoAlojamientoProps = {
  foto: ImageSourcePropType;
};

export default function FotoAlojamiento({ foto }: FotoAlojamientoProps) {
  return (
    <View>
      <Image source={foto} style={styles.estiloImagen}></Image>
    </View>
  );
}

const styles = StyleSheet.create({
  estiloImagen: {
    width: "100%",
    aspectRatio: 1,
    marginVertical: 5,
    marginHorizontal: 5,
  },
});
