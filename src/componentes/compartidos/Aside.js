import React from "react";
import Vinculo from "./Vinculo";
import { ReactComponent as ListaSVG } from "../../img/lista.svg";
import { ReactComponent as NuevaSVG } from "../../img/nueva.svg";

function Aside() {
  return (
    <aside className="w-64 bg-gray-50 border-r border-gray-200 shadow-sm">
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-4"></h2>
        <nav className="space-y-2">
          <Vinculo to="/lista" texto="Lista de Metas" Icono={ListaSVG} />
          <Vinculo to="/nueva" texto="Nueva Meta" Icono={NuevaSVG} />
        </nav>
      </div>
    </aside>
  );
}

export default Aside;
