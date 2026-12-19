import { useColorScheme } from "react-native";
import { MD3Theme } from "react-native-paper";
import { temaClaro, temaOscuro } from "../themes/TemaClaro";

export function useTema(): MD3Theme {
  const nombreTema = useColorScheme();
  return nombreTema === "dark" ? temaOscuro : temaClaro;
}
