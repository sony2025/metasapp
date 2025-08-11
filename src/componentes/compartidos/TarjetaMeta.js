import React from "react";

function TarjetaMeta({ 
  icono, 
  titulo, 
  descripcion, 
  cantidad, 
  frecuencia, 
  progreso, 
  total, 
  completada = false 
}) {
  const porcentajeProgreso = (progreso / total) * 100;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        
        {/* Círculo con ícono */}
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-2xl">{icono}</span>
          </div>
          
          {/* Información principal */}
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-800">{titulo}</h3>
            <p className="text-gray-600 text-sm mt-1">{descripcion}</p>
          </div>
        </div>

        {/* Botón de completado */}
        <button 
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            completada 
              ? 'bg-green-500 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {completada ? '✓ Completado' : 'Marcar como completado'}
        </button>
      </div>

      {/* Cantidad/Frecuencia */}
      <div className="flex items-center space-x-2 mt-4">
        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
          {cantidad}/{frecuencia}
        </span>
      </div>

      {/* Barra de progreso */}
      <div className="mt-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">Progreso</span>
          <span className="text-sm font-medium text-gray-800">
            {progreso} de {total} semanas
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${porcentajeProgreso}%` }}
          ></div>
        </div>
        
        <div className="text-right mt-1">
          <span className="text-xs text-gray-500">{Math.round(porcentajeProgreso)}% completado</span>
        </div>
      </div>
    </div>
  );
}

export default TarjetaMeta;
