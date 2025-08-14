import type { Ejercicio, Fraccion, Opcion } from "./types";
import { Dificultad, Operador } from "./types";

const rnd = (n: number) => Math.floor(Math.random() * n);
const pick = <T>(xs: T[]) => xs[rnd(xs.length)];

const mcd = (a: number, b: number): number =>
  b === 0 ? Math.abs(a) : mcd(b, a % b);
const mcm = (a: number, b: number): number => Math.abs((a / mcd(a, b)) * b);
const simpl = (f: Fraccion): Fraccion => {
  const g = mcd(f.num, f.den);
  return { num: f.num / g, den: f.den / g };
};

const resolver = (a: Fraccion, b: Fraccion, op: Operador): Fraccion => {
  const m = a.den === b.den ? a.den : mcm(a.den, b.den);
  const na = a.num * (m / a.den);
  const nb = b.num * (m / b.den);
  const num = op === Operador.Suma ? na + nb : na - nb;
  return { num, den: m };
};

export function generar(dif: Dificultad): Ejercicio {
  switch (dif) {
    case Dificultad.Basico: {
      // mismo denominador; suma/resta
      const den = pick([2, 3, 4, 5, 6, 8, 10]);
      const a = { num: 1 + rnd(den - 1), den };
      const b = { num: 1 + rnd(den - 1), den };
      const op = Math.random() < 0.5 ? Operador.Suma : Operador.Resta;
      const respuesta = simpl(resolver(a, b, op));
      return { a, b, op, dif, respuesta };
    }
    case Dificultad.Intermedio: {
      // medios, tercios, cuartos
      const den = pick([2, 3, 4]);
      const a = { num: 1 + rnd(den - 1), den };
      const b = { num: 1 + rnd(den - 1), den };
      const op = Math.random() < 0.5 ? Operador.Suma : Operador.Resta;
      const respuesta = simpl(resolver(a, b, op));
      return { a, b, op, dif, respuesta };
    }
    case Dificultad.Avanzado: {
      // múltiplos de 1/2, 1/3, 1/4
      const base = pick([2, 3, 4]);
      const m1 = pick([1, 2, 3]);
      const m2 = pick([1, 2, 3]);
      const a0 = { num: 1 + rnd(base - 1), den: base };
      const b0 = { num: 1 + rnd(base - 1), den: base };
      const a = { num: a0.num * m1, den: a0.den * m1 };
      const b = { num: b0.num * m2, den: b0.den * m2 };
      const op = Math.random() < 0.5 ? Operador.Suma : Operador.Resta;
      const respuesta = simpl(resolver(a, b, op));
      return { a, b, op, dif, respuesta };
    }
  }
}

export function opciones(e: Ejercicio): Opcion[] {
  const correct = e.respuesta;
  // Distractores típicos: sumar numeradores sin ajustar, no simplificar
  const d1 = {
    num: e.a.num + e.b.num,
    den: e.a.den === e.b.den ? e.a.den : mcm(e.a.den, e.b.den),
  };
  const d2 = { num: correct.num * 2, den: correct.den * 2 };
  const uniq = new Map<string, Fraccion>();
  const key = (f: Fraccion) => `${f.num}/${f.den}`;
  [correct, d1, d2].forEach((f) => uniq.set(key(f), f));
  while (uniq.size < 3) {
    uniq.set(key({ num: correct.num + (rnd(3) - 1), den: correct.den }), {
      num: correct.num + (rnd(3) - 1),
      den: correct.den,
    });
  }
  const arr = Array.from(uniq.values());
  for (let i = arr.length - 1; i > 0; i--) {
    const j = rnd(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const fracToTex = (f: Fraccion) => `${f.num}/${f.den}`;
