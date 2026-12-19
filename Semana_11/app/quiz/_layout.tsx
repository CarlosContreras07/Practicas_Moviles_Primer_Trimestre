import React from "react";
import { Stack } from "expo-router";
import { useTema } from "../../hooks/useTema";

export default function _layout() {
  const tema = useTema();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: tema.colors.primary,
        },
        headerTintColor: "white",
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Elige un lugar",
        }}
      ></Stack.Screen>
      <Stack.Screen
        name="ResultadoOK"
        options={{
          title: "Correcto",
        }}
      ></Stack.Screen>
      <Stack.Screen
        name="ResultadoError"
        options={{
          title: "Incorrecto",
        }}
      ></Stack.Screen>
    </Stack>
  );
}
