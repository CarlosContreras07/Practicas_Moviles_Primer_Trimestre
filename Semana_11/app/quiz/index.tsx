import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { ListaLugares } from "../../model/Lugar";
import { cargarLugares } from "../../service/LugarService";

export default function index() {
  const [listaLugares, setListaLugares] = useState<ListaLugares>([]);
  const { width } = useWindowDimensions();
  const router = useRouter();

  function inicializarListaLugares() {
    cargarLugares()
      .then((lista) => setListaLugares(lista))
      .catch((error) => Alert.alert(error.message));
  }

  useEffect(inicializarListaLugares, []);

  function comenzarJuego(nombreLugar: string) {
    router.push({
      pathname: "/quiz/Pregunta",
      params: { nombreLugar },
    });
  }

  return (
    <View style={styles.contenedor}>
      <FlatList
        data={listaLugares}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              comenzarJuego(`${item.nombre} (${item.ciudad}, ${item.pais})`)
            }
          >
            <Image
              source={{ uri: item.foto }}
              contentFit="cover"
              style={{ width: width / 4, height: width / 4 }}
            ></Image>
          </Pressable>
        )}
        numColumns={4}
      ></FlatList>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
  },
});
