import { useColorScheme } from "react-native";
import { MD3Theme } from "react-native-paper";
import { temaClaro } from "@/themes/TemaClaro";
import { temaOscuro } from "@/themes/TemaOscuro";

export function useTema(): MD3Theme {
  const nombreTema = useColorScheme();
  return nombreTema === "dark" ? temaOscuro : temaClaro;
}
