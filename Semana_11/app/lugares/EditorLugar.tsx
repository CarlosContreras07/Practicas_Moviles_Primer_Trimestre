import { Alert, ScrollView, StyleSheet, View } from "react-native";
import React, { useEffect, useState } from "react";
import { Button, Text, TextInput } from "react-native-paper";
import { Image } from "expo-image";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { GlobalStyles } from "../../styles/GlobalStyles";
import { LugarCompleto } from "../../model/Lugar";
import { actualizarLugar, crearLugar } from "../../service/LugarService";

type EditorLugarParams = {
  lugar: string;
};

export default function EditorLugar() {
  const [nombre, setNombre] = useState<string>("");
  const [pais, setPais] = useState<string>("");
  const [ciudad, setCiudad] = useState<string>("");
  const [urlFoto, setUrlFoto] = useState<string>("");
  const [descripcion, setDescripcion] = useState<string>("");
  const [lugarEditado, setLugarEditado] = useState<LugarCompleto | undefined>(
    undefined,
  );
  const router = useRouter();
  const { lugar } = useLocalSearchParams<EditorLugarParams>();
  console.log(lugar);

  function inicializarLugarEditado() {
    if (lugar === undefined) {
      return;
    }
    const l: LugarCompleto = JSON.parse(lugar);
    setLugarEditado(l);
    setNombre(l.nombre);
    setPais(l.pais);
    setCiudad(l.ciudad);
    setUrlFoto(l.foto);
    setDescripcion(l.descripcion);
  }

  useEffect(inicializarLugarEditado, []);

  function botonAceptarPulsado() {
    if (lugarEditado === undefined) {
      crearLugar(nombre, pais, ciudad, urlFoto, descripcion)
        .then(() => router.push("/lugares"))
        .catch((error) => Alert.alert(error.message));
    } else {
      actualizarLugar(
        lugarEditado.id,
        nombre,
        pais,
        ciudad,
        urlFoto,
        descripcion,
      )
        .then(() => router.back())
        .catch((error) => Alert.alert(error.message));
    }
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: lugarEditado === undefined ? "Nuevo Lugar" : "Editar Lugar",
          presentation: lugarEditado === undefined ? "formSheet" : "card",
        }}
      ></Stack.Screen>
      <View style={GlobalStyles.contenedor}>
        <ScrollView>
          <Text variant="titleLarge" style={GlobalStyles.titulo}>
            Nuevo Lugar
          </Text>
          <Image
            source={
              urlFoto === ""
                ? require("../../assets/sin_imagen.png")
                : { uri: urlFoto }
            }
            style={GlobalStyles.imagen}
          ></Image>
          <View style={styles.formulario}>
            <TextInput
              mode="outlined"
              placeholder="Nombre"
              value={nombre}
              onChangeText={setNombre}
            ></TextInput>
            <TextInput
              mode="outlined"
              placeholder="País"
              value={pais}
              onChangeText={setPais}
            ></TextInput>
            <TextInput
              mode="outlined"
              placeholder="Ciudad"
              value={ciudad}
              onChangeText={setCiudad}
            ></TextInput>
            <TextInput
              mode="outlined"
              placeholder="URL de la foto"
              value={urlFoto}
              onChangeText={setUrlFoto}
            ></TextInput>
            <TextInput
              mode="outlined"
              placeholder="Descripción"
              value={descripcion}
              onChangeText={setDescripcion}
              multiline={true}
              style={styles.descripcion}
            ></TextInput>
            <Button mode="contained" onPress={botonAceptarPulsado}>
              Aceptar
            </Button>
            <Button mode="outlined" onPress={() => router.push("/lugares")}>
              Cancelar
            </Button>
          </View>
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  formulario: {
    gap: 12,
  },
  descripcion: {
    minHeight: 120,
  },
});
