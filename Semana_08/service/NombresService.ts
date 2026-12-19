import { consultarApiNationalize } from "../api/NationalizeApi";
import { consultarNombrePais } from "../api/WorldbankApi";
import { getNombreCache, ponerNombreCache } from "../cache/NombresCache";
import { Paises } from "../model/Pais";

export async function obtenerProbabilidades(nombre: string): Promise<Paises> {
  if (nombre === "") {
    throw new Error("El nombre está vacío");
  }

  return getNombreCache(nombre).catch(async () => {
    const lista = await consultarApiNationalize(nombre);
    const paises = await Promise.all(
      lista.map(async (p) => ({
        ...p,
        nombre: await consultarNombrePais(p.id),
      })),
    );
    await ponerNombreCache(nombre, paises);
    return paises;
  });
}
