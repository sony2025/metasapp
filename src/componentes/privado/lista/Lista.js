import React, { useState, useContext, useEffect } from "react";
import { ContextoMetas } from "../../../memoria/Metas";

function Lista() {
  console.log("Lista component loaded - nuevo diseño horizontal");
  
  const [estado, enviar] = useContext(ContextoMetas);
  
  // Convertir las metas del contexto al formato que usa nuestro componente
  const convertirMetas = (metasContexto) => {
    return metasContexto.map(meta => ({
      id: parseInt(meta.id),
      icono: meta.icono,
      titulo: "",
      descripcion: meta.detalles,
      cantidad: meta.eventos,
      frecuencia: meta.periodo,
      progreso: meta.completado,
      total: meta.meta,
      completada: meta.completado >= meta.meta
    }));
  };

  // Metas por defecto que siempre deben estar presentes
  const metasPorDefecto = [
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
      icono: "💧",
      titulo: "",
      descripcion: "Tomar vasos de agua",
      cantidad: 8,
      frecuencia: "día",
      progreso: 40,
      total: 62,
      completada: false
    }
  ];

  // Obtener metas del contexto
  const metasDelContexto = estado.orden.map(id => estado.objetos[id]).filter(Boolean);
  const metasConvertidas = metasDelContexto.length > 0 ? convertirMetas(metasDelContexto) : [];

  // Combinar metas por defecto con metas del contexto, evitando duplicados
  const combinarMetas = () => {
    const metasFinales = [...metasPorDefecto];
    
    metasConvertidas.forEach(metaContexto => {
      // Solo agregar si no existe ya (por ID)
      const existeEnDefecto = metasFinales.find(m => m.id === metaContexto.id);
      if (!existeEnDefecto) {
        metasFinales.push(metaContexto);
      }
    });
    
    return metasFinales;
  };

  const [metas, setMetas] = useState(() => combinarMetas());

  // Estados para manejar la edición de descripciones
  const [metaEditando, setMetaEditando] = useState(null);
  const [descripcionTemporal, setDescripcionTemporal] = useState("");

  // Actualizar metas cuando el contexto cambie
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const metasDelContexto = estado.orden.map(id => estado.objetos[id]).filter(Boolean);
    const metasConvertidas = metasDelContexto.length > 0 ? convertirMetas(metasDelContexto) : [];
    
    const metasFinales = [...metasPorDefecto];
    
    metasConvertidas.forEach(metaContexto => {
      // Solo agregar si no existe ya (por ID)
      const existeEnDefecto = metasFinales.find(m => m.id === metaContexto.id);
      if (!existeEnDefecto) {
        metasFinales.push(metaContexto);
      }
    });
    
    setMetas(metasFinales);
  }, [estado]);

  // Función para borrar una meta
  const borrarMeta = (id) => {
    if (window.confirm('¿Estás seguro de que quieres borrar esta meta?')) {
      // Solo borrar del contexto si no es una meta por defecto (ID > 3)
      if (id > 3) {
        enviar({ tipo: "borrar", id: id.toString() });
      }
      
      // Actualizar estado local
      setMetas(metas.filter(meta => meta.id !== id));
    }
  };

  // Función para completar/descompletar una meta
  const toggleCompletar = (id) => {
    const meta = metas.find(m => m.id === id);
    if (meta) {
      const metaActualizada = {
        id: id.toString(),
        detalles: meta.descripcion,
        eventos: meta.cantidad,
        periodo: meta.frecuencia,
        icono: meta.icono,
        meta: meta.total,
        completado: meta.completada ? 0 : meta.total,
        plazo: "2030-01-01"
      };
      
      // Actualizar contexto
      enviar({ tipo: "actualizar", meta: metaActualizada });
      
      // Actualizar estado local
      setMetas(metas.map(m => 
        m.id === id ? { ...m, completada: !m.completada, progreso: m.completada ? 0 : m.total } : m
      ));
    }
  };

  // Función para incrementar progreso
  const incrementarProgreso = (id) => {
    const meta = metas.find(m => m.id === id);
    if (meta && meta.progreso < meta.total) {
      const nuevoProgreso = meta.progreso + 1;
      const metaActualizada = {
        id: id.toString(),
        detalles: meta.descripcion,
        eventos: meta.cantidad,
        periodo: meta.frecuencia,
        icono: meta.icono,
        meta: meta.total,
        completado: nuevoProgreso,
        plazo: "2030-01-01"
      };
      
      // Actualizar contexto
      enviar({ tipo: "actualizar", meta: metaActualizada });
      
      // Actualizar estado local
      setMetas(metas.map(m => 
        m.id === id ? { 
          ...m, 
          progreso: nuevoProgreso,
          completada: nuevoProgreso >= m.total 
        } : m
      ));
    }
  };

  // Función para iniciar la edición de una descripción
  const iniciarEdicion = (id, descripcionActual) => {
    setMetaEditando(id);
    setDescripcionTemporal(descripcionActual);
  };

  // Función para cancelar la edición
  const cancelarEdicion = () => {
    setMetaEditando(null);
    setDescripcionTemporal("");
  };

  // Función para guardar la descripción editada
  const guardarDescripcion = (id) => {
    if (!descripcionTemporal.trim()) {
      alert('La descripción no puede estar vacía');
      return;
    }

    const meta = metas.find(m => m.id === id);
    if (meta) {
      const metaActualizada = {
        id: id.toString(),
        detalles: descripcionTemporal.trim(),
        eventos: meta.cantidad,
        periodo: meta.frecuencia,
        icono: meta.icono,
        meta: meta.total,
        completado: meta.progreso,
        plazo: "2030-01-01"
      };
      
      // Solo actualizar contexto si no es meta por defecto
      if (id > 3) {
        enviar({ tipo: "actualizar", meta: metaActualizada });
      }
      
      // Actualizar estado local
      setMetas(metas.map(m => 
        m.id === id ? { ...m, descripcion: descripcionTemporal.trim() } : m
      ));
      
      // Salir del modo edición
      setMetaEditando(null);
      setDescripcionTemporal("");
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#333', marginBottom: '30px' }}>
        🎯 Mis Metas
      </h1>
      
      {metas.map((meta) => {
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
              
              {/* Detalle - Editable */}
              <div style={{ 
                color: '#000000', 
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                flex: 1
              }}>
                {metaEditando === meta.id ? (
                  // Modo edición
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%' }}>
                    <input
                      type="text"
                      value={descripcionTemporal}
                      onChange={(e) => setDescripcionTemporal(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          guardarDescripcion(meta.id);
                        } else if (e.key === 'Escape') {
                          cancelarEdicion();
                        }
                      }}
                      style={{
                        flex: 1,
                        padding: '6px 8px',
                        fontSize: '14px',
                        border: '2px solid #3b82f6',
                        borderRadius: '4px',
                        outline: 'none',
                        backgroundColor: 'white'
                      }}
                      autoFocus
                      placeholder="Describe tu meta..."
                    />
                    <button
                      onClick={() => guardarDescripcion(meta.id)}
                      style={{
                        padding: '4px 8px',
                        backgroundColor: '#10b981',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                      title="Guardar (Enter)"
                    >
                      ✓
                    </button>
                    <button
                      onClick={cancelarEdicion}
                      style={{
                        padding: '4px 8px',
                        backgroundColor: '#ef4444',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                      title="Cancelar (Esc)"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  // Modo vista
                  <div 
                    style={{ 
                      cursor: 'pointer',
                      padding: '4px',
                      borderRadius: '4px',
                      transition: 'background-color 0.2s ease',
                      flex: 1
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#f3f4f6';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                    }}
                    onClick={() => iniciarEdicion(meta.id, meta.descripcion)}
                    title="Click para editar"
                  >
                    {meta.descripcion}
                    <span style={{ 
                      marginLeft: '8px', 
                      color: '#9ca3af', 
                      fontSize: '12px' 
                    }}>
                      ✏️
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* SEGUNDA MITAD: Progreso + Botones (horizontal) */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              minWidth: '400px'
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

              {/* Botón de incrementar progreso */}
              <button 
                onClick={() => incrementarProgreso(meta.id)}
                disabled={meta.progreso >= meta.total}
                className="px-3 py-2 text-xs font-medium cursor-pointer"
                style={{ 
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  backgroundColor: meta.progreso >= meta.total ? '#e5e7eb' : '#3b82f6',
                  color: meta.progreso >= meta.total ? '#9ca3af' : 'white',
                  border: 'none',
                  boxShadow: '2px 2px 4px rgba(0,0,0,0.2), -1px -1px 2px rgba(255,255,255,0.9)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px'
                }}
                title="Incrementar progreso"
              >
                +
              </button>

              {/* Botón de completado */}
              <button 
                onClick={() => toggleCompletar(meta.id)}
                className="px-4 py-2 text-xs font-medium whitespace-nowrap cursor-pointer"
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

              {/* Botón de borrado ROJO */}
              <button 
                onClick={() => borrarMeta(meta.id)}
                className="px-3 py-2 text-xs font-medium cursor-pointer"
                style={{ 
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  border: 'none',
                  boxShadow: '3px 3px 6px rgba(239,68,68,0.4), -2px -2px 4px rgba(255,255,255,0.9), inset 1px 1px 2px rgba(255,255,255,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#dc2626';
                  e.target.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#ef4444';
                  e.target.style.transform = 'scale(1)';
                }}
                title="Borrar meta"
              >
                🗑️
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Lista;
