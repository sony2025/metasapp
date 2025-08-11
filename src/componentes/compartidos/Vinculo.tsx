import React from "react";
import { Link } from "react-router-dom";

interface VinculoProps {
  Icono: any;
  texto: string;
  to: string;
}

function Vinculo({ Icono, texto, to }: VinculoProps) {
  return (
    <Link 
      to={to} 
      className="flex items-center gap-3 p-3 rounded-lg transition-colors duration-200 text-gray-700 hover:text-gray-900"
      style={{
        backgroundColor: 'transparent'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#d1d5db !important';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent';
      }}
    >
      <Icono className="w-5 h-5" />
      {texto && <span className="text-sm font-medium">{texto}</span>}
    </Link>
  );
}

export default Vinculo;
