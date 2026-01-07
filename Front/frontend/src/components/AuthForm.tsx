import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { login} from "../services/authService";
import type { User } from "../services/authService";
import { api } from "../services/api";

// --- Schemas ---
const loginSchema = z.object({
  username: z.string().min(3, "Usuario requerido"),
  password: z.string().min(3, "Contraseña requerida"),
});

const registerSchema = z.object({
  username: z.string().min(3, "Usuario requerido"),
  email: z.string().email("Correo inválido"),
  password: z.string().min(3, "Contraseña requerida"),
});

type LoginFormData = z.infer<typeof loginSchema>;
type RegisterFormData = z.infer<typeof registerSchema>;

interface AuthFormProps {
  onLoginSuccess: (user: User) => void;
}

export const AuthForm: React.FC<AuthFormProps> = ({ onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);

  const { register: registerInput, handleSubmit, formState: { errors, isSubmitting }, reset } =
    useForm<LoginFormData | RegisterFormData>({
      resolver: zodResolver(isRegister ? registerSchema : loginSchema)
    });

  const onSubmit = async (data: LoginFormData | RegisterFormData) => {
    try {
      if (isRegister) {
        await api.post("/auth/register", data); // username, email, password
        alert("Registro exitoso! Ahora inicia sesión");
        setIsRegister(false);
        reset();
      } else {
        const user = await login((data as LoginFormData).username, (data as LoginFormData).password);
        onLoginSuccess(user);
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {/* Card centrado y moderno */}
      <div className="bg-white w-full max-w-[380px] p-8 rounded-3xl shadow-2xl">
        <h2 className="text-3xl font-extrabold mb-6 text-center text-gray-900">
          {isRegister ? "Registrar Usuario" : "Iniciar Sesión"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block mb-2 text-gray-600 font-medium">Usuario</label>
            <input
              type="text"
              {...registerInput("username")}
              className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username.message}</p>}
          </div>

          {isRegister && (
            <div>
                <label className="block mb-2 text-gray-600 font-medium">Correo</label>
                <input
                    type="email"
                    {...registerInput("email")}
                    className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
                {isRegister && (errors as any).email && (
                <p className="text-red-500 text-sm mt-1">{(errors as any).email?.message}</p>
                )}
            </div>
)}


          <div>
            <label className="block mb-2 text-gray-600 font-medium">Contraseña</label>
            <input
              type="password"
              {...registerInput("password")}
              className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Procesando..." : (isRegister ? "Registrar" : "Ingresar")}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-500">
          {isRegister ? "¿Ya tienes cuenta?" : "¿No tienes cuenta?"}{" "}
          <button
            className="text-blue-600 hover:underline font-medium"
            onClick={() => { setIsRegister(!isRegister); reset(); }}
          >
            {isRegister ? "Inicia sesión" : "Regístrate"}
          </button>
        </p>
      </div>
    </div>
  );
};
