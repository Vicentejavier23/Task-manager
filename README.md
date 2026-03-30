# Task Manager 📋(MVP)

Aplicación Full Stack para gestión de tareas con autenticación JWT.

## 🛠️ Tech Stack

**Backend**
- Node.js + Express
- SQLite (better-sqlite3)
- JWT (jsonwebtoken)
- bcryptjs

**Frontend**
- HTML, CSS, JavaScript vanilla
- Fetch API

## ✨ Funcionalidades

- ✅ Registro e inicio de sesión con JWT
- ✅ Crear, ver y eliminar tareas
- ✅ Cambiar estado (pendiente/completado)
- ✅ Contraseñas hasheadas con bcrypt

## 🚀 Cómo ejecutar

1. Clona el repositorio
2. Instala dependencias
3. Configura variables de entorno
4. Inicia el servidor
```bash
cd backend
npm install
cp .env.example .env  # configura tus variables
npm run dev
```

5. Abre `frontend/index.html` en el navegador

## 🔐 Variables de entorno

Crea `backend/.env`:
```
PORT=3000
JWT_SECRET=tu_clave_secreta
```
```

---

## 📦 Crear .env.example

Crea `backend/.env.example` — versión sin datos reales:
```
PORT=3000
JWT_SECRET=tu_clave_secreta_aqui