import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createSolicitud } from "../services/solicitudService";
import type { Solicitud } from  "../services/solicitudService";


const solicitudSchema = z.object({
  nombre: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  descripcion: z.string().min(5, "La descripción es obligatoria"),
  prioridadManual: z.number().min(1).max(5),
});

type SolicitudFormData = z.infer<typeof solicitudSchema>;

export const SolicitudForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<SolicitudFormData>({
    resolver: zodResolver(solicitudSchema)
  });

  const onSubmit = async (data: SolicitudFormData) => {
    try {
      const res: Solicitud = await createSolicitud(data);
      console.log("Solicitud creada:", res);
      alert("Solicitud creada con éxito!");
    } catch (err) {
      console.error(err);
      alert("Error al crear la solicitud");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label>Nombre</label>
        <input {...register("nombre")} />
        {errors.nombre && <p>{errors.nombre.message}</p>}
      </div>

      <div>
        <label>Descripción</label>
        <input {...register("descripcion")} />
        {errors.descripcion && <p>{errors.descripcion.message}</p>}
      </div>

      <div>
        <label>Prioridad (1-5)</label>
        <input type="number" {...register("prioridadManual", { valueAsNumber: true })} />
        {errors.prioridadManual && <p>{errors.prioridadManual.message}</p>}
      </div>

      <button type="submit">Crear Solicitud</button>
    </form>
  );
};
