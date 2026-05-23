# Sistema de Autenticación JWT con Express y React

Este es un proyecto completo que implementa un **Sistema de Autenticación y Autorización basado en JWT (JSON Web Tokens)** con roles de usuario (`user`, `moderator`, `admin`). El proyecto está estructurado en un backend (API REST) y un frontend (Single Page Application).

---

## 🛠️ Tecnologías Utilizadas

### Backend (`/backend`)
*   **Node.js & Express** - Framework para la creación del servidor y enrutamiento de la API.
*   **Sequelize ORM** - Para la interacción con la base de datos SQL.
*   **MySQL (mysql2)** - Motor de base de datos relacional.
*   **JSON Web Tokens (jsonwebtoken)** - Para la generación y verificación de tokens de acceso y de actualización (Refresh Tokens).
*   **Bcrypt.js** - Para el cifrado seguro de contraseñas de usuarios.
*   **CORS** - Middleware para permitir la comunicación segura entre el frontend y el backend.

### Frontend (`/frontend`)
*   **React & Vite** - Librería para la interfaz de usuario y herramienta de compilación ultra rápida.
*   **React Router DOM (v6)** - Para el manejo de rutas protegidas y navegación.
*   **Axios** - Cliente HTTP para consumir la API REST del backend.

---

## 📦 Configuración e Instalación

### Requisitos Previos
*   [Node.js](https://nodejs.org/) (versión v16 o superior recomendada)
*   [MySQL](https://www.mysql.com/) corriendo localmente o en un contenedor de Docker.
*   Una base de datos vacía creada en tu servidor MySQL (ej. `jwt_auth_db`).

---

### 1. Configuración del Backend

1.  Navega a la carpeta del backend:
    ```bash
    cd backend
    ```
2.  Instala las dependencias:
    ```bash
    npm install
    ```
3.  Copia el archivo de ejemplo para las variables de entorno:
    ```bash
    cp .env.example .env
    ```
    *(En Windows puedes usar: `copy .env.example .env`)*
4.  Abre el archivo `.env` recién creado y configúralo con tus credenciales de MySQL y secretos de JWT deseados:
    ```env
    DB_HOST=localhost
    DB_USER=tu_usuario_mysql
    DB_PASSWORD=tu_contraseña_mysql
    DB_NAME=jwt_auth_db
    DB_PORT=3306

    JWT_SECRET=tu_jwt_secret_muy_seguro_aqui
    JWT_EXPIRATION=900
    JWT_REFRESH_SECRET=tu_refresh_secret_muy_seguro_aqui
    JWT_REFRESH_EXPIRATION=86400

    PORT=8080
    ```
5.  Inicia el servidor backend en modo desarrollo:
    ```bash
    npm start
    ```
    *El servidor se ejecutará en http://localhost:8080 y sincronizará la base de datos automáticamente, insertando los roles iniciales (`user`, `moderator`, `admin`).*

---

### 2. Configuración del Frontend

1.  Navega a la carpeta del frontend:
    ```bash
    cd ../frontend
    ```
2.  Instala las dependencias:
    ```bash
    npm install
    ```
3.  Inicia el servidor de desarrollo de Vite:
    ```bash
    npm run dev
    ```
    *El frontend estará accesible en http://localhost:5173.*

---

## 🔒 Rutas de la API y Funcionalidades

### Autenticación (`/api/auth`)
*   `POST /api/auth/signup` - Registro de nuevos usuarios con rol opcional.
*   `POST /api/auth/signin` - Inicio de sesión (retorna token de acceso, refresh token y datos del usuario).

### Acceso a Recursos según Roles (`/api/test`)
*   `GET /api/test/all` - Contenido público para cualquier visitante.
*   `GET /api/test/user` - Acceso exclusivo para usuarios autenticados.
*   `GET /api/test/mod` - Acceso exclusivo para usuarios con rol `moderator`.
*   `GET /api/test/admin` - Acceso exclusivo para usuarios con rol `admin`.
