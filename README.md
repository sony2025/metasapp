# 🎯 MetasApp - Gestión Inteligente de Metas

Una aplicación web moderna para la gestión completa de metas personales con diseño neumórfico y funcionalidad CRUD completa.

## ✨ Características Principales

### 🎨 **Diseño Neumórfico Moderno**
- Efectos neumórficos en iconos, barras de progreso y botones
- Gradientes elegantes y sombras 3D
- Botones semiesféricos con efectos hover
- Interfaz responsive y elegante

### 🔄 **CRUD Completo**
- **✅ CREATE**: Formulario completo con 21 iconos disponibles
- **✅ READ**: Vista de lista con diseño horizontal optimizado
- **✅ UPDATE**: Edición inline de descripciones + incremento de progreso
- **✅ DELETE**: Eliminación con confirmación de seguridad

### 💾 **Persistencia de Datos**
- Almacenamiento local con localStorage
- Datos persisten entre sesiones
- Sincronización automática en tiempo real

### 🎯 **Funcionalidades Interactivas**
- **Edición inline**: Click en descripción para editar
- **Incremento de progreso**: Botón + para avanzar
- **Toggle completar**: Marcar metas como completadas
- **Borrado seguro**: Confirmación antes de eliminar

## 🚀 Tecnologías Utilizadas

- **React 17** - Framework principal
- **React Router** - Navegación SPA
- **React Context** - Gestión de estado global
- **TailwindCSS** - Estilos base
- **tailwindcss-neumorphism** - Efectos neumórficos
- **localStorage** - Persistencia de datos

## 📁 Estructura del Proyecto

```
src/
├── componentes/
│   ├── compartidos/        # Componentes reutilizables
│   │   ├── Layout.js       # Layout principal
│   │   ├── Aside.js        # Sidebar de navegación
│   │   └── Vinculo.tsx     # Links de navegación
│   └── privado/
│       ├── lista/          # Lista de metas
│       │   └── Lista.js    # Componente principal de lista
│       └── nueva/          # Creación de metas
│           └── Detalles.js # Formulario de creación
├── memoria/
│   └── Metas.js           # Context y estado global
├── servicios/
│   └── Metas.ts           # Servicios de API
└── tipos/
    └── MetaTipo.ts        # Definiciones TypeScript
```

## 🎨 Iconos Disponibles

La aplicación incluye 21 iconos para diferentes tipos de metas:

🏃‍♂️ 🏊‍♂️ ⛸️ 🎵 📚 💧 🚴‍♂️ 🧘‍♂️ 🎯 💪 🎨 🌱 🍎 😴 📝 🎸 🎤 ⚽ 💻 ✈️ 💵

## 🚦 Instalación y Uso

### Prerrequisitos
- Node.js 14+
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/sony2025/metasapp.git

# Instalar dependencias
cd metasapp
npm install

# Iniciar servidor de desarrollo
npm start
```

La aplicación estará disponible en `http://localhost:3000`

## 📖 Guía de Uso

### 1. **Ver Metas**
- Navega a "Mis Metas" en el sidebar
- Ve todas tus metas con progreso visual

### 2. **Crear Nueva Meta**
- Click en "Nueva Meta" en el sidebar
- Completa el formulario con:
  - Descripción de la meta
  - Frecuencia (día/semana/mes/año)
  - Cantidad por período
  - Meta total
  - Icono representativo

### 3. **Gestionar Metas Existentes**
- **Editar descripción**: Click en el texto de cualquier meta
- **Incrementar progreso**: Click en el botón azul "+"
- **Completar meta**: Click en "Completar"
- **Borrar meta**: Click en el botón rojo 🗑️

### 4. **Persistencia**
- Todos los cambios se guardan automáticamente
- Las metas persisten al cerrar y abrir la aplicación

## 🎯 Funcionalidades Destacadas

### **Edición Inline Intuitiva**
- Click en cualquier descripción para editarla
- Usar Enter para guardar o Escape para cancelar
- Validación automática de campos vacíos

### **Gestión Visual de Progreso**
- Barras de progreso con gradientes
- Números de progreso claros (ej: "5 de 52")
- Indicadores visuales de metas completadas

### **Interacciones Fluidas**
- Efectos hover en todos los botones
- Transiciones suaves en cambios de estado
- Feedback visual inmediato

## 🏆 Demostración de Funcionalidades

### Metas de Ejemplo Incluidas:
1. **🏃‍♂️ Caminar 30 minutos** - 1/día (5 de 52 completadas)
2. **📚 Leer libros** - 6/año (0 de 12 completadas) 
3. **💧 Tomar vasos de agua** - 8/día (40 de 62 completadas)

### Casos de Uso:
- **Fitness**: Rutinas de ejercicio, pasos diarios
- **Educación**: Libros leídos, cursos completados
- **Hábitos**: Hidratación, meditación, sleep tracking
- **Proyectos**: Metas profesionales, objetivos personales

## 📧 Contacto

Desarrollado por **Sony** para el curso de desarrollo web.

---

### 🎓 **Para el Instructor**

Esta aplicación demuestra:
- ✅ **React completo** con hooks y context
- ✅ **Gestión de estado** avanzada
- ✅ **CRUD funcional** con persistencia
- ✅ **Diseño moderno** y responsive
- ✅ **Buenas prácticas** de desarrollo
- ✅ **Arquitectura escalable**
