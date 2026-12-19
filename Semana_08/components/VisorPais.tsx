import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";
import { Pais } from "../model/Pais";

type VisorPaisProps = {
  pais: Pais;
};

export default function VisorPais({ pais }: VisorPaisProps) {
  return (
    <View style={styles.contenedor}>
      <View style={styles.contenedorBandera}>
        <Image
          style={styles.bandera}
          source={{ uri: `https://flagsapi.com/${pais.id}/flat/64.png` }}
        ></Image>
      </View>

      <View>
        <Text style={styles.textoPais}>{pais.nombre}</Text>
        <Text style={styles.textoProbabilidad}>
          Probabilidad: {(pais.probabilidad * 100).toFixed(0)} %
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: "row",
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 10,
    backgroundColor: "white",
  },
  contenedorBandera: {
    width: 64,
    height: 48,
    backgroundColor: "#EEE",
    borderRadius: 4,
    marginRight: 12,
  },
  bandera: {
    width: 64,
    height: 48,
  },
  textoPais: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  textoProbabilidad: {
    fontSize: 14,
    color: "#555",
    marginTop: 2,
  },
});
