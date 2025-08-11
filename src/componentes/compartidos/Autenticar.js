import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { ContextoAuth } from "../../memoria/Auth";

export function Autenticar() {
  const [auth] = useContext(ContextoAuth);

  // Temporalmente deshabilitado para desarrollo
  // if (!auth.autenticado) {
  //   return <Navigate to="/acceso" />;
  // }

  return <Outlet></Outlet>;
}