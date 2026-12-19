import { Alert, FlatList, Modal, StyleSheet, View } from "react-native";
import React, { useEffect, useState } from "react";
import {
  IconButton,
  MD3Theme,
  Searchbar,
  Switch,
  Text,
  useTheme,
} from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Emisora, Emisoras } from "../model/Types";
import { consultarEmisoras } from "../repository/RadioRepository";
import { temaClaro } from "../themes/TemaClaro";
import { temaOscuro } from "../themes/TemaOscuro";
import EmisoraCard from "./EmisoraCard";
import Reproductor from "./Reproductor";

type AppRadioProps = {
  tema: MD3Theme;
  setTema: (tema: MD3Theme) => void;
};

export default function AppRadio({ tema, setTema }: AppRadioProps) {
  const { colors } = useTheme();
  const [emisora, setEmisora] = useState<Emisora | undefined>(undefined);
  const [busqueda, setBusqueda] = useState<string>("");
  const [listaEmisoras, setListaEmisoras] = useState<Emisoras>([]);
  const [temaOscuroActivado, setTemaOscuroActivado] = useState<boolean>(
    tema === temaOscuro,
  );

  useEffect(cambiarTema, [temaOscuroActivado]);

  function accionConsultarEmisoras() {
    consultarEmisoras(busqueda)
      .then((lista) => setListaEmisoras(lista))
      .catch((error) => Alert.alert(error.message));
  }

  function cambiarTema() {
    if (temaOscuroActivado) {
      setTema(temaOscuro);
      AsyncStorage.setItem("tema", "oscuro");
    } else {
      setTema(temaClaro);
      AsyncStorage.setItem("tema", "claro");
    }
  }

  return (
    <View style={[styles.contenedor, { backgroundColor: colors.background }]}>
      <Text variant="titleLarge" style={styles.titulo}>
        Radios del Mundo
      </Text>

      <Searchbar
        value={busqueda}
        onChangeText={setBusqueda}
        onSubmitEditing={accionConsultarEmisoras}
        onIconPress={accionConsultarEmisoras}
      ></Searchbar>

      <FlatList
        data={listaEmisoras}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EmisoraCard emisora={item} setEmisora={setEmisora}></EmisoraCard>
        )}
      ></FlatList>

      <View style={styles.filaTema}>
        <IconButton
          icon="weather-sunny"
          size={20}
          disabled={temaOscuroActivado}
        ></IconButton>
        <Switch
          value={temaOscuroActivado}
          onValueChange={setTemaOscuroActivado}
        ></Switch>
        <IconButton
          icon="weather-night"
          size={20}
          disabled={!temaOscuroActivado}
        ></IconButton>
      </View>

      {emisora !== undefined && (
        <Modal animationType="slide" transparent={true}>
          <Reproductor emisora={emisora} setEmisora={setEmisora}></Reproductor>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 16,
    gap: 16,
  },
  titulo: {
    textAlign: "center",
  },
  filaTema: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
  },
});
