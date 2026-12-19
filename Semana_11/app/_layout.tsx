import React from "react";
import { Icon, PaperProvider } from "react-native-paper";
import { Tabs } from "expo-router";
import { useTema } from "../hooks/useTema";

export default function _layout() {
  const tema = useTema();

  return (
    <PaperProvider theme={tema}>
      <Tabs
        screenOptions={{
          headerShown: false,
          headerStyle: {
            backgroundColor: tema.colors.primary,
          },
          headerTintColor: "white",
          tabBarActiveTintColor: tema.colors.primary,
          tabBarInactiveTintColor: tema.colors.onSurfaceDisabled,
          tabBarStyle: {
            backgroundColor: tema.colors.surface,
            borderTopColor: tema.colors.outlineVariant,
            borderTopWidth: 1,
          },
        }}
      >
        <Tabs.Screen
          name="lugares"
          options={{
            title: "Lugares",
            tabBarIcon: (tabConfig) => (
              <Icon
                source="earth"
                color={tabConfig.color}
                size={tabConfig.size}
              ></Icon>
            ),
          }}
        ></Tabs.Screen>
        <Tabs.Screen
          name="quiz"
          options={{
            title: "Búsqueda",
            tabBarIcon: (tabConfig) => (
              <Icon
                source="brain"
                color={tabConfig.color}
                size={tabConfig.size}
              ></Icon>
            ),
          }}
        ></Tabs.Screen>
        <Tabs.Screen
          name="Consejos"
          options={{
            tabBarIcon: (tabConfig) => (
              <Icon
                source="lightbulb-on-outline"
                color={tabConfig.color}
                size={tabConfig.size}
              ></Icon>
            ),
          }}
        ></Tabs.Screen>
      </Tabs>
    </PaperProvider>
  );
}
