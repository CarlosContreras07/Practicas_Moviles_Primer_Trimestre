import { Producto, ProductoCompleto, Productos } from "@/model/Producto";
import ProductosRepository from "@/repository/ProductosRepository";

const ICONOS: Record<string, string> = {
  Procesadores: "cpu-64-bit",
  "Tarjetas gráficas": "expansion-card",
  Memorias: "memory",
  Almacenamiento: "harddisk",
  Monitores: "monitor",
  Periféricos: "keyboard",
  Portátiles: "laptop",
};

async function consultarDestacados(): Promise<Productos> {
  const lista = await ProductosRepository.consultarDestacados();
  return lista;
}

async function consultarPorNombre(nombre: string): Promise<Productos> {
  if (nombre === "") {
    throw new Error("El nombre está vacío");
  }
  const lista = await ProductosRepository.consultarPorNombre(nombre);
  return lista;
}

async function consultarPorCategoria(categoria: string): Promise<Productos> {
  const lista = await ProductosRepository.consultarPorCategoria(categoria);
  return lista;
}

async function consultarProducto(id: string): Promise<Producto> {
  const producto = await ProductosRepository.consultarProducto(id);
  return producto;
}

async function consultarProductoCompleto(
  id: string,
): Promise<ProductoCompleto> {
  const producto = await ProductosRepository.consultarProductoCompleto(id);
  return producto;
}

export function getCategorias(): Array<string> {
  return Object.keys(ICONOS);
}

export function getIconoCategoria(categoria: string): string {
  return ICONOS[categoria];
}

export default {
  consultarDestacados,
  consultarPorNombre,
  consultarPorCategoria,
  consultarProducto,
  consultarProductoCompleto,
  getCategorias,
  getIconoCategoria,
};
