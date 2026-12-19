import React from "react";
import { Stack } from "expo-router";
import { useTema } from "@/hooks/useTema";

export default function _layout() {
  const tema = useTema();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: tema.colors.primary,
        },
        headerTintColor: tema.colors.onPrimary,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "PC Piezas",
        }}
      ></Stack.Screen>
    </Stack>
  );
}
