// src/services/solicitudService.ts
import { api } from "./api";

export interface Solicitud {
  id?: number;
  nombre: string;
  descripcion: string;
  prioridadManual: number;
  prioridadCalculada?: number; // si tu backend devuelve prioridad calculada
}

// Crear solicitud
export const createSolicitud = async (solicitud: Solicitud) => {
  const { data } = await api.post("/solicitudes", solicitud);
  return data;
};

// Listar todas (solo admin)
export const getSolicitudes = async (): Promise<Solicitud[]> => {
  const { data } = await api.get("/solicitudes");
  return data;
};

// Listar priorizadas (solo admin)
export const getSolicitudesPriorizadas = async (): Promise<Solicitud[]> => {
  const { data } = await api.get("/solicitudes/priorizadas");
  return data;
};
