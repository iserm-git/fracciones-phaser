// Valores en tiempo de ejecución (JS puro) + tipos derivados (solo TypeScript)
export const Operador = {
  Suma: "Suma",
  Resta: "Resta",
} as const;
export type Operador = (typeof Operador)[keyof typeof Operador];

export const Dificultad = {
  Basico: "Basico",
  Intermedio: "Intermedio",
  Avanzado: "Avanzado",
} as const;
export type Dificultad = (typeof Dificultad)[keyof typeof Dificultad];

export type Fraccion = { num: number; den: number };

export type Ejercicio = {
  a: Fraccion;
  b: Fraccion;
  op: Operador;
  dif: Dificultad;
  respuesta: Fraccion;
};

export type Opcion = Fraccion;

export type ResultadoRonda = {
  aciertos: number;
  errores: number;
  dif: Dificultad;
  fechaISO: string;
  duracionSeg: number;
};
