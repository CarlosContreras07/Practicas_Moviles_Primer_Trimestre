import { StyleSheet, View } from "react-native";
import React from "react";
import { Badge, Icon } from "react-native-paper";
import { Tabs } from "expo-router";
import { useTema } from "@/hooks/useTema";
import { useCarrito } from "@/store/CarritoStore";

export default function _layout() {
  const tema = useTema();
  const { carrito } = useCarrito();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: tema.colors.onPrimary,
        tabBarInactiveTintColor: tema.colors.onSurfaceVariant,
        tabBarStyle: {
          backgroundColor: tema.colors.surface,
          borderTopColor: tema.colors.outline,
        },
      }}
    >
      <Tabs.Screen
        name="inicio"
        options={{
          title: "Inicio",
          tabBarIcon: ({ color, size }) => (
            <Icon source="home-outline" color={color} size={size}></Icon>
          ),
        }}
      ></Tabs.Screen>
      <Tabs.Screen
        name="carrito"
        options={{
          title: "Carrito",
          tabBarIcon: ({ color, size }) => (
            <View>
              <Icon source="cart-outline" color={color} size={size}></Icon>
              {carrito.productos.length > 0 && (
                <Badge
                  size={16}
                  style={[
                    styles.badge,
                    {
                      backgroundColor: tema.colors.tertiary,
                      color: tema.colors.onTertiary,
                    },
                  ]}
                >
                  {carrito.productos.length}
                </Badge>
              )}
            </View>
          ),
        }}
      ></Tabs.Screen>
      <Tabs.Screen
        name="soporte"
        options={{
          title: "Soporte técnico",
          headerShown: true,
          tabBarIcon: ({ color, size }) => (
            <Icon source="face-agent" color={color} size={size}></Icon>
          ),
        }}
      ></Tabs.Screen>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: "absolute",
    top: -4,
    right: -10,
  },
});
