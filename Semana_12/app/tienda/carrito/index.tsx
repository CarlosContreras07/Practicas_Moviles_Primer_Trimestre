import { FlatList, StyleSheet, View } from "react-native";
import React from "react";
import { Icon, Text } from "react-native-paper";
import { useRouter } from "expo-router";
import CabeceraCarrito from "@/components/CabeceraCarrito";
import ProductoItem from "@/components/ProductoItem";
import { useTema } from "@/hooks/useTema";
import { Producto } from "@/model/Producto";
import { useCarrito } from "@/store/CarritoStore";

export default function index() {
  const { carrito, getPrecioCarrito, borrarProducto } = useCarrito();
  const router = useRouter();
  const tema = useTema();

  function accionVerDetalle(producto: Producto) {
    router.push(`/tienda/carrito/detalle/${producto.id}`);
  }

  return (
    <View
      style={[styles.contenedor, { backgroundColor: tema.colors.background }]}
    >
      <CabeceraCarrito total={getPrecioCarrito()}></CabeceraCarrito>
      <FlatList
        data={carrito.productos}
        keyExtractor={(item, posicion) => item.id + posicion}
        renderItem={({ item }) => (
          <ProductoItem
            producto={item}
            botonDetallePulsado={accionVerDetalle}
            botonQuitarPulsado={(producto) => borrarProducto(producto.id)}
          ></ProductoItem>
        )}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <View style={styles.centrado}>
            <Icon source="cart-off" size={64}></Icon>
            <Text variant="titleMedium">El carrito está vacío</Text>
          </View>
        }
      ></FlatList>
    </View>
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
