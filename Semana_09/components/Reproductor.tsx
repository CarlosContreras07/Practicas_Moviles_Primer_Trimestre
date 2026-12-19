import { Alert, Image, Pressable, StyleSheet, View } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { Icon, IconButton, Text, useTheme } from "react-native-paper";
import Slider from "@react-native-community/slider";
import { Audio } from "expo-av";
import { Emisora } from "../model/Types";

type ReproductorProps = {
  emisora: Emisora;
  setEmisora: (emisora: Emisora | undefined) => void;
};

export default function Reproductor({ emisora, setEmisora }: ReproductorProps) {
  const radio = useRef(new Audio.Sound());
  const { colors } = useTheme();
  const [reproduciendo, setReproduciendo] = useState<boolean | undefined>(
    false,
  );
  const [volumen, setVolumen] = useState<number>(1);

  useEffect(() => {
    radio.current.setVolumeAsync(volumen);
  }, [volumen]);

  function reproducir() {
    radio.current
      .loadAsync({ uri: emisora.url }, { shouldPlay: true })
      .then(() => setReproduciendo(true))
      .catch((error) => Alert.alert(error.message));
  }

  function detenerReproduccion() {
    setReproduciendo(false);
  }

  function playPulsado() {
    if (reproduciendo === false) {
      setReproduciendo(true);
      reproducir();
    } else if (reproduciendo === true) {
      setReproduciendo(false);
      detenerReproduccion();
    }
  }

  function cerrar() {
    detenerReproduccion();
    setEmisora(undefined);
  }

  return (
    <View style={styles.contenedor}>
      <Pressable style={styles.fondo} onPress={cerrar}></Pressable>

      <View
        style={[
          styles.pestaña,
          { backgroundColor: colors.elevation.level3 },
        ]}
      >
        <Image style={styles.imagen} source={{ uri: emisora.icono }}></Image>

        <Text variant="titleLarge">{emisora.nombre}</Text>

        <View style={styles.fila}>
          <Image
            style={styles.bandera}
            source={{
              uri: `https://flagsapi.com/${emisora.codigoPais}/flat/32.png`,
            }}
          ></Image>
          <Text>{emisora.pais}</Text>
        </View>

        <IconButton
          icon={reproduciendo ? "pause-circle" : "play-circle"}
          iconColor={colors.primary}
          size={60}
          loading={reproduciendo === undefined}
          onPress={playPulsado}
        ></IconButton>

        <View style={styles.fila}>
          <Icon
            source="volume-low"
            size={22}
            color={colors.onSurfaceVariant}
          ></Icon>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={1}
            step={0.01}
            value={volumen}
            onValueChange={setVolumen}
          ></Slider>
          <Icon
            source="volume-high"
            size={22}
            color={colors.onSurfaceVariant}
          ></Icon>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
  },
  fondo: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  pestaña: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 4,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    alignItems: "center",
  },
  imagen: {
    width: "100%",
    aspectRatio: 1,
  },
  fila: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  bandera: {
    width: 32,
    height: 32,
  },
  slider: {
    flex: 1,
  },
});
