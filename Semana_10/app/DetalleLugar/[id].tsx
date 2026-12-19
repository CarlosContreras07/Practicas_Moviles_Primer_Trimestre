import { Alert, StyleSheet, View } from "react-native";
import React, { useEffect, useState } from "react";
import { Button, IconButton, Text } from "react-native-paper";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { GlobalStyles } from "../../styles/GlobalStyles";
import { LugarCompleto } from "../../model/Lugar";
import { borrarLugar, cargarLugarCompleto } from "../../service/LugarService";

type DetalleLugarParams = {
  id: string;
};

export default function DetalleLugar() {
  const { id } = useLocalSearchParams<DetalleLugarParams>();
  console.log(id);
  const [lugar, setLugar] = useState<LugarCompleto | undefined>(undefined);
  const router = useRouter();

  function inicializarLugarCompleto() {
    cargarLugarCompleto(id)
      .then((l) => setLugar(l))
      .catch((error) => Alert.alert(error.message));
  }

  useEffect(inicializarLugarCompleto, []);

  function botonBorrarPulsado() {
    Alert.alert(
      "Se va a borrar el lugar. ¿Desea continuar?",
      "El lugar eliminado no podrá ser recuperado",
      [
        { text: "Cancelar" },
        {
          text: "Aceptar",
          onPress: () => {
            borrarLugar(id)
              .then(() => router.back())
              .catch((error) => Alert.alert(error.message));
          },
        },
      ],
    );
  }

  function botonEditarPulsado() {
    const lugarSerializado = JSON.stringify(lugar);
    router.push({
      pathname: "/EditorLugar",
      params: { lugar: lugarSerializado },
    });
  }

  return (
    <View style={GlobalStyles.contenedor}>
      {lugar !== undefined && (
        <View>
          <Text variant="titleLarge" style={GlobalStyles.titulo}>
            {lugar.nombre}
          </Text>
          <Image
            source={{ uri: lugar.foto }}
            contentFit="cover"
            style={GlobalStyles.imagen}
          ></Image>
          <View style={styles.contenido}>
            <Text variant="bodyMedium">{lugar.descripcion}</Text>
            <Button mode="contained" onPress={() => router.back()}>
              Salir
            </Button>
            <View style={styles.fila}>
              <IconButton
                icon="delete"
                iconColor="white"
                containerColor="#ef4444"
                size={32}
                onPress={botonBorrarPulsado}
              ></IconButton>
              <IconButton
                icon="edit"
                iconColor="white"
                containerColor="#10b981"
                size={32}
                onPress={botonEditarPulsado}
              ></IconButton>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenido: {
    gap: 20,
  },
  fila: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
});
