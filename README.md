# AdoptMe API

Backend del proyecto **AdoptMe**, una plataforma de adopción de mascotas construida con Node.js, Express y MongoDB.

Repositorio: [https://github.com/emilianocabrera90/backendFinal](https://github.com/emilianocabrera90/backendFinal)

---

## 🛠 Tecnologías usadas

- Node.js
- Express
- MongoDB + Mongoose
- dotenv
- Mocha + Chai (tests)
- Swagger (documentación de API)
- cookie-parser

---

## ⚙️ Configuración

1. Clonar el repositorio:

```bash
git clone https://github.com/emilianocabrera90/backendFinal.git
cd backendFinal


Instalar dependencias:

npm install

Crear un archivo .env en la raíz con las variables:

PORT=8080
MONGO_URI=mongodb://127.0.0.1:27017/adoptme
NODE_ENV=development


Levantar el servidor en modo desarrollo:

npm run dev


El servidor correrá en http://localhost:8080.

📚 Endpoints
Users
Método	Ruta	Descripción
GET	/api/users	Listar todos los usuarios
GET	/api/users/:uid	Obtener usuario por ID
Pets
Método	Ruta	Descripción
GET	/api/pets	Listar todas las mascotas
GET	/api/pets/:pid	Obtener mascota por ID
Adoptions
Método	Ruta	Descripción
GET	/api/adoptions	Listar todas las adopciones
GET	/api/adoptions/:aid	Obtener adopción por ID
POST	/api/adoptions/:uid/:pid	Crear una adopción (usuario y mascota por ID)
Sessions (si aplica)
Método	Ruta	Descripción
POST	/api/sessions/login	Iniciar sesión
POST	/api/sessions/logout	Cerrar sesión
📄 Documentación Swagger

Accede a la documentación completa de la API:

http://localhost:8080/api/docs


Debe estar linkeada a los archivos .yaml en la carpeta docs.

✅ Tests

Para correr los tests automáticos:

npm test


Los tests verifican endpoints de adopciones, creación de usuarios, mascotas y validaciones de errores.

Todos los tests deben pasar para confirmar el correcto funcionamiento.

🗂 Estructura del proyecto
src/
  controllers/
    users.controller.js
    pets.controller.js
    adoptions.controller.js
    sessions.controller.js
  routes/
    users.router.js
    pets.router.js
    adoptions.router.js
    sessions.router.js
  dao/
    models/
      user.model.js
      pet.model.js
      adoption.model.js
  dto/
    user.dto.js
docs/
  *.yaml
.env
package.json