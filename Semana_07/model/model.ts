export type Asignatura = string;

export type Asignaturas = Array<Asignatura>;

export type Curso = {
  id: string;
  nombre: string;
  asignaturas: Asignaturas;
};

export type Cursos = Array<Curso>;

export type Calificacion = {
  asignatura: Asignatura;
  nota: number;
};

export type Calificaciones = Array<Calificacion>;

export type Boletin = {
  nombre: string;
  apellidos: string;
  nombreCurso: string;
  calificaciones: Calificaciones;
};

export const CURSOS: Cursos = [
    {
        "id":"1DAM",
        "nombre":"1º DAM",
        "asignaturas": ["Programación","Entornos","Bases de datos", "Sistemas informáticos", "Lenguajes de marcas"]
    },
    {
        "id":"2DAM",
        "nombre":"2º DAM",
        "asignaturas": ["Desarrollo de interfaces","Móviles","Servicios y procesos", "Sistemas de gestión", "Acceso a datos"]
    }    
];