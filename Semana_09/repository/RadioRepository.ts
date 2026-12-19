import axios from "axios";
import { Emisoras } from "../model/Types";

const IMAGEN_NO_DISPONIBLE =
  "https://placehold.co/300x300.png?text=Sin+imagen";

type EmisoraApi = {
  stationuuid: string;
  name: string;
  favicon: string;
  tags: string;
  country: string;
  countrycode: string;
  language: string;
  url_resolved: string;
};

export async function consultarEmisoras(nombre: string): Promise<Emisoras> {
  const url = `http://all.api.radio-browser.info/json/stations/byname/${encodeURIComponent(nombre)}`;
  const respuesta = await axios.get<Array<EmisoraApi>>(url, {
    headers: { "User-Agent": "RadiosMundo/1.0" },
  });

  return respuesta.data.map((e) => ({
    id: e.stationuuid,
    nombre: e.name,
    icono: e.favicon === "" ? IMAGEN_NO_DISPONIBLE : e.favicon,
    tags: e.tags.split(",").slice(0, 8),
    pais: e.country,
    codigoPais: e.countrycode,
    idioma: e.language,
    url: e.url_resolved,
  }));
}
