import { StyleSheet, View } from "react-native";
import React from "react";
import { Calificacion } from "../model/model";
import { IconButton, Surface, Text } from "react-native-paper";

type VisorCalificacionProps = {
  calificacion: Calificacion;
  onPressSubirNota: () => void;
  onPressBajarNota: () => void;
  onPressBorrarAsignatura: () => void;
};

export default function VisorCalificacion({
  calificacion,
  onPressSubirNota,
  onPressBajarNota,
  onPressBorrarAsignatura,
}: VisorCalificacionProps) {
  return (
    <Surface style={styles.container} elevation={1}>
      <View style={styles.izq}>
        <IconButton
          icon="delete"
          size={24}
          iconColor="gray"
          onPress={onPressBorrarAsignatura}
        />
        <Text variant="titleMedium">{calificacion.asignatura}</Text>
      </View>

      <View style={styles.der}>
        <IconButton
          icon="minus"
          size={24}
          iconColor="white"
          containerColor="#D32F2F"
          onPress={onPressBajarNota}
        />
        <Text variant="headlineMedium" style={styles.notaTexto}>
          {calificacion.nota}
        </Text>
        <IconButton
          icon="plus"
          size={24}
          iconColor="white"
          containerColor="#2E7D32"
          onPress={onPressSubirNota}
        />
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#E9EEF3",
    marginVertical: 6,
    borderRadius: 8,
    paddingHorizontal: 4,
  },
  izq: {
    flexDirection: "row",
    alignItems: "center",
  },
  der: {
    flexDirection: "row",
    alignItems: "center",
  },
  notaTexto: {
    fontSize: 25,
    fontWeight: "bold",
    marginHorizontal: 6,
  },
});
