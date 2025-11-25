# 🔍 Cómo obtener las variables de entorno desde pgAdmin

## 1. POSTGRES_USER (Usuario)
- Abre pgAdmin
- En el panel izquierdo, busca "Servers"
- Haz clic derecho en tu servidor → "Properties"
- Ve a la pestaña "Connection"
- **Username** = tu `POSTGRES_USER`
  - Comúnmente es: `postgres` (por defecto)

## 2. POSTGRES_HOST (Servidor)
- En la misma ventana "Properties" → "Connection"
- **Host name/address** = tu `POSTGRES_HOST`
  - Si es local: `localhost` o `127.0.0.1`
  - Si es remoto: la IP o dominio del servidor

## 3. POSTGRES_PORT (Puerto)
- En la misma ventana "Properties" → "Connection"
- **Port** = tu `POSTGRES_PORT`
  - Por defecto PostgreSQL usa: `5432`

## 4. POSTGRES_PASSWORD (Contraseña)
- Esta es la contraseña que usas para conectarte en pgAdmin
- Cuando abres pgAdmin te pide una contraseña → ESA es tu `POSTGRES_PASSWORD`
- Si guardaste la contraseña, es la que configuraste al instalar PostgreSQL

## 5. POSTGRES_DATABASE (Nombre de la base de datos)
- En pgAdmin, panel izquierdo:
  - Servers → PostgreSQL → Databases
  - Verás una lista de bases de datos
  - Busca el nombre de tu base de datos (ejemplo: `veterinaria`, `clinica_vet`, etc.)
  - **Ese nombre** = tu `POSTGRES_DATABASE`

---

## 📸 Ejemplo Visual:

```
pgAdmin Panel Izquierdo:
│
├─ Servers
│  └─ PostgreSQL 14 (o tu versión)  ← Click derecho aquí → Properties
│     ├─ Databases
│     │  ├─ postgres (base por defecto)
│     │  └─ veterinaria  ← ESTE ES TU POSTGRES_DATABASE
│     ├─ Login/Group Roles
│     └─ Tablespaces
```

---

## ✅ Pasos Rápidos:

1. **Abre pgAdmin**
2. **Click derecho en tu servidor** (donde dice PostgreSQL)
3. **Properties → Connection tab**
   - Ahí verás: Username, Host, Port
4. **Expande "Databases"** en el panel izquierdo
   - Busca el nombre de tu base de datos
5. **La contraseña** es la que usas para entrar a pgAdmin

---

## 🧪 Prueba tu configuración:

Una vez tengas los datos correctos en `.env.local`, ejecuta:

```bash
node test-db.js
```

Si conecta exitosamente, verás:
```
✅ Conexión exitosa!
📅 Fecha/hora del servidor: ...
🐘 PostgreSQL: ...
📊 Tablas en la base de datos:
  - mascotas
  - veterinarios
  - citas
```

---

## ❓ ¿Cómo saber si la contraseña es correcta?

Si puedes abrir pgAdmin y ver tus bases de datos SIN que te pida contraseña cada vez:
- Significa que guardaste la contraseña
- Intenta con las contraseñas comunes que usas
- O la que configuraste al instalar PostgreSQL

Si te pide contraseña cada vez que abres el servidor en pgAdmin:
- **ESA** es tu `POSTGRES_PASSWORD`
