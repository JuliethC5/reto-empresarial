# 🧳 Sistema de Gestión de Solicitudes de Viaje

Este proyecto es una solución web que permite a los empleados registrar solicitudes de viaje y al área administrativa dar seguimiento a cada una, adjuntar cotizaciones y consultar la trazabilidad del proceso.

---

## ✅ Funcionalidades Implementadas

### 👥 Autenticación de Usuario
- Simulación de login para solicitantes y administradores.
- Redirección a diferentes vistas según el rol.

### 📋 Registro de Solicitudes
- Formulario con los siguientes campos:
  - Nombre del solicitante
  - Fecha de inicio y fin del viaje
  - Destino y observaciones
  - Estado de la solicitud
- Validación de campos obligatorios

### 🔄 Flujo de Estados con Trazabilidad
- Estados posibles:
  - Solicitado
  - En revisión
  - En ejecución (permite subir cotizaciones)
  - Aprobado por el usuario
  - Cerrado
- Cada cambio de estado se registra con fecha/hora en el historial.

### 📁 Carga de Documentos
- Permite adjuntar cotizaciones en la fase "En ejecución".

### 🗂️ Consulta y Trazabilidad (Panel Administrador)
- Visualización de todas las solicitudes guardadas.
- Filtros por nombre y estado.
- Línea de tiempo / historial por solicitud.

### 💾 Almacenamiento
- Toda la información se gestiona con `localStorage` (sin backend).

---

## 🧱 Estructura del Proyecto

```
├── index.html                 # Seleccion de login
├── login_solicitante.html     # login para usuarios solicitantes
├── solicitud.html             # Formulario para usuarios solicitantes
├── login_admin.html           # login para usuarios administradores
├── admin.html                 # Panel de administración (consulta y trazabilidad)
├── CSS/
│   ├── style.css              # Estilos generales
├── JS/
│   ├── guardarSolicitud.js    # Lógica para registrar solicitudes y estados
│   ├── historialEstado.js     # Visualización de solicitudes con historial
│   └── listarSolicitudes.js   # Visualización de solicitudes con filtros 

```

---

## 📌 Próximos Pasos

- Implementar exportación a PDF o Excel
- Agregar login con persistencia de sesión
- Conectar a una base de datos real (ej. Firebase o backend Express)

---

## 📖 Cómo usar

1. Abre `solicitud.html` para registrar solicitudes.
2. Abre `admin.html` para consultar el listado como administrador.
3. Asegúrate de tener `localStorage` habilitado en tu navegador.

---

Realizado por: julieth amanda cisneros guatibonza

© 2025 - Proyecto académico para simulación de Fábrica de Software