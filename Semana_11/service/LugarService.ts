import * as LugarRepository from "../repository/LugarRepository";
import { ListaLugares, Lugar, LugarCompleto } from "../model/Lugar";

export async function cargarLugares(): Promise<ListaLugares> {
  const lista = await LugarRepository.cargarLugares();
  return lista;
}

export async function crearLugar(
  nombre: string,
  pais: string,
  ciudad: string,
  foto: string,
  descripcion: string,
): Promise<Lugar> {
  if (nombre === "") {
    throw new Error("El nombre no puede dejarse vacío");
  }
  const lugar = await LugarRepository.crearLugar(
    nombre,
    pais,
    ciudad,
    foto,
    descripcion,
  );
  return lugar;
}

export async function cargarLugarCompleto(id: string): Promise<LugarCompleto> {
  const lugar = await LugarRepository.cargarLugarCompleto(id);
  return lugar;
}

export async function borrarLugar(id: string): Promise<void> {
  await LugarRepository.borrarLugar(id);
}

export async function actualizarLugar(
  id: string,
  nombre: string,
  pais: string,
  ciudad: string,
  foto: string,
  descripcion: string,
): Promise<LugarCompleto> {
  const lugar = await LugarRepository.actualizarLugar(
    id,
    nombre,
    pais,
    ciudad,
    foto,
    descripcion,
  );
  return lugar;
}
