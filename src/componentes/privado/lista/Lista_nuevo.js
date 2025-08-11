import React from "react";

function Lista() {
  console.log("Lista component loaded - nuevo diseño horizontal");
  
  const metasEjemplo = [
    {
      id: 1,
      icono: "🏃‍♂️",
      titulo: "",
      descripcion: "Caminar por 30 minutos",
      cantidad: 1,
      frecuencia: "día",
      progreso: 5,
      total: 52,
      completada: false
    },
    {
      id: 2,
      icono: "📚",
      titulo: "",
      descripcion: "Leer libros",
      cantidad: 6,
      frecuencia: "año",
      progreso: 0,
      total: 12,
      completada: false
    },
    {
      id: 3,
      icono: "✈️",
      titulo: "",
      descripcion: "Viajar a parques nacionales",
      cantidad: 1,
      frecuencia: "mes",
      progreso: 40,
      total: 62,
      completada: false
    }
  ];

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#333', marginBottom: '30px' }}>
        🎯 Mis Metas
      </h1>
      
      {metasEjemplo.map((meta) => {
        const porcentajeProgreso = (meta.progreso / meta.total) * 100;
        
        return (
          <div key={meta.id} style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15), 0 2px 4px rgba(0,0,0,0.1)',
            padding: '20px',
            marginBottom: '20px',
            border: '1px solid #e5e7eb',
            display: 'flex',
            alignItems: 'center',
            gap: '20px'
          }}>
            
            {/* PRIMERA MITAD: Ícono + Meta + Frecuencia + Detalle (todo horizontal) */}
            <div style={{ 
              flex: 1, 
              display: 'flex', 
              alignItems: 'center', 
              gap: '16px' 
            }}>
              {/* Ícono */}
              <div 
                className="nm-inset-gray-200"
                style={{
                  width: '48px',
                  height: '48px',
                  minWidth: '48px',
                  minHeight: '48px',
                  maxWidth: '48px',
                  maxHeight: '48px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  flexShrink: 0
                }}
              >
                {meta.icono}
              </div>
              
              {/* Meta */}
              <div style={{ fontWeight: '600', fontSize: '16px', color: '#1f2937' }}>
                {meta.titulo}
              </div>
              
              {/* Frecuencia */}
              <div>
                <span style={{
                  backgroundColor: '#eff6ff',
                  color: '#1d4ed8',
                  padding: '6px 12px',
                  borderRadius: '16px',
                  fontSize: '12px',
                  fontWeight: '500',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '2px'
                }}>
                  <span style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    lineHeight: '1'
                  }}>
                    {meta.cantidad}
                  </span>
                  <span>/</span>
                  <span>{meta.frecuencia}</span>
                </span>
              </div>
              
              {/* Detalle */}
              <div style={{ 
                color: '#000000', 
                fontSize: '14px'
              }}>
                {meta.descripcion}
              </div>
            </div>

            {/* SEGUNDA MITAD: Progreso + Botón (horizontal) */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '16px',
              minWidth: '300px'
            }}>
              {/* Línea de progreso compacta */}
              <div style={{ flex: 1 }}>
                <div style={{ 
                  fontSize: '11px', 
                  color: '#9ca3af', 
                  marginBottom: '2px',
                  textAlign: 'center'
                }}>
                  {meta.progreso} de {meta.total}
                </div>
                <div className="w-full bg-gray-200 rounded h-2 nm-inset-gray-200 overflow-hidden">
                  <div style={{
                    width: `${porcentajeProgreso}%`,
                    background: 'linear-gradient(to right, #9ca3af, #10b981)',
                    height: '100%',
                    borderRadius: '4px',
                    transition: 'width 0.3s ease'
                  }}></div>
                </div>
              </div>

              {/* Botón de completado */}
              <button 
                className="px-6 py-3 text-xs font-medium whitespace-nowrap cursor-pointer"
                style={{ 
                  borderRadius: '100px',
                  backgroundColor: meta.completada ? '#10b981' : '#f3f4f6',
                  color: meta.completada ? 'white' : '#374151',
                  border: 'none',
                  boxShadow: meta.completada 
                    ? 'inset 3px 3px 6px rgba(0,0,0,0.3), inset -2px -2px 4px rgba(255,255,255,0.2)'
                    : '3px 3px 6px rgba(0,0,0,0.2), -2px -2px 4px rgba(255,255,255,0.9), inset 1px 1px 2px rgba(255,255,255,0.9), inset -1px -1px 2px rgba(0,0,0,0.1)'
                }}
              >
                {meta.completada ? '✓ Hecho' : 'Completar'}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Lista;
