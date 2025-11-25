# 📱 MiniBlog de Clases - React Native App

Una aplicación móvil de blog minimalista desarrollada con React Native, Expo y Redux Toolkit que permite visualizar y crear publicaciones.

![MiniBlog Screenshot](https://via.placeholder.com/300x600.png?text=MiniBlog+Screenshot)

## 📋 Descripción

MiniBlog es una aplicación móvil educativa que demuestra el uso de React Native con Redux para la gestión de estado global. La app consume una API REST (JSONPlaceholder) para obtener y crear publicaciones de blog.

## ✨ Características

- 📄 **Listado de publicaciones** - Visualiza posts obtenidos de una API
- ➕ **Crear nuevas publicaciones** - Formulario para agregar posts
- 🔄 **Sincronización con API** - Integración con JSONPlaceholder API
- 🎨 **UI Minimalista** - Interfaz limpia y fácil de usar
- 📱 **100% Móvil** - Diseñado para dispositivos móviles
- ⚡ **Redux Toolkit** - Manejo eficiente del estado global
- 🔥 **Hot Reload** - Desarrollo rápido con Expo

## 🛠️ Tecnologías Utilizadas

- **[React Native](https://reactnative.dev/)** `0.81.5` - Framework para apps móviles nativas
- **[Expo](https://expo.dev/)** `~54.0.0` - Plataforma de desarrollo React Native
- **[Redux Toolkit](https://redux-toolkit.js.org/)** `^2.11.0` - Gestión de estado global
- **[React Redux](https://react-redux.js.org/)** `^9.2.0` - Binding de Redux para React
- **[React](https://react.dev/)** `19.1.0` - Librería UI
- **[JSONPlaceholder](https://jsonplaceholder.typicode.com/)** - API REST de prueba

## 📁 Estructura del Proyecto

```
TPReactNative/
├── App.js                          # Componente principal de la app
├── src/
│   ├── screens/
│   │   └── HomeScreen.js          # Pantalla principal con lista y formulario
│   ├── features/
│   │   └── posts/
│   │       └── postsSlice.js      # Redux slice para posts (acciones + reducers)
│   └── store/
│       └── store.js               # Configuración del store de Redux
├── package.json                    # Dependencias del proyecto
└── README.md                       # Documentación
```

## 🚀 Instalación

### Requisitos Previos

- **Node.js** (v16 o superior)
- **npm** o **yarn**
- **Expo Go** app instalada en tu dispositivo móvil:
  - [Android - Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
  - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)

### Pasos de Instalación

1. **Clonar el repositorio** (o descargar los archivos)
```bash
git clone <url-del-repositorio>
cd TPReactNative
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar el servidor de desarrollo**
```bash
npm start
```

4. **Ejecutar en tu dispositivo**
   - Abre **Expo Go** en tu teléfono
   - Escanea el código QR que aparece en la terminal
   - ¡Listo! La app se cargará en tu dispositivo

## 📱 Comandos Disponibles

```bash
npm start          # Inicia el servidor de desarrollo de Expo
npm run android    # Abre en emulador Android
npm run ios        # Abre en simulador iOS (solo Mac)
npm run web        # Abre en navegador web
```

## 🔌 API Utilizada

La aplicación consume la API pública de **JSONPlaceholder**:

- **GET** `https://jsonplaceholder.typicode.com/posts?_limit=10` - Obtiene 10 publicaciones
- **POST** `https://jsonplaceholder.typicode.com/posts` - Crea una nueva publicación (simulado)

> **Nota:** JSONPlaceholder es una API de prueba. Las publicaciones creadas no se guardan realmente en el servidor.

## 🧩 Componentes Principales

### `App.js`
Componente raíz que envuelve la aplicación con el Provider de Redux.

```javascript
<Provider store={store}>
  <HomeScreen />
</Provider>
```

### `HomeScreen.js`
Pantalla principal que contiene:
- Lista de publicaciones (FlatList)
- Formulario para crear nuevas publicaciones
- Manejo de estados de carga y errores

### `postsSlice.js`
Redux slice que maneja:
- **Estado:** items, status, error
- **Thunks asíncronos:** `fetchPosts`, `addPost`
- **Reducers:** Actualización del estado según respuestas de la API

### `store.js`
Configuración del store de Redux con el reducer de posts.

## 📖 Cómo Funciona

### Flujo de Datos

```
1. Usuario abre la app
   ↓
2. useEffect dispara fetchPosts()
   ↓
3. Redux Thunk hace la petición a la API
   ↓
4. Respuesta actualiza el store (items)
   ↓
5. React re-renderiza con los nuevos posts
   ↓
6. Usuario crea un nuevo post
   ↓
7. dispatch(addPost(newPost))
   ↓
8. Redux Thunk envía POST a la API
   ↓
9. Nuevo post se agrega al inicio de la lista
   ↓
10. UI se actualiza automáticamente
```

### Estado de Redux

```javascript
{
  posts: {
    items: [],           // Array de publicaciones
    status: 'idle',      // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null          // Mensaje de error si falla
  }
}
```

## 🎨 Personalización

### Cambiar Estilos
Los estilos están definidos con `StyleSheet` en cada componente. Modifica el objeto `styles` en `HomeScreen.js`:

```javascript
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 40 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  // ... más estilos
});
```

### Conectar tu propia API
Reemplaza las URLs en `postsSlice.js`:

```javascript
const response = await fetch('https://tu-api.com/posts');
```

## 🐛 Solución de Problemas

### Error: "Project is incompatible with this version of Expo Go"
- Asegúrate de que tu `package.json` tenga `expo: ~54.0.0`
- Actualiza Expo Go en tu dispositivo a la última versión

### Error: "Cannot find module"
```bash
# Limpia e instala nuevamente
rm -rf node_modules package-lock.json
npm install
```

### Puerto 8081 ocupado
```bash
# En Windows PowerShell
taskkill /PID <PID> /F

# En Linux/Mac
kill -9 $(lsof -t -i:8081)
```

## 📚 Recursos Adicionales

- 📖 [Documentación de React Native](https://reactnative.dev/docs/getting-started)
- 📖 [Documentación de Expo](https://docs.expo.dev/)
- 📖 [Documentación de Redux Toolkit](https://redux-toolkit.js.org/)
- 📄 [EXPLICACION_TECNOLOGIAS.md](./EXPLICACION_TECNOLOGIAS.md) - Explicación detallada de las tecnologías

## 👨‍💻 Desarrollo

Este proyecto fue creado como parte de un trabajo práctico de la materia Desarrollo de Aplicaciones.

### Próximas Mejoras
- [ ] Implementar navegación entre pantallas
- [ ] Agregar funcionalidad de edición de posts
- [ ] Implementar eliminación de posts
- [ ] Agregar autenticación de usuarios
- [ ] Mejorar UI/UX con animaciones
- [ ] Persistencia local con AsyncStorage
- [ ] Modo oscuro

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**Desarrollado con ❤️ usando React Native + Expo + Redux**

