import { Alert, StyleSheet, View } from "react-native";
import React, { useEffect, useState } from "react";
import { Button, IconButton, Text } from "react-native-paper";
import { Image } from "expo-image";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { GlobalStyles } from "../../../styles/GlobalStyles";
import { LugarCompleto } from "../../../model/Lugar";
import {
  borrarLugar,
  cargarLugarCompleto,
} from "../../../service/LugarService";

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
      pathname: "/lugares/EditorLugar",
      params: { lugar: lugarSerializado },
    });
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerTitle: () => (
            <View>
              <Text style={styles.titulo}>
                {lugar === undefined ? "" : lugar.nombre}
              </Text>
              <Text style={styles.subtitulo}>
                {lugar === undefined ? "" : `${lugar.ciudad}, ${lugar.pais}`}
              </Text>
            </View>
          ),
          headerRight: () => (
            <View style={styles.fila}>
              <IconButton
                icon="delete"
                iconColor="white"
                size={24}
                onPress={botonBorrarPulsado}
              ></IconButton>
              <IconButton
                icon="pencil"
                iconColor="white"
                size={24}
                onPress={botonEditarPulsado}
              ></IconButton>
            </View>
          ),
        }}
      ></Stack.Screen>
      <View style={GlobalStyles.contenedor}>
        {lugar !== undefined && (
          <View>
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
            </View>
          </View>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  titulo: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  subtitulo: {
    color: "#E3F2FD",
    fontSize: 12,
  },
  fila: {
    flexDirection: "row",
  },
  contenido: {
    gap: 20,
  },
});
