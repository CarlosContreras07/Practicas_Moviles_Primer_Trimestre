import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import ConsultadorNombre from "./components/ConsultadorNombre";
import VisorPais from "./components/VisorPais";
import { Paises } from "./model/Pais";
import { obtenerProbabilidades } from "./service/NombresService";

export default function App() {
  const [paises, setPaises] = useState<Paises>([]);
  const [cargando, setCargando] = useState<boolean>(false);

  function accionConsultarNombre(nombre: string) {
    console.log(nombre);
    setCargando(true);
    obtenerProbabilidades(nombre)
      .then((lista) => {
        console.log(lista);
        setPaises(lista);
      })
      .catch((error) => Alert.alert(error.message))
      .finally(() => setCargando(false));
  }

  return (
    <SafeAreaView style={styles.contenedorPrincipal}>
      <ConsultadorNombre
        onConsultar={accionConsultarNombre}
        bloqueado={cargando}
      ></ConsultadorNombre>

      {!cargando && (
        <FlatList
          data={paises}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <VisorPais pais={item}></VisorPais>}
          ListEmptyComponent={
            <View style={styles.contenedorVacio}>
              <Text>No se encontraron resultados</Text>
            </View>
          }
        ></FlatList>
      )}

      {cargando && <ActivityIndicator size="large"></ActivityIndicator>}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  contenedorVacio: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
