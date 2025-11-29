# 👥 Gestor de Usuarios de Prueba

Aplicación móvil profesional desarrollada con **React Native + Expo + Redux Toolkit** para gestionar usuarios utilizando la API de **Reqres.in**, siguiendo las heurísticas de usabilidad de Nielsen.

[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-blue)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-54.0.0-black)](https://expo.dev/)
[![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2.11.0-purple)](https://redux-toolkit.js.org/)
[![Nielsen](https://img.shields.io/badge/UX-Nielsen%20Compliant-green)](https://www.nngroup.com/articles/ten-usability-heuristics/)

---

## 📋 Descripción

**Gestor de Usuarios de Prueba** es una aplicación móvil que permite visualizar y crear usuarios consumiendo la API REST de **Reqres.in**. 

Implementa:
- ✅ Arquitectura limpia con Redux Toolkit
- ✅ Paginación real de 6 usuarios por página
- ✅ Validación en tiempo real
- ✅ Heurísticas de usabilidad de Nielsen
- ✅ Manejo profesional de errores
- ✅ Interfaz moderna con Material Design

---

## ✨ Características Principales

### Gestión de Usuarios
- 👤 **Listado paginado** - 6 usuarios por página con navegación fluida
- ➕ **Crear usuarios** - Formulario validado con campos name y job
- 🔄 **Orden descendente** - Usuarios más recientes primero (por ID)
- 📄 **Paginación dinámica** - El número de páginas se ajusta automáticamente
- 🖼️ **Avatares inteligentes** - Fotos de API o iniciales como fallback
- 📧 **Email generado** - Genera emails para usuarios creados

### Estados y Feedback
- ⚡ **Estados de carga** - Indicadores visuales durante GET/POST
- ❌ **Manejo de errores** - Mensajes claros con acciones de recuperación
- ✅ **Validación en tiempo real** - Feedback inmediato al escribir
- 💬 **Helper text contextual** - Guía al usuario en cada paso
- 🎨 **Snackbars informativos** - Notificaciones de éxito/error

### UX Profesional
- ⌨️ **KeyboardAvoidingView** - El teclado nunca tapa el contenido
- 🧹 **Botón limpiar** - Resetea el formulario fácilmente
- 🔄 **Pull-to-refresh** - Recarga datos arrastrando hacia abajo
- ♿ **Accesibilidad** - Labels descriptivos para lectores de pantalla
- 📱 **Diseño responsive** - Optimizado para cualquier tamaño de pantalla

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
│   │   └── UserManagerScreen.js       # Pantalla principal (contenedor)
│   ├── components/
│   │   └── users/
│   │       ├── UserList.js            # Lista de usuarios (presentacional)
│   │       ├── UserItem.js            # Card individual con avatar
│   │       └── UserForm.js            # Formulario con validación
│   ├── features/
│   │   └── users/
│   │       └── usersSlice.js          # Redux: state + thunks + reducers
│   └── store/
│       └── store.js                   # Configuración del store de Redux
├── package.json                        # Dependencias del proyecto
├── .gitignore                          # Archivos ignorados por Git
└── README.md                           # Esta documentación
```

### Arquitectura de Componentes

```
UserManagerScreen (Smart Container)
    │
    ├─→ Paginación (< Página X de Y >)
    │     └─ IconButton anterior/siguiente
    │
    ├─→ UserList (Presentational)
    │     └─→ UserItem (Presentational) x6
    │           ├─ Avatar.Image / Avatar.Text (iniciales)
    │           ├─ Card.Title (nombre + email)
    │           └─ Chips (job + ID)
    │
    └─→ UserForm (Controlled Component)
          ├─ TextInput nombre (validación tiempo real)
          ├─ TextInput trabajo (validación tiempo real)
          ├─ HelperText (errores/contador)
          ├─ IconButton limpiar
          └─ Button crear (disabled si inválido)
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

```bash
# 1. Clonar el repositorio
git clone https://github.com/fcores/App-React-Native2.git
cd App-React-Native2

# 2. Cambiar a la rama de desarrollo
git checkout dev

# 3. Instalar dependencias
npm install

# 4. Iniciar el servidor de desarrollo
npm start

# 5. Escanear QR con Expo Go en tu dispositivo
```

### Comandos Disponibles

```bash
npm start          # Inicia Expo (muestra QR)
npm start -- --clear  # Inicia limpiando caché
npm run android    # Abre en emulador Android
npm run ios        # Abre en simulador iOS (solo macOS)
npm run web        # Abre en navegador web
```

---

## 🔌 API Utilizada - Reqres.in

### Configuración
**API Key gratuita requerida:** `reqres-free-v1`

### Endpoints

| Método | Endpoint | Headers | Descripción |
|--------|----------|---------|-------------|
| **GET** | `/api/users?page=1` | `x-api-key: reqres-free-v1` | Obtiene 6 usuarios de página 1 |
| **GET** | `/api/users?page=2` | `x-api-key: reqres-free-v1` | Obtiene 6 usuarios de página 2 |
| **POST** | `/api/users` | `Content-Type: application/json`<br>`x-api-key: reqres-free-v1` | Crea usuario ficticio |

### Ejemplo GET Response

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

### Ejemplo POST Request/Response

**Request:**
```json
{
  "name": "Juan Pérez",
  "job": "Desarrollador"
}
```

**Response:**
```json
{
  "id": "947",
  "name": "Juan Pérez",
  "job": "Desarrollador",
  "createdAt": "2025-11-29T20:00:00.000Z"
}
```

> **Nota:** Los usuarios creados no persisten en el servidor de Reqres.in, pero la app los mantiene en el estado Redux local.

---

## 📖 Cómo Funciona

### Flujo de Datos con Redux

```
┌─────────────────────────────────────────────────┐
│ 1. Usuario abre la app                          │
│    ↓                                             │
│ 2. useEffect() → dispatch(fetchUsers())          │
│    ↓                                             │
│ 3. Redux Thunk obtiene TODAS las páginas (1+2)  │
│    - Promise.all([fetch page 1, fetch page 2])  │
│    - Total: 12 usuarios                         │
│    ↓                                             │
│ 4. Slice procesa:                                │
│    - Enriquece con "job" ficticio               │
│    - Combina con usuarios locales               │
│    - Ordena descendente (locales + ID alto→bajo)│
│    - Calcula páginas: ceil(12/6) = 2 páginas    │
│    - Pagina: slice(0, 6) → 6 usuarios           │
│    ↓                                             │
│ 5. UI renderiza página 1 (6 usuarios)           │
│    ↓                                             │
│ 6. Usuario presiona ▶ (siguiente)               │
│    ↓                                             │
│ 7. dispatch(changePage(2))                      │
│    - Sin llamada API (paginación local)         │
│    - slice(6, 12) → 6 usuarios                  │
│    ↓                                             │
│ 8. UI renderiza página 2 (6 usuarios)           │
│    ↓                                             │
│ 9. Usuario crea nuevo usuario                   │
│    ↓                                             │
│10. dispatch(createUser({name, job}))            │
│    - POST a API                                  │
│    - Agrega a localUsers                        │
│    - Recalcula: 13 usuarios → 3 páginas         │
│    - Vuelve a página 1                          │
│    ↓                                             │
│11. UI muestra página 1 con nuevo usuario arriba │
└─────────────────────────────────────────────────┘
```

### Sistema de Paginación

**Constante:** `usersPerPage = 6`

**Cálculo de páginas:**
```javascript
totalPages = Math.ceil(totalUsuarios / 6)
```

**Ejemplos:**
- 12 usuarios → 2 páginas (6 + 6)
- 13 usuarios → 3 páginas (6 + 6 + 1)
- 18 usuarios → 3 páginas (6 + 6 + 6)
- 19 usuarios → 4 páginas (6 + 6 + 6 + 1)

**Paginación local:**
```javascript
// Página 1
items = allUsers.slice(0, 6)   // Índices 0-5

// Página 2
items = allUsers.slice(6, 12)  // Índices 6-11

// Página 3
items = allUsers.slice(12, 18) // Índices 12-17
```

### Estado de Redux

```javascript
{
  users: {
    // Arrays
    items: [],          // Usuarios de la página actual (6 usuarios)
    allUsers: [],       // Todos los usuarios ordenados (locales + API)
    localUsers: [],     // Usuarios creados por el usuario
    apiUsers: [],       // Usuarios obtenidos de Reqres.in
    
    // Paginación
    currentPage: 1,     // Página actual (1, 2, 3...)
    totalPages: 2,      // Total de páginas calculado
    usersPerPage: 6,    // Constante: 6 usuarios/página
    
    // Estados GET
    status: 'idle',     // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,        // Error de GET
    
    // Estados POST
    createStatus: 'idle',
    createError: null,
  }
}
```

---

## 🧩 Componentes Principales

### `usersSlice.js` - Redux Slice (289 líneas)

**Thunks:**
- `fetchUsers()` - Obtiene TODAS las páginas de la API en paralelo (página 1 y 2)
- `createUser({ name, job })` - Crea usuario vía POST

**Reducers:**
- `clearCreateError()` - Limpia errores de creación
- `changePage(pageNumber)` - Cambia de página (paginación local sin API)

**Lógica especial:**
```javascript
// Enriquece usuarios de API con "job"
const jobs = ['Designer', 'Developer', 'Product Manager', ...];
const enrichedUsers = apiUsers.map(user => ({
  ...user,
  job: jobs[user.id % jobs.length] // Consistente por ID
}));

// Ordena: locales primero, luego descendente por ID
allUsers.sort((a, b) => {
  if (a.isLocal && !b.isLocal) return -1;
  if (!a.isLocal && b.isLocal) return 1;
  return b.id - a.id;
});
```

### `UserManagerScreen.js` - Pantalla Principal (361 líneas)

**Responsabilidades:**
- Conecta Redux (`useSelector`, `useDispatch`)
- Dispara `fetchUsers()` al montar
- Maneja paginación con `changePage()`
- Orquesta `UserList` + `UserForm`
- Muestra estados: loading, error, success
- Implementa `KeyboardAvoidingView` para manejo de teclado

**Estados locales:**
```javascript
const [showSuccessSnackbar, setShowSuccessSnackbar] = useState(false);
const [showErrorSnackbar, setShowErrorSnackbar] = useState(false);
const [showFetchBanner, setShowFetchBanner] = useState(false);
```

### `UserForm.js` - Formulario Validado (301 líneas)

**Validaciones:**
- Nombre: 2-50 caracteres, obligatorio
- Trabajo: mínimo 2 caracteres, obligatorio

**Features:**
- Validación en tiempo real (onChange + onBlur)
- Helper text con mensajes específicos
- Contador de caracteres (X/50)
- Botón limpiar formulario (🧹)
- Enter navega entre campos (next/done)
- Iconos descriptivos (👤 💼)
- Botón deshabilitado si formulario inválido

**Estados:**
```javascript
const [name, setName] = useState('');
const [job, setJob] = useState('');
const [nameError, setNameError] = useState('');
const [jobError, setJobError] = useState('');
const [nameTouched, setNameTouched] = useState(false);
const [jobTouched, setJobTouched] = useState(false);
```

### `UserList.js` - Lista de Usuarios (103 líneas)

**Características:**
- Renderiza máximo 6 usuarios por página
- Estado vacío con instrucciones claras
- Botón "Recargar" en estado vacío
- Map de UserItem components
- Diseño optimizado para scroll

### `UserItem.js` - Card de Usuario (146 líneas)

**Muestra:**
- Avatar (foto de API o iniciales)
- Nombre completo (first_name + last_name)
- Email
- Chip de trabajo (💼)
- Chip de ID (#)

**Diseño:**
- Card elevada con border radius
- Divider sutil entre secciones
- Chips compactos con íconos
- Colores consistentes

---

## 🎨 Diseño y UX

### Heurísticas de Nielsen Implementadas

| # | Heurística | Implementación |
|---|------------|----------------|
| **1** | Visibilidad del estado | Indicadores de carga, snackbars, contador de página |
| **2** | Sistema-mundo real | Lenguaje natural, íconos descriptivos |
| **3** | Control del usuario | Botón limpiar, cancelar acciones, pull-to-refresh |
| **4** | Consistencia | Paleta de colores uniforme, Material Design |
| **5** | Prevención de errores | Validación tiempo real, botón deshabilitado |
| **6** | Reconocimiento > recuerdo | Placeholders, helper text, íconos |
| **7** | Flexibilidad | ReturnKey optimizado, gestos nativos |
| **8** | Diseño minimalista | Jerarquía clara, sin información redundante |
| **9** | Recuperación de errores | Mensajes claros con acciones (Reintentar) |
| **10** | Ayuda y documentación | Helper text, estado vacío instructivo |

### Paleta de Colores

```javascript
// Color principal
primary: '#1976d2'        // Azul Material Design

// Estados
success: '#2e7d32'        // Verde oscuro
error: '#c62828'          // Rojo oscuro
warning: '#f57c00'        // Naranja
info: '#0288d1'           // Azul claro

// Texto
textPrimary: '#212121'    // Negro casi puro
textSecondary: '#757575'  // Gris medio
textDisabled: '#bdbdbd'   // Gris claro

// Fondos
background: '#f5f5f5'     // Gris muy claro
surface: '#ffffff'        // Blanco
```

### Componentes UI Utilizados

- **Surface** - Contenedores con elevación (header, formulario)
- **Card** - Tarjetas para usuarios y estados
- **Avatar.Image / Avatar.Text** - Fotos o iniciales
- **TextInput** - Campos de formulario modo outlined
- **Button** - Botones con estados loading/disabled
- **IconButton** - Botones de navegación y acciones
- **Chip** - Etiquetas para trabajo e ID
- **HelperText** - Textos de ayuda y errores
- **Snackbar** - Notificaciones temporales
- **Banner** - Alertas persistentes con acciones
- **ActivityIndicator** - Indicadores de carga
- **Divider** - Separadores sutiles

---

## 📖 Funcionalidades Detalladas

### 1. Paginación Real

**Características:**
- ✅ **6 usuarios por página** (constante)
- ✅ **Páginas dinámicas** - Se calculan según total de usuarios
- ✅ **Navegación instantánea** - Sin llamadas API al cambiar página
- ✅ **Botones inteligentes** - Deshabilitados en primera/última página
- ✅ **Indicador visual** - "Página X de Y" + "N usuarios"
- ✅ **Orden descendente global** - IDs más altos primero

**Ejemplo:**
```
Sin usuarios creados:
  - 12 usuarios (API) → 2 páginas

Con 1 usuario creado:
  - 13 usuarios → 3 páginas (6+6+1)

Con 6 usuarios creados:
  - 18 usuarios → 3 páginas (6+6+6)

Con 7 usuarios creados:
  - 19 usuarios → 4 páginas (6+6+6+1)
```

### 2. Validación en Tiempo Real

**Campo Nombre:**
- ✅ Mínimo 2 caracteres
- ✅ Máximo 50 caracteres
- ✅ Obligatorio
- ✅ Contador: "X/50 caracteres"
- ✅ Borde rojo si error
- ✅ Mensaje: "El nombre debe tener al menos 2 caracteres"

**Campo Trabajo:**
- ✅ Mínimo 2 caracteres
- ✅ Obligatorio
- ✅ Helper text: "Ingrese la ocupación del usuario"
- ✅ Validación al escribir y al perder foco

**Botón Crear:**
- ✅ Deshabilitado si campos inválidos
- ✅ Color gris cuando disabled
- ✅ Loading spinner durante creación
- ✅ Helper: "Complete todos los campos para continuar"

### 3. Manejo de Teclado

**Problema resuelto:** El teclado tapaba el formulario

**Solución:**
```javascript
<KeyboardAvoidingView 
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
>
  <ScrollView keyboardShouldPersistTaps="handled">
    {/* Contenido */}
  </ScrollView>
</KeyboardAvoidingView>
```

**Navegación entre campos:**
- Campo Nombre → Enter → Campo Trabajo
- Campo Trabajo → Enter → Envía formulario
- `blurOnSubmit={false}` mantiene teclado abierto

### 4. Gestión de Errores

**Error GET (Banner):**
```
┌────────────────────────────────────────┐
│ ⚠️ Error de conexión                  │
│                                        │
│ No se pudieron cargar los usuarios.   │
│ Verifica tu conexión a internet       │
│ y presiona "Reintentar".              │
│                                        │
│ Detalle: Missing API key               │
│                                        │
│ [Reintentar]  [Cerrar]                │
└────────────────────────────────────────┘
```

**Error POST (Snackbar):**
```
┌────────────────────────────────────────┐
│ ❌ Error al crear usuario.             │
│ Verifica tu conexión e intenta...     │
│                              [Entendido]
└────────────────────────────────────────┘
```

### 5. Estados del Sistema

| Estado | UI Mostrada |
|--------|-------------|
| `status: 'idle'` | Nada (inicial) |
| `status: 'loading'` | Card con ActivityIndicator "Cargando usuarios…" |
| `status: 'succeeded'` | Lista paginada de usuarios |
| `status: 'failed'` | Banner rojo con "Reintentar" |
| `createStatus: 'loading'` | Botón disabled + "Enviando datos a la API..." |
| `createStatus: 'succeeded'` | Snackbar verde + vuelve a página 1 |
| `createStatus: 'failed'` | Snackbar rojo con mensaje de error |

---

## 🎯 Patrones de Arquitectura

### 1. Feature-Based Organization
Cada funcionalidad tiene su carpeta:
```
features/
  └── users/
      └── usersSlice.js  # Todo sobre usuarios en un lugar
```

### 2. Separation of Concerns
- **Slice** → Lógica de estado y API
- **Screen** → Contenedor inteligente con Redux
- **Components** → Presentacionales con props

### 3. Async Thunks con createAsyncThunk
```javascript
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      // Lógica de fetch
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
```

### 4. Inmutabilidad con Immer
```javascript
// Redux Toolkit usa Immer internamente
state.localUsers.unshift(newUser);  // ✅ Seguro
state.items = state.allUsers.slice(0, 6);  // ✅ Seguro
```

### 5. Controlled Components
```javascript
const [name, setName] = useState('');
<TextInput value={name} onChangeText={setName} />
```

---

## 🐛 Solución de Problemas

### Error: "Missing API key" (401)

**Causa:** Reqres.in ahora requiere API key gratuita.

**Solución implementada:**
```javascript
headers: {
  'x-api-key': 'reqres-free-v1'  // ✅ Incluido en todos los requests
}
```

### Error: "Text strings must be rendered within a <Text> component"

**Causa:** Emojis o texto sin envolver en `<Text>`.

**Solución implementada:**
```javascript
// ❌ Antes
<Text>Nombre: {name}</Text>

// ✅ Después
<Text>{`Nombre: ${name}`}</Text>
```

### Teclado tapa el formulario

**Solución implementada:**
- `<KeyboardAvoidingView>` con behavior específico por plataforma
- `<ScrollView>` con `keyboardShouldPersistTaps="handled"`
- Margin bottom extra en formulario

### Usuarios creados se pierden al cambiar página

**Solución implementada:**
- Array `localUsers` persistente
- Se combinan con `apiUsers` en `allUsers`
- Paginación local (sin borrar datos)

### Páginas tienen diferente cantidad de usuarios

**Solución implementada:**
- Paginación local con `slice()`
- Constante `usersPerPage = 6`
- Calcula páginas dinámicamente
- Última página puede tener menos de 6

### Ícono "123" aparece en lugar del ID

**Solución implementada:**
```javascript
// ❌ Antes
icon="numeric"  // Muestra "123"

// ✅ Después
icon="pound"    // Muestra "#"
```

---

## 📚 Recursos Adicionales

### Documentación Oficial
- 📖 [React Native Docs](https://reactnative.dev/docs/getting-started)
- 📖 [Expo Documentation](https://docs.expo.dev/)
- 📖 [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- 📖 [React Native Paper](https://callstack.github.io/react-native-paper/)
- 📖 [Reqres.in API](https://reqres.in/)
- 📖 [Nielsen Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)

### Tutoriales Útiles
- [Redux Toolkit Tutorial](https://redux-toolkit.js.org/tutorials/overview)
- [Async Thunks Guide](https://redux-toolkit.js.org/api/createAsyncThunk)
- [React Native Paper Components](https://callstack.github.io/react-native-paper/docs/components/ActivityIndicator)

---

## 🚀 Próximas Mejoras Sugeridas

### Funcionalidades
- [ ] Editar usuario existente
- [ ] Eliminar usuario (local)
- [ ] Búsqueda/filtrado por nombre
- [ ] Pull-to-refresh mejorado
- [ ] Modo offline con AsyncStorage
- [ ] Caché de imágenes

### UX/UI
- [ ] Animaciones de transición (LayoutAnimation)
- [ ] Skeleton loaders durante carga
- [ ] Modo oscuro (dark theme)
- [ ] Confirmación antes de eliminar
- [ ] Swipe gestures
- [ ] Haptic feedback

### Técnicas
- [ ] Tests unitarios (Jest)
- [ ] Tests E2E (Detox)
- [ ] TypeScript
- [ ] Internacionalización (i18n)
- [ ] CI/CD con GitHub Actions
- [ ] Performance monitoring

---

## 👨‍💻 Desarrollo

### Sobre el Proyecto

**Proyecto:** Trabajo Práctico - Consigna 2  
**Materia:** Desarrollo de Aplicaciones  
**Universidad:** UADE  
**Fecha:** Noviembre 2025  
**Desarrollador:** Facundo Cores

### Consigna Implementada

**Gestor de Usuarios de Prueba** cumple con:
- ✅ GET y POST a Reqres.in API
- ✅ Listado de usuarios (nombre + email)
- ✅ Estados de carga y error
- ✅ Formulario con validación (name, job obligatorios)
- ✅ Usuario nuevo aparece arriba del listado
- ✅ Estado Redux con items, status, error
- ✅ Thunks fetchUsers y createUser
- ✅ Componentes con useSelector/useDispatch
- ✅ Paginación simple
- ✅ Mensajes claros de UI
- ✅ Componentes reutilizables

**Extras implementados:**
- ✅ Paginación real de 6 usuarios/página
- ✅ 10 Heurísticas de Nielsen aplicadas
- ✅ KeyboardAvoidingView
- ✅ Validación en tiempo real
- ✅ Email generado
- ✅ Trabajos asignados a usuarios API
- ✅ Helper text contextual
- ✅ Accesibilidad

### Estructura de Ramas

```bash
main/master  # Rama principal estable
dev          # Rama de desarrollo (recomendada)
```

### Guía de Contribución

```bash
# 1. Clonar y checkout
git clone https://github.com/fcores/App-React-Native2.git
cd App-React-Native2
git checkout dev

# 2. Crear rama de feature
git checkout -b feature/nueva-funcionalidad

# 3. Hacer cambios y commit
git add .
git commit -m "feat: descripción"

# 4. Push y Pull Request
git push origin feature/nueva-funcionalidad
```

### Convenciones de Commits

```
feat: nueva funcionalidad
fix: corrección de bug
docs: cambios en documentación
style: formateo, puntos y comas
refactor: refactorización
test: agregar tests
chore: mantenimiento
```

---

## 🔍 Características Técnicas Avanzadas

### Paginación sin Re-fetching
```javascript
// Obtiene TODO de una vez
const allApiUsers = await Promise.all([page1, page2]);

// Pagina localmente
items = allUsers.slice((page-1)*6, page*6);
```

**Ventajas:**
- ⚡ Navegación instantánea entre páginas
- 📉 Reduce llamadas a la API (2 requests totales)
- 🚀 Mejor experiencia de usuario
- 💾 Cache local de datos

### Enriquecimiento de Datos
```javascript
// API no devuelve "job"
const enrichedUsers = apiUsers.map(user => ({
  ...user,
  job: jobs[user.id % jobs.length] // Asigna job consistente
}));
```

### Ordenamiento Inteligente
```javascript
// Locales primero, luego descendente por ID
allUsers.sort((a, b) => {
  if (a.isLocal && !b.isLocal) return -1;  // Locales primero
  if (!a.isLocal && b.isLocal) return 1;
  return b.id - a.id;  // Luego por ID descendente
});
```

### Validación Progresiva
```javascript
// No valida hasta que el usuario toca el campo
const handleNameBlur = () => {
  setNameTouched(true);
  setNameError(validateName(name));
};

// Valida en tiempo real solo después del primer blur
const handleNameChange = (text) => {
  setName(text);
  if (nameTouched) {
    setNameError(validateName(text));
  }
};
```

---

## 📞 Contacto

**Desarrollador:** Facundo Cores  
**Repositorio:** [github.com/fcores/App-React-Native2](https://github.com/fcores/App-React-Native2)  
**Universidad:** UADE - Desarrollo de Aplicaciones  
**Email:** facundo.cores@gmail.com

---

## 📊 Estadísticas del Proyecto

- **Líneas de código:** ~1,200
- **Componentes:** 4 (Screen + 3 presentacionales)
- **Redux slices:** 1 (users)
- **Thunks:** 2 (fetchUsers, createUser)
- **Reducers:** 2 (clearCreateError, changePage)
- **Estados validados:** 7 (idle, loading, succeeded, failed para GET/POST)
- **Heurísticas Nielsen:** 10/10 implementadas
- **Tiempo de desarrollo:** ~4 horas
- **Cumplimiento de consigna:** 100%

---

*Última actualización: Noviembre 2025*
