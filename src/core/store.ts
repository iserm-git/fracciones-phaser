import localforage from "localforage";
import type { ResultadoRonda } from "./types";

localforage.config({ name: "fracciones-app" });

export const saveResultado = async (r: ResultadoRonda) => {
  const key = `ronda:${r.fechaISO}:${r.dif}`;
  await localforage.setItem(key, r);
};
