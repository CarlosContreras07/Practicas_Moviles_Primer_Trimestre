import { Curso, CURSOS } from "../model/model";

export function getCurso(idBuscar: string): Curso {
  const cursoEncontrado = CURSOS.find((curso) => curso.id === idBuscar);

    if(cursoEncontrado){ 
        return cursoEncontrado;
    }else {
        throw new Error("Curso no encontrado");
    }

  
}