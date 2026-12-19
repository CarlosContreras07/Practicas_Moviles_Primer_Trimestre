import { Alert, StyleSheet, View } from "react-native";
import React, { useEffect, useState } from "react";
import { Stack, useLocalSearchParams } from "expo-router";
import DetalleProducto from "@/components/DetalleProducto";
import DetalleProductoSkeleton from "@/components/DetalleProductoSkeleton";
import { useTema } from "@/hooks/useTema";
import { ProductoCompleto } from "@/model/Producto";
import ProductosService from "@/service/ProductosService";

type DetalleParams = {
  id: string;
};

export default function detalle() {
  const { id } = useLocalSearchParams<DetalleParams>();
  const [producto, setProducto] = useState<ProductoCompleto | undefined>(
    undefined,
  );
  const tema = useTema();

  function accionCargarProducto() {
    ProductosService.consultarProductoCompleto(id)
      .then((productoCompleto) => setProducto(productoCompleto))
      .catch((error) => Alert.alert(error.message));
  }

  useEffect(accionCargarProducto, []);

  return (
    <>
      <Stack.Screen
        options={{
          title: producto === undefined ? "" : producto.nombre,
        }}
      ></Stack.Screen>
      <View
        style={[styles.contenedor, { backgroundColor: tema.colors.background }]}
      >
        {producto !== undefined ? (
          <DetalleProducto producto={producto}></DetalleProducto>
        ) : (
          <DetalleProductoSkeleton></DetalleProductoSkeleton>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
  },
});
