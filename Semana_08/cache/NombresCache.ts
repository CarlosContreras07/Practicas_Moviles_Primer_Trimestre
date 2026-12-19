import AsyncStorage from "@react-native-async-storage/async-storage";
import { Paises } from "../model/Pais";

export async function ponerNombreCache(
  nombre: string,
  paises: Paises,
): Promise<void> {
  const json: string = JSON.stringify(paises);
  await AsyncStorage.setItem(nombre, json);
}

export async function getNombreCache(nombre: string): Promise<Paises> {
  const valor = await AsyncStorage.getItem(nombre);

  if (valor === null) {
    throw new Error("No se encuentra el nombre en el Async Storage");
  }

  const paises: Paises = JSON.parse(valor);
  return paises;
}
