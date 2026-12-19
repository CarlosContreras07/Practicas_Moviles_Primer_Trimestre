import axios from "axios";
import { Platform } from "react-native";
import { Producto, ProductoCompleto, Productos } from "@/model/Producto";

const IP = Platform.OS === "android" ? "10.0.2.2" : "localhost";

async function consultarDestacados(): Promise<Productos> {
  const url = `http://${IP}:3000/productos?destacado=true`;
  const respuesta = await axios.get<Productos>(url);
  return respuesta.data;
}

async function consultarPorNombre(nombre: string): Promise<Productos> {
  const url = `http://${IP}:3000/productos`;
  const respuesta = await axios.get<Productos>(url, {
    params: { nombre_like: nombre },
  });
  return respuesta.data;
}

async function consultarPorCategoria(categoria: string): Promise<Productos> {
  const url = `http://${IP}:3000/productos`;
  const respuesta = await axios.get<Productos>(url, { params: { categoria } });
  return respuesta.data;
}

async function consultarProducto(id: string): Promise<Producto> {
  const url = `http://${IP}:3000/productos/${id}`;
  const respuesta = await axios.get<Producto>(url);
  return respuesta.data;
}

async function consultarProductoCompleto(
  id: string,
): Promise<ProductoCompleto> {
  const url = `http://${IP}:3000/productos/${id}?_embed=caracteristicas&_embed=opiniones`;
  const respuesta = await axios.get<ProductoCompleto>(url);
  return respuesta.data;
}

export default {
  consultarDestacados,
  consultarPorNombre,
  consultarPorCategoria,
  consultarProducto,
  consultarProductoCompleto,
};
