import { Curso, Calificaciones, Asignatura } from "../model/model"; 

export function inicializarCalificaciones(curso: Curso): Calificaciones {
  return curso.asignaturas.map((asignatura) => ({
    asignatura: asignatura,
    nota: 0,
  }));
}

export function subirNota(calificaciones: Calificaciones, asignatura: Asignatura): Calificaciones {
  const listaNueva = [...calificaciones];

  const encontrada = listaNueva.find((c) => c.asignatura === asignatura);

  if (encontrada && encontrada.nota < 10) {
    encontrada.nota += 1;
    return listaNueva;
  }else{
    return calificaciones;
  }

  
}

export function bajarNota(calificaciones: Calificaciones, asignatura: Asignatura): Calificaciones {
  const listaNueva = [...calificaciones];

  const encontrada = listaNueva.find((c) => c.asignatura === asignatura);

  if (encontrada && encontrada.nota >0) {
    encontrada.nota -= 1;
    return listaNueva;
  }else{
    return calificaciones;
  }

}


export function anadirAsignatura(calificaciones:Calificaciones, asignatura: Asignatura){
    const encontrada = calificaciones.find((c) => c.asignatura === asignatura);

  if (encontrada) {
    return calificaciones;
  }

  return [...calificaciones, { asignatura: asignatura, nota: 0 }];
}


export function borrarAsignatura(calificaciones: Calificaciones, asignatura: Asignatura): Calificaciones {
  const encontrada = calificaciones.find((c) => c.asignatura === asignatura);

  if (!encontrada) {
    return calificaciones;
  }

  return calificaciones.filter((c) => c.asignatura !== asignatura);
}

export function calcularMedia(calificaciones: Calificaciones): number {
  if (calificaciones.length === 0) {
    return 0;
  }else{

   const total = calificaciones.reduce((a,calificacion)=> a+calificacion.nota,0);
    

    const media = total / calificaciones.length;
    return Number(media.toFixed(2));
  }
}