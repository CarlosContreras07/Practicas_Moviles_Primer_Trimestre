import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";
import { NIVELES_IMC } from "../service/NivelImcService";
import VisorNivel from "./VisorNivel";

type CajaImcProps = {
  idDestacado: number;
};

export default function CajaImc({ idDestacado }: CajaImcProps) {
  return (
    <View>
      <FlatList
        renderItem={({ item }) => (
          <VisorNivel
            seleccionado={item.id === idDestacado}
            nivel={item}
          ></VisorNivel>
        )}
        data={NIVELES_IMC}
        keyExtractor={(item) => item.id.toString()}
        scrollEnabled={false}
      ></FlatList>
    </View>
  );
}

const styles = StyleSheet.create({});
