import React from "react";
import { useRouter } from "expo-router";
import { Drawer } from "expo-router/drawer";
import MenuCategorias from "@/components/MenuCategorias";

export default function _layout() {
  const router = useRouter();

  return (
    <Drawer
      screenOptions={{
        headerShown: false,
      }}
      drawerContent={({ navigation }) => (
        <MenuCategorias
          onSelect={(categoria) => {
            navigation.closeDrawer();
            router.push(`/tienda/inicio/categoria/${categoria}`);
          }}
        ></MenuCategorias>
      )}
    >
      <Drawer.Screen name="(stack)"></Drawer.Screen>
    </Drawer>
  );
}
