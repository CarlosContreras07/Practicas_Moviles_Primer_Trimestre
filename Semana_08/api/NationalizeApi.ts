import axios from "axios";
import { Paises } from "../model/Pais";

type PaisNationalize = {
  country_id: string;
  probability: number;
};

type RespuestaNationalize = {
  country: Array<PaisNationalize>;
};

export async function consultarApiNationalize(nombre: string): Promise<Paises> {
  const url = `https://api.nationalize.io/?name=${nombre}`;
  const respuesta = await axios.get<RespuestaNationalize>(url);
  return respuesta.data.country.map((p) => ({
    id: p.country_id,
    probabilidad: p.probability,
    nombre: "",
  }));
}
