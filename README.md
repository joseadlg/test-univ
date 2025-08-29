# Sistema de Administración Académica - Universidad Kirei

## Configuración de Supabase Self-Hosted

### Paso 1: Configurar Variables de Entorno

1. Edita el archivo `.env` en la raíz del proyecto
2. Reemplaza las siguientes variables con los datos de tu instancia:

```env
VITE_SUPABASE_URL=http://tu-servidor:8000
VITE_SUPABASE_ANON_KEY=tu-clave-anonima
```

### Paso 2: Obtener las Credenciales

Para obtener las credenciales de tu instancia autoalojada:

1. **URL de Supabase**: 
   - Si está en tu máquina local: `http://localhost:8000`
   - Si está en un servidor: `https://tu-dominio.com` o `http://tu-ip:8000`

2. **Clave Anónima (anon key)**:
   - Busca en tu configuración de Supabase el archivo `config.toml` o `.env`
   - La clave anónima suele estar etiquetada como `ANON_KEY` o `SUPABASE_ANON_KEY`

### Paso 3: Verificar Conectividad

Una vez configuradas las variables:

1. Reinicia el servidor de desarrollo
2. Verifica el indicador de conexión en el header de la aplicación
3. Si aparece "Conectado a Supabase" en verde, la conexión es exitosa

### Paso 4: Configurar CORS (Si es necesario)

Si tienes problemas de CORS, agrega estas configuraciones a tu instancia de Supabase:

```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization, apikey
```

### Requisitos de Red

**Importante**: Tu instancia de Supabase debe ser accesible desde internet público para que WebContainer pueda conectarse. Si está en tu red local, considera:

1. **Exponer el puerto** usando ngrok o similar
2. **Configurar port forwarding** en tu router
3. **Usar un VPS** para alojar Supabase

### Estructura de Base de Datos Sugerida

Una vez conectado, puedes crear las siguientes tablas en tu Supabase:

```sql
-- Tabla de usuarios (estudiantes y administradores)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('student', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla de estudiantes
CREATE TABLE students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  student_id TEXT UNIQUE NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  mother_last_name TEXT NOT NULL,
  career TEXT NOT NULL,
  enrollment_semester TEXT NOT NULL,
  current_semester INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'Activo',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla de programas académicos
CREATE TABLE academic_programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Solución de Problemas

Si no puedes conectarte:

1. **Verifica que tu instancia esté ejecutándose**
2. **Confirma que el puerto esté abierto** (usualmente 8000)
3. **Revisa los logs** de tu instancia de Supabase
4. **Prueba la conexión** desde tu navegador visitando la URL directamente

### Alternativa: Supabase Cloud

Si tienes dificultades con la instancia autoalojada, considera usar Supabase Cloud temporalmente para desarrollo, ya que está optimizado para este tipo de integraciones.