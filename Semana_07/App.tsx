import { FlatList, StyleSheet, View } from "react-native";
import React, { useEffect, useMemo, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  FAB,
  MD3LightTheme,
  PaperProvider,
  Portal,
  Text,
} from "react-native-paper";
import CuadroTextoRotulado from "./components/CuadroTextoRotulado";
import { Calificaciones, Curso, CURSOS } from "./model/model";
import CursoPicker from "./components/CursoPicker";
import {
  anadirAsignatura,
  bajarNota,
  borrarAsignatura,
  calcularMedia,
  inicializarCalificaciones,
  subirNota,
} from "./utils/CalificacionUtils";
import VisorCalificacion from "./components/VisorCalificacion";
import FormularioNuevaAsignatura from "./components/FormularioNuevaAsignatura";

export default function App() {
  const [nombre, setNombre] = useState<string>("");
  const [apellidos, setApellidos] = useState<string>("");
  const [curso, setCurso] = useState<Curso>(CURSOS[0]);
  const [fbAbierto, setFbAbierto] = useState<boolean>(false);
  const [alertaVisible, setAlertaVisible] = useState<boolean>(false);
  const [calificaciones, setCalificaciones] = useState<Calificaciones>(
    inicializarCalificaciones(CURSOS[0]),
  );
  const notaMedia = useMemo(
    () => calcularMedia(calificaciones),
    [calificaciones],
  );

  useEffect(() => {
    setCalificaciones(inicializarCalificaciones(curso));
  }, [curso]);

  function accionNuevaAsignatura() {
    setAlertaVisible(true);
  }

  function procesarFormulario(nombreAsignatura: string) {
    setCalificaciones(anadirAsignatura(calificaciones, nombreAsignatura));
    setAlertaVisible(false);
  }

  return (
    <PaperProvider theme={MD3LightTheme}>
      <SafeAreaView style={styles.contenedorPrincipal}>
        <Text style={styles.titulo1} variant="titleLarge">
          Mis notas
        </Text>

        <CuadroTextoRotulado
          placeholder="Introduce tu nombre"
          rotulo="Nombre"
          value={nombre}
          onChangeText={(t) => setNombre(t)}
        ></CuadroTextoRotulado>

        <CuadroTextoRotulado
          placeholder="Introduce tus apellidos"
          rotulo="Apellidos"
          value={apellidos}
          onChangeText={(t) => setApellidos(t)}
        ></CuadroTextoRotulado>

        <CursoPicker
          curso={curso}
          rotulo="Curso"
          onChangeCurso={setCurso}
        ></CursoPicker>

        <FlatList
          data={calificaciones}
          keyExtractor={(item) => item.asignatura}
          renderItem={({ item }) => (
            <VisorCalificacion
              calificacion={item}
              onPressSubirNota={() =>
                setCalificaciones(subirNota(calificaciones, item.asignatura))
              }
              onPressBajarNota={() =>
                setCalificaciones(bajarNota(calificaciones, item.asignatura))
              }
              onPressBorrarAsignatura={() =>
                setCalificaciones(
                  borrarAsignatura(calificaciones, item.asignatura),
                )
              }
            />
          )}
        />

        <Text variant="titleLarge" style={{ textAlign: "center" }}>
          Nota media: {notaMedia}
        </Text>
        <Portal>
          <FAB.Group
            open={fbAbierto}
            backdropColor="rgba(0,0,0,0.8)"
            visible={true}
            icon={fbAbierto ? "close" : "plus"}
            onStateChange={({ open }) => setFbAbierto(open)}
            onPress={() => setFbAbierto(false)}
            actions={[
              {
                icon: "plus",
                label: "Nueva asignatura",
                onPress: accionNuevaAsignatura,
              },

              {
                icon: "delete",
                label: "Borrar notas",
                onPress: () =>
                  setCalificaciones(inicializarCalificaciones(curso)),
              },
            ]}
          />
        </Portal>
      </SafeAreaView>

      <FormularioNuevaAsignatura
        visible={alertaVisible}
        onPressAceptar={procesarFormulario}
        onPressCancelar={() => setAlertaVisible(false)}
      />
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    padding: 20,
    gap: 16,
  },
  titulo1: {
    fontWeight: "bold",
    textAlign: "center",
  },
});
