import { View } from "react-native";
import React, { useEffect, useState } from "react";
import { MD3Theme, PaperProvider } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AppRadio from "./components/AppRadio";
import { temaClaro } from "./themes/TemaClaro";
import { temaOscuro } from "./themes/TemaOscuro";

export default function App() {
  const [tema, setTema] = useState<MD3Theme | undefined>(undefined);

  function cargarTemaInicial() {
    AsyncStorage.getItem("tema").then((valor) => {
      if (valor === null) {
        setTema(temaClaro);
      } else if (valor === "claro") {
        setTema(temaClaro);
      } else if (valor === "oscuro") {
        setTema(temaOscuro);
      }
    });
  }

  useEffect(cargarTemaInicial, []);

  return tema === undefined ? (
    <View></View>
  ) : (
    <PaperProvider theme={tema}>
      <AppRadio tema={tema} setTema={setTema}></AppRadio>
    </PaperProvider>
  );
}
