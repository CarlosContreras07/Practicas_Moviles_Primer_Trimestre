import { Image, StyleSheet, View } from "react-native";
import React, { useEffect } from "react";
import { useRouter } from "expo-router";

export default function index() {
  const router = useRouter();

  function retrasarInicio() {
    setTimeout(() => router.replace("/tienda/inicio"), 800);
  }

  useEffect(retrasarInicio, []);

  return (
    <View style={styles.contenedor}>
      <Image source={require("../assets/logo.png")} style={styles.logo}></Image>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 300,
    height: 500,
  },
});
