import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import React from "react";
import { useLocalSearchParams } from "expo-router";

type PreguntaParams = {
  nombreLugar: string;
};

export default function Pregunta() {
  const { width } = useWindowDimensions();
  const nombreLugar = getNombreLugar();
  console.log(nombreLugar);

  function getNombreLugar(): string {
    const { nombreLugar } = useLocalSearchParams<PreguntaParams>();
    return nombreLugar;
  }

  return (
    <View>
      <Text>{nombreLugar}</Text>
    </View>
  );
}

const styles = StyleSheet.create({});
