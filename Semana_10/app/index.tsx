import { Alert, FlatList, StyleSheet, View } from "react-native";
import React, { useEffect, useState } from "react";
import { IconButton, Text } from "react-native-paper";
import { Link, useRouter } from "expo-router";
import { GlobalStyles } from "../styles/GlobalStyles";
import { ListaLugares } from "../model/Lugar";
import { cargarLugares } from "../service/LugarService";
import TarjetaLugar from "../components/TarjetaLugar";

export default function index() {
  const [listaLugares, setListaLugares] = useState<ListaLugares>([]);
  const router = useRouter();

  function inicializarListaLugares() {
    cargarLugares()
      .then((lista) => setListaLugares(lista))
      .catch((error) => Alert.alert(error.message));
  }

  useEffect(inicializarListaLugares, []);

  return (
    <View style={GlobalStyles.contenedor}>
      <Text variant="titleLarge" style={GlobalStyles.titulo}>
        Lugares del Mundo
      </Text>
      <FlatList
        data={listaLugares}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Link href={`/DetalleLugar/${item.id}`} style={{ marginBottom: 12 }}>
            <TarjetaLugar lugar={item}></TarjetaLugar>
          </Link>
        )}
      ></FlatList>
      <IconButton
        icon="plus"
        iconColor="white"
        containerColor="#2196F3"
        size={32}
        style={styles.boton}
        onPress={() => router.push("/EditorLugar")}
      ></IconButton>
    </View>
  );
}

const styles = StyleSheet.create({
  boton: {
    position: "absolute",
    backgroundColor: "#2196F3",
    bottom: 20,
    right: 20,
  },
});
