import React from "react";
import { PaperProvider } from "react-native-paper";
import { Stack } from "expo-router";
import { useTema } from "@/hooks/useTema";

export default function _layout() {
  const tema = useTema();

  return (
    <PaperProvider theme={tema}>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      ></Stack>
    </PaperProvider>
  );
}
