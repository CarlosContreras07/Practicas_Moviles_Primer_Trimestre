import { FlatList, StyleSheet } from "react-native";
import React from "react";
import { Avatar, Card, Chip } from "react-native-paper";
import { Emisora } from "../model/Types";

type EmisoraCardProps = {
  emisora: Emisora;
  setEmisora: (emisora: Emisora | undefined) => void;
};

export default function EmisoraCard({ emisora, setEmisora }: EmisoraCardProps) {
  return (
    <Card style={styles.tarjeta} onPress={() => setEmisora(emisora)}>
      <Card.Title
        title={emisora.nombre}
        subtitle={`${emisora.pais} (${emisora.idioma})`}
        left={() => (
          <Avatar.Image
            size={40}
            source={{ uri: emisora.icono }}
          ></Avatar.Image>
        )}
      ></Card.Title>
      <Card.Content>
        <FlatList
          data={emisora.tags}
          keyExtractor={(item) => item}
          renderItem={({ item }) => <Chip style={styles.chip}>{item}</Chip>}
          numColumns={4}
          showsVerticalScrollIndicator={false}
        ></FlatList>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    margin: 6,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
  },
});
