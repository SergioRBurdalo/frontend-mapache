import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const { logout } = useContext(AuthContext);

  return (
    <div style={{ padding: 50 }}>
      <h1>Bienvenido al Panel Maestro</h1>
      <button onClick={logout}>Cerrar sesión</button>
    </div>
  );
}
