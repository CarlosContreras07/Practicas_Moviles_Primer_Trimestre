import {
  ColorSchemeName,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import React from "react";
import Cabecera from "./components/Cabecera";
import { TEMA_CLARO } from "./themes/TemaClaro";
import { TEMA_OSCURO } from "./themes/TemaOscuro";
import Titulo from "./components/Titulo";
import GaleriaFotos from "./components/GaleriaFotos";
import { useFonts } from "expo-font";
import GaleriaRutas from "./components/GaleriaRutas";
import GaleriaAlojamientos from "./components/GaleriaAlojamientos";

export default function App() {
  useFonts({
    BebasNeue: require("./assets/BebasNeue-Regular.ttf"),
  });
  const colorTema: ColorSchemeName = useColorScheme();
  const temaActivo = colorTema === "light" ? TEMA_CLARO : TEMA_OSCURO;
  const LISTA_ACTIVIDADES = [
    require("./assets/actividad1.jpg"),
    require("./assets/actividad2.jpg"),
    require("./assets/actividad3.jpg"),
    require("./assets/actividad4.jpg"),
    require("./assets/actividad5.jpg"),
  ];
  const LISTA_ALOJAMIENTOS = [
    require("./assets/alojamiento1.jpg"),
    require("./assets/alojamiento2.jpg"),
    require("./assets/alojamiento3.jpg"),
    require("./assets/alojamiento4.jpg"),
  ];

  const RUTAS = {
    Albaicin: require("./assets/mejores1.jpg"),
    Sacromonte: require("./assets/mejores2.jpg"),
    "El Centro": require("./assets/mejores3.jpg"),
  };

  return (
    <View style={styles.contenedor}>
      <Cabecera tema={colorTema} />
      <ScrollView style={styles.scroll}>
        <View style={styles.contenedorSecundario}>
          <Titulo
            texto="Qué hacer en Granada"
            Color={temaActivo.colorTitulo}
          ></Titulo>

          <GaleriaFotos fotos={LISTA_ACTIVIDADES} />

          <Titulo
            texto="Las mejores rutas"
            Color={temaActivo.colorTitulo}
          ></Titulo>

          <GaleriaRutas
            color={temaActivo.colorTextoFoto}
            fotos={RUTAS}
          ></GaleriaRutas>
          <Titulo
            texto="Los mejores alojamientos"
            Color={temaActivo.colorTitulo}
          ></Titulo>
          <GaleriaAlojamientos fotos={LISTA_ALOJAMIENTOS}></GaleriaAlojamientos>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  contenedorSecundario: {
    flex: 1,
    padding: 15,
    width: 412,
  },
  scroll: {
    flex: 1,
  },
});
