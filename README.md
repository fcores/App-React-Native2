# 👥 Gestor de Usuarios de Prueba

Aplicación móvil desarrollada con **React Native + Expo + Redux Toolkit** para gestionar usuarios utilizando la API de Reqres.in.

[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-blue)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-54.0.0-black)](https://expo.dev/)
[![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2.11.0-purple)](https://redux-toolkit.js.org/)

---

## 📋 Descripción

**Gestor de Usuarios de Prueba** es una aplicación móvil que permite visualizar y crear usuarios consumiendo la API REST de **Reqres.in**. Implementa arquitectura limpia con Redux Toolkit para gestión de estado global, manejo profesional de errores y una interfaz moderna con React Native Paper.

---

## ✨ Características Principales

- 👤 **Listado de usuarios** - Visualiza usuarios de Reqres.in con avatar, nombre y email
- ➕ **Crear usuarios** - Formulario validado con campos name y job
- 🔄 **Estados de carga** - Indicadores visuales durante peticiones (GET/POST)
- ❌ **Manejo de errores** - Banners y snackbars informativos
- ✅ **Validación completa** - Campos obligatorios con mensajes claros
- 📧 **Email generado** - Genera emails localmente para usuarios creados
- 🖼️ **Avatares inteligentes** - Muestra foto de la API o iniciales como fallback
- 🔝 **Ordenamiento óptimo** - Usuarios nuevos aparecen al inicio de la lista
- ⚡ **Redux Toolkit** - Gestión de estado con async thunks
- 🎨 **UI moderna** - Componentes Material Design con React Native Paper

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **React Native** | `0.81.5` | Framework para aplicaciones móviles nativas |
| **Expo** | `~54.0.0` | Plataforma de desarrollo React Native |
| **Redux Toolkit** | `^2.11.0` | Gestión de estado global simplificada |
| **React Redux** | `^9.2.0` | Binding de Redux para React |
| **React Native Paper** | `^5.14.5` | Componentes UI Material Design |
| **React** | `19.1.0` | Librería UI base |

---

## 📁 Estructura del Proyecto

```
TPReactNative2/
├── App.js                              # Componente raíz con Redux Provider
├── src/
│   ├── screens/
│   │   ├── UserManagerScreen.js       # Pantalla principal
│   │   └── HomeScreen.js              # [Legacy] MiniBlog (opcional)
│   ├── components/
│   │   └── users/
│   │       ├── UserList.js            # FlatList de usuarios
│   │       ├── UserItem.js            # Card individual con avatar
│   │       └── UserForm.js            # Formulario de creación
│   ├── features/
│   │   ├── users/
│   │   │   └── usersSlice.js          # Redux slice con thunks
│   │   └── posts/
│   │       └── postsSlice.js          # [Legacy] Para MiniBlog
│   └── store/
│       └── store.js                   # Configuración del store de Redux
├── package.json                        # Dependencias del proyecto
├── .gitignore                          # Archivos ignorados por Git
└── README.md                           # Esta documentación
```

### Arquitectura de Componentes

```
UserManagerScreen (Container)
    ├─→ UserList (Presentational)
    │     └─→ UserItem (Presentational)
    │           ├─ Avatar.Image / Avatar.Text
    │           ├─ Card.Title
    │           └─ Chip (job)
    │
    └─→ UserForm (Controlled Component)
          ├─ TextInput (name)
          ├─ TextInput (job)
          └─ Button (submit)
```

---

## 🚀 Instalación y Ejecución

### Requisitos Previos

- **Node.js** v16 o superior
- **npm** o **yarn**
- **Expo Go** instalado en tu dispositivo móvil:
  - [Android - Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
  - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/fcores/App-React-Native2.git
cd App-React-Native2
```

2. **Cambiar a la rama de desarrollo**
```bash
git checkout dev
```

3. **Instalar dependencias**
```bash
npm install
```

4. **Iniciar el servidor de desarrollo**
```bash
npm start
```

5. **Ejecutar en tu dispositivo**
   - Abre **Expo Go** en tu teléfono
   - Escanea el código QR que aparece en la terminal
   - La app se cargará automáticamente en tu dispositivo

---

## 📱 Comandos Disponibles

```bash
npm start          # Inicia el servidor de desarrollo de Expo
npm run android    # Abre en emulador Android
npm run ios        # Abre en simulador iOS (solo macOS)
npm run web        # Abre en navegador web
```

---

## 🔌 API Utilizada - Reqres.in

La aplicación consume la API pública de **Reqres.in**:

### Endpoints

| Método | Endpoint | Descripción | Respuesta |
|--------|----------|-------------|-----------|
| **GET** | `/api/users?page=1` | Obtiene lista de usuarios | `{ page, per_page, total, data: [...] }` |
| **POST** | `/api/users` | Crea un usuario ficticio | `{ id, name, job, createdAt }` |

### Ejemplo de Respuesta GET

```json
{
  "page": 1,
  "per_page": 6,
  "total": 12,
  "data": [
    {
      "id": 1,
      "email": "george.bluth@reqres.in",
      "first_name": "George",
      "last_name": "Bluth",
      "avatar": "https://reqres.in/img/faces/1-image.jpg"
    }
  ]
}
```

### Ejemplo de Request/Response POST

**Request:**
```json
{
  "name": "María López",
  "job": "Designer"
}
```

**Response:**
```json
{
  "id": "123",
  "name": "María López",
  "job": "Designer",
  "createdAt": "2025-11-29T12:00:00.000Z"
}
```

> **Nota:** Reqres.in es una API de prueba. Los datos creados no persisten en el servidor real, pero la app los mantiene en el estado local de Redux.

---

## 📖 Cómo Funciona

### Flujo de Datos con Redux

```
1. Usuario abre la app
   ↓
2. useEffect() dispara dispatch(fetchUsers())
   ↓
3. usersSlice.js ejecuta thunk fetchUsers
   ↓
4. Estado: status = 'loading'
   UI muestra: "Cargando usuarios…" con ActivityIndicator
   ↓
5. Fetch API: GET https://reqres.in/api/users?page=1
   ↓
6. Respuesta exitosa
   Estado: status = 'succeeded', items = [...usuarios de la API]
   ↓
7. React re-renderiza → UserList muestra los usuarios
   ↓
8. Usuario completa formulario:
   - Nombre: "Juan Pérez"
   - Trabajo: "Desarrollador"
   ↓
9. Validación local → dispatch(createUser({ name, job }))
   ↓
10. usersSlice.js ejecuta thunk createUser
    Estado: createStatus = 'loading'
    ↓
11. Fetch API: POST https://reqres.in/api/users
    ↓
12. Respuesta exitosa: { id, name, job, createdAt }
    ↓
13. Redux: state.items.unshift(newUser) → agrega al INICIO
    ↓
14. UI actualiza:
    - Nuevo usuario aparece arriba
    - Snackbar verde: "✅ Usuario creado exitosamente"
    - Formulario se limpia automáticamente
```

### Estado de Redux

```javascript
{
  users: {
    items: [],                 // Array de usuarios
    status: 'idle',            // 'idle' | 'loading' | 'succeeded' | 'failed'
    createStatus: 'idle',      // Estado separado para operación POST
    error: null,               // Error de GET
    createError: null          // Error de POST
  }
}
```

### Mapeo de Estados a UI

| Estado | Componente UI Mostrado |
|--------|------------------------|
| `status: 'loading'` | Card con `<ActivityIndicator>` y texto "Cargando usuarios…" |
| `status: 'succeeded'` | `<UserList>` con todos los usuarios en un FlatList |
| `status: 'failed'` | `<Banner>` rojo con botón "Reintentar" |
| `createStatus: 'loading'` | Botón deshabilitado + texto "Creando usuario…" |
| `createStatus: 'succeeded'` | `<Snackbar>` verde + formulario limpio |
| `createStatus: 'failed'` | `<Snackbar>` rojo con mensaje de error |

---

## 🧩 Componentes Principales

### `usersSlice.js` - Redux Slice

Maneja toda la lógica de estado de usuarios:

**Async Thunks:**
- `fetchUsers(page)` - GET de usuarios desde la API
- `createUser({ name, job })` - POST para crear usuario

**Reducers:**
- `clearCreateError()` - Limpia errores de creación

**Estado:**
```javascript
{
  items: [],
  status: 'idle' | 'loading' | 'succeeded' | 'failed',
  createStatus: 'idle' | 'loading' | 'succeeded' | 'failed',
  error: null,
  createError: null
}
```

### `UserManagerScreen.js` - Contenedor Principal

Pantalla principal que:
- Conecta con Redux usando `useSelector` y `useDispatch`
- Dispara `fetchUsers()` al montar el componente
- Maneja `handleCreateUser()`
- Muestra estados de carga, error y éxito
- Orquesta `<UserList>` y `<UserForm>`

### `UserList.js` - Lista de Usuarios

Componente presentacional que:
- Recibe array de usuarios como prop
- Renderiza `<FlatList>` con `<UserItem>`
- Muestra mensaje si la lista está vacía

### `UserItem.js` - Card de Usuario

Componente presentacional que:
- Muestra `<Avatar.Image>` si existe, sino `<Avatar.Text>` con iniciales
- Muestra nombre completo como título
- Muestra email como subtítulo
- Muestra `<Chip>` con el job si existe
- Muestra ID del usuario

### `UserForm.js` - Formulario de Creación

Componente controlado que:
- Gestiona estado local de `name` y `job`
- Valida campos obligatorios
- Dispara `onSubmit({ name, job })` al enviar
- Deshabilita campos durante la creación
- Limpia formulario tras éxito

---

## 🎨 Diseño y UX

### Componentes de React Native Paper

| Componente | Uso |
|------------|-----|
| `Surface` | Contenedores con elevación (header, formulario) |
| `Card` | Tarjetas para cada usuario |
| `Avatar.Image` | Foto del usuario desde la API |
| `Avatar.Text` | Iniciales cuando no hay foto |
| `TextInput` | Campos de formulario con modo `outlined` |
| `Button` | Botón de envío con estados loading/disabled |
| `Chip` | Etiqueta para mostrar el trabajo (job) |
| `Snackbar` | Notificaciones temporales de éxito/error |
| `Banner` | Alertas persistentes con acciones |
| `ActivityIndicator` | Indicadores de carga animados |

### Paleta de Colores

```javascript
// Color principal
primary: '#1976d2'      // Azul Material Design

// Estados
success: '#388e3c'      // Verde para éxito
error: '#d32f2f'        // Rojo para errores
loading: '#1976d2'      // Azul para carga
background: '#f5f5f5'   // Gris claro para fondo

// Acentos
chipBg: '#e3f2fd'       // Azul muy claro
headerSubtitle: '#bbdefb' // Azul claro
```

---

## 🔍 Patrones de Arquitectura

### 1. Feature-Based Organization
Cada feature tiene su propia carpeta con su Redux slice:
```
features/
  ├── users/        ← Gestor de Usuarios
  └── posts/        ← MiniBlog (legacy)
```

### 2. Separation of Concerns
- **Slices** → Lógica de estado y comunicación con API
- **Screens** → Contenedores inteligentes conectados a Redux
- **Components** → Componentes presentacionales reutilizables

### 3. Async Thunks Pattern
```javascript
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (page = 1, { rejectWithValue }) => {
    try {
      const response = await fetch(`https://reqres.in/api/users?page=${page}`);
      if (!response.ok) throw new Error('Error al obtener usuarios');
      const data = await response.json();
      return data.data; // Solo el array de usuarios
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
```

### 4. Inmutabilidad con Immer
Redux Toolkit usa Immer internamente, permitiendo código "mutable":
```javascript
// En extraReducers:
.addCase(createUser.fulfilled, (state, action) => {
  state.items.unshift(newUser); // ✅ Seguro gracias a Immer
})
```

### 5. Controlled Components
Los formularios usan estado local para control inmediato:
```javascript
const [name, setName] = useState('');
<TextInput value={name} onChangeText={setName} />
```

---

## 🐛 Solución de Problemas

### Error: "Project is incompatible with this version of Expo Go"
**Solución:**
- Verifica que `package.json` tenga `expo: ~54.0.0`
- Actualiza Expo Go en tu dispositivo a la última versión
- Ejecuta `npm install` nuevamente

### Error: "Cannot find module"
**Solución:**
```bash
# Limpia caché y reinstala
rm -rf node_modules package-lock.json
npm install
```

### Puerto 8081 ya está en uso
**Solución en Windows:**
```bash
netstat -ano | findstr :8081
taskkill /PID <PID> /F
```

**Solución en Linux/Mac:**
```bash
kill -9 $(lsof -t -i:8081)
```

### Error de red "Network request failed"
**Solución:**
- Verifica tu conexión a internet
- Asegúrate de que el dispositivo y PC estén en la misma red WiFi
- Desactiva VPN si está activada
- En Android, verifica permisos de red en configuración

### Usuarios no se muestran
**Solución:**
- Abre Redux DevTools (F12 en navegador web)
- Verifica el estado: `state.users.items`
- Revisa la consola de Expo para errores de API
- Prueba el endpoint manualmente: https://reqres.in/api/users?page=1

### Avatar.Text no muestra iniciales
**Solución:**
- Verifica que el usuario tenga `name` o `first_name/last_name`
- Revisa la función `getInitials()` en `UserItem.js`

---

## 📚 Recursos Adicionales

### Documentación Oficial
- 📖 [React Native Documentation](https://reactnative.dev/docs/getting-started)
- 📖 [Expo Documentation](https://docs.expo.dev/)
- 📖 [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- 📖 [React Native Paper](https://callstack.github.io/react-native-paper/)
- 📖 [Reqres.in API Docs](https://reqres.in/)

### Tutoriales Útiles
- [Redux Toolkit Tutorial](https://redux-toolkit.js.org/tutorials/overview)
- [React Native Tutorial](https://reactnative.dev/docs/tutorial)
- [Async Thunks Guide](https://redux-toolkit.js.org/api/createAsyncThunk)
- [React Native Paper Components](https://callstack.github.io/react-native-paper/docs/components/ActivityIndicator)

---

## 🚀 Próximas Mejoras Sugeridas

### Funcionalidades
- [ ] **Paginación** - Cargar más usuarios (page 2, 3, etc.)
- [ ] **Búsqueda local** - Filtrar usuarios por nombre/email
- [ ] **Editar usuario** - Actualizar datos (simulado)
- [ ] **Eliminar usuario** - Remover del estado local
- [ ] **Pull to refresh** - Actualizar lista arrastrando hacia abajo
- [ ] **Modo offline** - Persistencia con AsyncStorage

### UX/UI
- [ ] **Animaciones** - LayoutAnimation al agregar usuarios
- [ ] **Skeleton loaders** - Placeholders durante carga
- [ ] **Modo oscuro** - Tema dark con React Native Paper
- [ ] **Navegación** - React Navigation para múltiples pantallas
- [ ] **Gestos** - Swipe para eliminar usuarios

### Técnicas
- [ ] **Tests unitarios** - Jest + React Testing Library
- [ ] **Tests E2E** - Detox para flujos completos
- [ ] **TypeScript** - Tipado estático
- [ ] **Internationalization** - Soporte multiidioma
- [ ] **Performance** - React.memo, useMemo, useCallback

---

## 👨‍💻 Desarrollo

### Sobre el Proyecto

Este proyecto fue desarrollado como **Trabajo Práctico - Consigna 2** de la materia **Desarrollo de Aplicaciones** (UADE).

**Consigna implementada:** Gestor de Usuarios de Prueba  
**API utilizada:** Reqres.in  
**Fecha:** Noviembre 2025

### Estructura de Ramas

| Rama | Descripción |
|------|-------------|
| `main` / `master` | Rama principal estable |
| `dev` | Rama de desarrollo activa (recomendada) |

### Guía de Contribución

Para contribuir al proyecto:

```bash
# 1. Clonar y cambiar a dev
git checkout dev
git pull origin dev

# 2. Crear rama de feature
git checkout -b feature/nombre-funcionalidad

# 3. Hacer cambios y commit
git add .
git commit -m "feat: descripción del cambio"

# 4. Push y Pull Request
git push origin feature/nombre-funcionalidad
```

### Convenciones de Commits

Usamos [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: nueva funcionalidad
fix: corrección de bug
docs: cambios en documentación
style: formateo, puntos y comas faltantes, etc.
refactor: refactorización de código
test: agregar tests
chore: mantenimiento
```

---

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la **Licencia MIT**.

---

## 📞 Contacto

**Desarrollado por:** Facundo Cores  
**Repositorio:** [github.com/fcores/App-React-Native2](https://github.com/fcores/App-React-Native2)  
**Universidad:** UADE - Desarrollo de Aplicaciones  
**Año:** 2025

---

## 🙏 Agradecimientos

- **Reqres.in** - Por proporcionar una API de prueba gratuita y confiable
- **Expo Team** - Por facilitar el desarrollo React Native
- **Redux Team** - Por Redux Toolkit y la simplificación del estado global
- **Callstack** - Por React Native Paper

---

**✨ Desarrollado con ❤️ usando React Native + Expo + Redux Toolkit**

*Última actualización: Noviembre 2025*
