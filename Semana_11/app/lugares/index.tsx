import { Alert, FlatList, View } from "react-native";
import React, { useEffect, useState } from "react";
import { IconButton } from "react-native-paper";
import { Link, Stack, useRouter } from "expo-router";
import { GlobalStyles } from "../../styles/GlobalStyles";
import { ListaLugares } from "../../model/Lugar";
import { cargarLugares } from "../../service/LugarService";
import TarjetaLugar from "../../components/TarjetaLugar";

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
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <IconButton
              icon="plus"
              iconColor="white"
              size={24}
              onPress={() => router.push("/lugares/EditorLugar")}
            ></IconButton>
          ),
        }}
      ></Stack.Screen>
      <View style={GlobalStyles.contenedor}>
        <FlatList
          data={listaLugares}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Link
              href={`/lugares/DetalleLugar/${item.id}`}
              style={{ marginBottom: 12 }}
            >
              <TarjetaLugar lugar={item}></TarjetaLugar>
            </Link>
          )}
        ></FlatList>
      </View>
    </>
  );
}
