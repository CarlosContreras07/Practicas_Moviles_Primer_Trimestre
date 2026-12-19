import {
  Alert,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import React, { useState } from "react";
import { Button, SegmentedButtons } from "react-native-paper";
import { reducirProductoCompleto } from "@/helpers/FuncionesAuxiliares";
import { useTema } from "@/hooks/useTema";
import { ProductoCompleto } from "@/model/Producto";
import { useCarrito } from "@/store/CarritoStore";
import CabeceraProducto from "./CabeceraProducto";
import OpinionCard from "./OpinionCard";
import TablaCaracteristicas from "./TablaCaracteristicas";

type DetalleProductoProps = {
  producto: ProductoCompleto;
};

type PestañaActiva = "caracteristicas" | "opiniones";

export default function DetalleProducto({ producto }: DetalleProductoProps) {
  const [pestañaActiva, setPestañaActiva] =
    useState<PestañaActiva>("caracteristicas");
  const { addProducto } = useCarrito();
  const tema = useTema();

  function accionAñadirProducto() {
    if (producto !== undefined) {
      addProducto(reducirProductoCompleto(producto));
      Alert.alert("Producto añadido al carrito");
    }
  }

  return (
    <View
      style={[styles.contenedor, { backgroundColor: tema.colors.background }]}
    >
      <ScrollView>
        <Image
          source={{ uri: producto.foto }}
          resizeMode="contain"
          style={styles.imagen}
        ></Image>
        <View style={styles.contenido}>
          <CabeceraProducto producto={producto}></CabeceraProducto>
          <SegmentedButtons
            value={pestañaActiva}
            onValueChange={(nuevaPestaña) => setPestañaActiva(nuevaPestaña)}
            style={styles.pestañas}
            buttons={[
              {
                value: "caracteristicas",
                label: "Características",
                icon: "format-list-bulleted",
              },
              {
                value: "opiniones",
                label: `Opiniones (${producto.opiniones.length})`,
                icon: "comment-text-multiple-outline",
              },
            ]}
          ></SegmentedButtons>
          {pestañaActiva === "caracteristicas" ? (
            <TablaCaracteristicas
              caracteristicas={producto.caracteristicas}
            ></TablaCaracteristicas>
          ) : (
            <FlatList
              data={producto.opiniones}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <OpinionCard opinion={item}></OpinionCard>
              )}
              scrollEnabled={false}
              style={styles.opiniones}
            ></FlatList>
          )}
        </View>
      </ScrollView>
      <Button
        mode="contained"
        icon="cart-plus"
        style={styles.boton}
        onPress={accionAñadirProducto}
      >
        Añadir al carrito
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
  },
  imagen: {
    width: "100%",
    height: 200,
    backgroundColor: "white",
  },
  contenido: {
    padding: 16,
  },
  pestañas: {
    marginTop: 8,
  },
  opiniones: {
    marginTop: 10,
  },
  boton: {
    margin: 16,
  },
});
