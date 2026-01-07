import { useEffect, useState } from "react";
import { getSolicitudes, getSolicitudesPriorizadas} from "../services/solicitudService";
import type { Solicitud } from "../services/solicitudService";

interface SolicitudListProps {
  priorizada?: boolean; // si true, lista solo priorizadas
}

export const SolicitudList: React.FC<SolicitudListProps> = ({ priorizada = false }) => {
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = priorizada
          ? await getSolicitudesPriorizadas()
          : await getSolicitudes();
        setSolicitudes(data);
      } catch (err) {
        console.error("Error al cargar solicitudes", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [priorizada]);

  if (loading) return <p>Cargando solicitudes...</p>;

  if (solicitudes.length === 0)
    return <p className="text-gray-500">No hay solicitudes {priorizada ? "priorizadas" : ""}</p>;

  return (
    <div className="grid gap-4">
      {solicitudes.map((sol) => (
        <div key={sol.id} className="p-4 border rounded shadow hover:shadow-lg transition">
          <h3 className="font-bold text-lg">{sol.nombre}</h3>
          <p>{sol.descripcion}</p>
          <p>Prioridad manual: {sol.prioridadManual}</p>
          {sol.prioridadCalculada !== undefined && (
            <p className="text-blue-600">Prioridad calculada: {sol.prioridadCalculada}</p>
          )}
        </div>
      ))}
    </div>
  );
};
