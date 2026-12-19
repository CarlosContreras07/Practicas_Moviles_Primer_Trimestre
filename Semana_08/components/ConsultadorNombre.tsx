import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";

type ConsultadorNombreProps = {
  onConsultar: (nombre: string) => void;
  bloqueado: boolean;
};

export default function ConsultadorNombre({
  onConsultar,
  bloqueado,
}: ConsultadorNombreProps) {
  const [nombre, setNombre] = useState<string>("");

  return (
    <View style={styles.contenedor}>
      <TextInput
        style={[styles.cuadroTexto, bloqueado && styles.bloqueado]}
        value={nombre}
        onChangeText={setNombre}
        readOnly={bloqueado}
      ></TextInput>

      <Pressable
        style={({ pressed }) => [
          styles.boton,
          pressed && styles.botonPulsado,
          bloqueado && styles.bloqueado,
        ]}
        onPress={() => onConsultar(nombre)}
        disabled={bloqueado}
      >
        <Text style={styles.textoBoton}>Consultar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    padding: 20,
    flexDirection: "row",
    gap: 20,
  },
  cuadroTexto: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderColor: "#D1D5DB",
    borderWidth: 1,
    fontSize: 16,
    color: "#111827",
  },
  boton: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  botonPulsado: {
    backgroundColor: "#1E40AF",
    opacity: 0.85,
  },
  textoBoton: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  bloqueado: {
    opacity: 0.4,
  },
});
