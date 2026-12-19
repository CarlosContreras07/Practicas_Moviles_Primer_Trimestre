import { Alert, FlatList, StyleSheet, View } from "react-native";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Icon, Text } from "react-native-paper";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import ProductoCard from "@/components/ProductoCard";
import { useTema } from "@/hooks/useTema";
import { Producto, Productos } from "@/model/Producto";
import ProductosService from "@/service/ProductosService";

type ResultadosParams = {
  nombre: string;
};

export default function resultados() {
  const { nombre } = useLocalSearchParams<ResultadosParams>();
  const [productos, setProductos] = useState<Productos | undefined>(undefined);
  const router = useRouter();
  const tema = useTema();

  function accionCargarProductos() {
    ProductosService.consultarPorNombre(nombre)
      .then((lista) => setProductos(lista))
      .catch((error) => Alert.alert(error.message));
  }

  useEffect(accionCargarProductos, []);

  function accionVerDetalle(producto: Producto) {
    router.push(`/tienda/inicio/detalle/${producto.id}`);
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: `Resultados de "${nombre}"`,
        }}
      ></Stack.Screen>
      <View
        style={[styles.contenedor, { backgroundColor: tema.colors.background }]}
      >
        {productos === undefined ? (
          <View style={styles.centrado}>
            <ActivityIndicator
              size="large"
              color={tema.colors.primary}
            ></ActivityIndicator>
          </View>
        ) : (
          <FlatList
            data={productos}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ProductoCard
                producto={item}
                onPress={accionVerDetalle}
              ></ProductoCard>
            )}
            contentContainerStyle={styles.lista}
            ListEmptyComponent={
              <View style={styles.centrado}>
                <Icon source="magnify-close" size={64}></Icon>
                <Text variant="titleMedium">No se encontraron productos</Text>
              </View>
            }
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
  centrado: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  lista: {
    flexGrow: 1,
  },
});
