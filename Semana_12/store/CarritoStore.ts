import { create } from "zustand";
import { Carrito, CARRITO_VACIO } from "@/model/Carrito";
import { Producto } from "@/model/Producto";

type CarritoStore = {
  carrito: Carrito;
  setCarrito: (nuevoCarrito: Carrito) => void;
  addProducto: (producto: Producto) => void;
  borrarProducto: (id: string) => void;
  getPrecioCarrito: () => number;
};

export const useCarrito = create<CarritoStore>((set, get) => ({
  carrito: CARRITO_VACIO,
  setCarrito: (nuevoCarrito) => set({ carrito: nuevoCarrito }),
  addProducto: (producto) => {
    const carritoActual = get().carrito;
    const nuevoCarrito: Carrito = {
      productos: [...carritoActual.productos, producto],
    };
    set({ carrito: nuevoCarrito });
  },
  borrarProducto: (id) => {
    const carritoActual = get().carrito;
    const nuevoCarrito: Carrito = {
      productos: carritoActual.productos.filter(
        (producto) => producto.id !== id,
      ),
    };
    set({ carrito: nuevoCarrito });
  },
  getPrecioCarrito: () => {
    const carritoActual = get().carrito;
    return carritoActual.productos.reduce(
      (acumulador, producto) => acumulador + producto.precio,
      0,
    );
  },
}));
