import { FlatList, StyleSheet, View } from "react-native";
import React from "react";
import { Drawer, Text } from "react-native-paper";
import { useTema } from "@/hooks/useTema";
import { getCategorias, getIconoCategoria } from "@/service/ProductosService";

type MenuCategoriasProps = {
  onSelect: (categoria: string) => void;
};

export default function MenuCategorias({ onSelect }: MenuCategoriasProps) {
  const tema = useTema();

  return (
    <View style={styles.contenedor}>
      <FlatList
        data={getCategorias()}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <Drawer.Item
            label={item}
            icon={getIconoCategoria(item)}
            onPress={() => onSelect(item)}
          ></Drawer.Item>
        )}
        ListHeaderComponent={
          <Text
            variant="titleMedium"
            style={[styles.titulo, { color: tema.colors.onSurfaceVariant }]}
          >
            Categorías
          </Text>
        }
      ></FlatList>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    marginTop: 80,
  },
  titulo: {
    marginHorizontal: 28,
    marginBottom: 8,
  },
});
