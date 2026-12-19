import {
  FlatList,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React from "react";
import FotoAlojamiento from "./FotoAlojamiento";

type GaleriaAlojamientosProps = {
  fotos: Array<ImageSourcePropType>;
};

export default function GaleriaAlojamientos({
  fotos,
}: GaleriaAlojamientosProps) {
  return (
    <View>
      <FlatList
        data={fotos}
        renderItem={({ item }) => <FotoAlojamiento foto={item} />}
        keyExtractor={(item) => fotos.indexOf(item).toString()}
        scrollEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
