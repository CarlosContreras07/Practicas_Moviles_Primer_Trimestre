import { Opiniones } from "@/model/Opinion";
import { Producto, ProductoCompleto } from "@/model/Producto";

export function calcularMedia(lista: Array<number>): number {
  if (lista.length === 0) {
    return 0;
  }
  const suma = lista.reduce((acumulador, numero) => acumulador + numero, 0);
  return suma / lista.length;
}

export function calcularMediaValoraciones(opiniones: Opiniones): number {
  return calcularMedia(opiniones.map((opinion) => opinion.valoracion));
}

export function reducirProductoCompleto(
  productoCompleto: ProductoCompleto,
): Producto {
  const producto: Producto = {
    id: productoCompleto.id,
    nombre: productoCompleto.nombre,
    marca: productoCompleto.marca,
    categoria: productoCompleto.categoria,
    descripcion: productoCompleto.descripcion,
    foto: productoCompleto.foto,
    precio: productoCompleto.precio,
    destacado: productoCompleto.destacado,
    totalOpiniones: productoCompleto.opiniones.length,
    mediaValoraciones: calcularMediaValoraciones(productoCompleto.opiniones),
  };
  return producto;
}
