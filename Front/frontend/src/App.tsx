import { useState, useEffect } from "react";
import { AuthForm } from "./components/AuthForm";
import { SolicitudForm } from "./components/SolicitudForm";
import { SolicitudList } from "./components/SolicitudList";
import { logout } from "./services/authService";
import type { User } from "./services/authService";

function App() {
  const [user, setUser] = useState<User | null>(null);

  // Cargar usuario de localStorage al iniciar
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  // Si no hay usuario → mostramos AuthForm (login/registro)
  if (!user) return <AuthForm onLoginSuccess={(user) => setUser(user)} />;

  // Si hay usuario → mostramos la app principal
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Bienvenido, {user.username}</h1>
        <button
          onClick={() => { logout(); setUser(null); }}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Cerrar sesión
        </button>
      </div>

      {/* Crear solicitud visible para todos */}
      <div className="mb-6">
        <SolicitudForm />
      </div>

      {/* Admin puede ver listados */}
      {user.role === "admin" && (
        <>
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-2">Solicitudes</h2>
            <SolicitudList />
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-bold mb-2">Solicitudes Priorizadas</h2>
            <SolicitudList priorizada />
          </div>
        </>
      )}
    </div>
  );
}

export default App;
