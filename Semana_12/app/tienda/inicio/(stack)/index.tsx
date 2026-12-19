import { Alert, FlatList, StyleSheet, View } from "react-native";
import React, { useEffect, useState } from "react";
import { Button, IconButton, Searchbar, Text } from "react-native-paper";
import { DrawerActions } from "@react-navigation/native";
import { Stack, useNavigation, useRouter } from "expo-router";
import AnuncioNavidad from "@/components/AnuncioNavidad";
import ProductoCard from "@/components/ProductoCard";
import { ListaProductoSkeleton } from "@/components/ProductoSkeleton";
import { useTema } from "@/hooks/useTema";
import { Producto, Productos } from "@/model/Producto";
import ProductosService from "@/service/ProductosService";

export default function index() {
  const navigation = useNavigation();
  const [texto, setTexto] = useState<string>("");
  const [destacados, setDestacados] = useState<Productos | undefined>(
    undefined,
  );
  const router = useRouter();
  const tema = useTema();

  function accionCargarDestacados() {
    ProductosService.consultarDestacados()
      .then((productos) => setDestacados(productos))
      .catch((error) => Alert.alert(error.message));
  }

  useEffect(accionCargarDestacados, []);

  function accionVerDetalle(producto: Producto) {
    router.push(`/tienda/inicio/detalle/${producto.id}`);
  }

  function accionBuscar() {
    if (texto === "") {
      Alert.alert("Escribe el nombre de un producto");
    } else {
      router.push(`/tienda/inicio/resultados/${texto}`);
    }
  }

  function mostrarDrawer() {
    navigation.dispatch(DrawerActions.openDrawer());
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <IconButton
              icon="menu"
              iconColor="white"
              onPress={mostrarDrawer}
            ></IconButton>
          ),
        }}
      ></Stack.Screen>
      <View
        style={[styles.contenedor, { backgroundColor: tema.colors.background }]}
      >
        <View style={styles.fila}>
          <Searchbar
            placeholder="¿Qué estás buscando?"
            value={texto}
            onChangeText={setTexto}
            style={styles.buscador}
          ></Searchbar>
          <Button mode="contained" onPress={accionBuscar}>
            Buscar
          </Button>
        </View>
        <AnuncioNavidad></AnuncioNavidad>
        <Text variant="headlineSmall" style={styles.titulo}>
          Productos destacados
        </Text>
        {destacados === undefined ? (
          <ListaProductoSkeleton></ListaProductoSkeleton>
        ) : (
          <FlatList
            data={destacados}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ProductoCard
                producto={item}
                onPress={accionVerDetalle}
              ></ProductoCard>
            )}
          ></FlatList>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
  },
  fila: {
    flexDirection: "row",
    alignItems: "center",
    margin: 12,
    gap: 8,
  },
  buscador: {
    flex: 1,
  },
  titulo: {
    marginHorizontal: 12,
    marginVertical: 8,
  },
});
