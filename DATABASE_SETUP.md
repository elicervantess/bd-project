# Guía de Configuración PostgreSQL

## 🚀 Pasos para conectar con PostgreSQL

### 1. Asegúrate de que PostgreSQL esté corriendo
```bash
# macOS
brew services start postgresql@14

# O verifica el estado
brew services list
```

### 2. Crea la base de datos (si no existe)
```bash
psql -U postgres -c "CREATE DATABASE veterinaria;"
```

### 3. Ejecuta el schema SQL
```bash
psql -U postgres -d veterinaria -f database/schema.sql
```

### 4. Configura las variables de entorno
Edita `.env.local` con tus credenciales:
```
POSTGRES_USER=postgres
POSTGRES_HOST=localhost
POSTGRES_DATABASE=veterinaria
POSTGRES_PASSWORD=tu_contraseña
POSTGRES_PORT=5432
```

### 5. Prueba la conexión
```bash
node test-db.js
```

### 6. Inicia el servidor de desarrollo
```bash
npm run dev
```

## 📡 Endpoints API Disponibles

### Mascotas
- `GET /api/mascotas` - Lista todas las mascotas
- `GET /api/mascotas?nombre=Max` - Buscar por nombre
- `POST /api/mascotas` - Crear mascota
- `GET /api/mascotas/[id]` - Obtener mascota por ID
- `PUT /api/mascotas/[id]` - Actualizar mascota
- `DELETE /api/mascotas/[id]` - Eliminar mascota

### Ejemplo de uso desde el frontend:
```javascript
// Obtener todas las mascotas
const response = await fetch('/api/mascotas');
const data = await response.json();
console.log(data.data); // Array de mascotas

// Crear nueva mascota
const response = await fetch('/api/mascotas', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    nombre: 'Firulais',
    especie: 'Perro',
    raza: 'Mestizo',
    edad: 4,
    dueno: 'Ana López'
  })
});
```

## 🔧 Comandos útiles

```bash
# Acceder a PostgreSQL
psql -U postgres -d veterinaria

# Ver tablas
\dt

# Ver contenido de una tabla
SELECT * FROM mascotas;

# Salir
\q
```

## 📊 Estructura de la Base de Datos

- **mascotas**: Información de las mascotas registradas
- **veterinarios**: Profesionales disponibles
- **citas**: Programación de consultas
- **historial_medico**: Registro médico de cada mascota

## ⚠️ Solución de Problemas

Si tienes error de conexión:
1. Verifica que PostgreSQL esté corriendo
2. Confirma las credenciales en `.env.local`
3. Asegúrate de que la base de datos exista
4. Verifica el puerto (por defecto 5432)
