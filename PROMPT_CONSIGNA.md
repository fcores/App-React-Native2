# Prompt para Desarrollo de MiniBlog

Actuá como un **desarrollador sénior en React Native + Expo + Redux Toolkit** y como **mentor técnico**.

## Contexto general

Estoy desarrollando una app móvil llamada **"MiniBlog de Clases"** en **React Native con Expo**, usando **Redux Toolkit** para manejar el estado global.

El código base está en este repositorio de GitHub (rama `dev`):
👉 https://github.com/fcores/App-React-Native/tree/dev

La app debe cumplir esta consigna:

**Contexto y API**

- Ver un listado de publicaciones.
- Crear nuevas publicaciones enviando los datos a una API por POST.
- Ver el listado actualizado gracias al estado global manejado con Redux.
- API a usar (**JSONPlaceholder**):
  - `GET https://jsonplaceholder.typicode.com/posts?_limit=10`
  - `POST https://jsonplaceholder.typicode.com/posts`
  - El POST simula la creación de un post y devuelve el objeto creado, pero no lo persiste realmente.

---

## Requisitos funcionales mínimos de la app

**Pantalla principal "MiniBlog"**

- Mostrar un encabezado con el nombre de la app: `MiniBlog de Clases`.
- Listar las publicaciones obtenidas de la API con:
  - Título
  - Contenido (cuerpo)
- Mostrar un **indicador de carga** mientras se trae la información.
- Mostrar un **mensaje de error** si la petición falla.

**Formulario de creación de post**

- Campos:
  - Título (obligatorio)
  - Contenido (obligatorio)
- Botón **"Publicar"** que:
  - Valide que los campos no estén vacíos.
  - Envíe los datos a la API por `POST`.
  - Al recibir la respuesta, agregue el **nuevo post al inicio de la lista** a través del store de Redux (sin perder los anteriores).

---

## Manejo de estado con Redux

Usar **Redux Toolkit** con un slice `posts` con este estado global:

```js
{
  posts: {
    items: [],                    // array de posts
    status: 'idle' | 'loading' | 'succeeded' | 'failed',
    error: string | null
  }
}
```

Necesito que el slice incluya **thunks asíncronos** (o equivalente) para:

* `fetchPosts` → hace GET a `https://jsonplaceholder.typicode.com/posts?_limit=10`
* `addPost` → hace POST a `https://jsonplaceholder.typicode.com/posts` con `{ title, body }` (y si hace falta userId fijo, por ejemplo 1)

El reducer debe actualizar correctamente:

* `status` según el ciclo de la request (`pending`, `fulfilled`, `rejected`).
* `items` con los posts existentes + el nuevo post agregado al inicio (`unshift` o equivalente inmutable).
* `error` con el mensaje de error si algo falla.

---

## Mejoras mínimas requeridas (nota completa)

Además de lo anterior, la app debe:

1. **Deshabilitar el botón "Publicar"** mientras se está enviando un post (`status` de creación en `loading` o similar).

2. Manejar y mostrar mensajes claros en la UI:
   * `"Cargando publicaciones…"` mientras se ejecuta `fetchPosts`.
   * `"Error al obtener publicaciones"` cuando falle el GET.
   * `"Error al crear publicación"` cuando falle el POST.

3. **Ordenar los posts** para que los nuevos aparezcan **primero** en la lista (es decir, el último creado arriba de todo).

---

## Estructura esperada del proyecto

Quiero que respetes (o mejores sin romper) una estructura simple como esta:

* `App.js`
  * Componente raíz que envuelve la app con `<Provider store={store}>` y renderiza la pantalla principal (`HomeScreen` o similar).

* `src/store/store.js`
  * Configuración del store de Redux con el slice `posts`.

* `src/features/posts/postsSlice.js`
  * Slice de Redux con:
    * Estado inicial: `{ items: [], status: 'idle', error: null }`
    * Thunks: `fetchPosts`, `addPost`.
    * Reducers para manejar los estados de las requests y actualizar `items`, `status`, `error`.

* `src/screens/HomeScreen.js`
  * Pantalla principal que:
    * Muestra el encabezado de la app.
    * Hace el `dispatch(fetchPosts())` en un `useEffect` al montar.
    * Muestra el listado de posts (por ejemplo con `FlatList`).
    * Muestra textos de carga o error según `status` y `error`.
    * Contiene el formulario de creación de posts (inputs controlados para título y contenido).
    * Llama a `dispatch(addPost({ title, body }))` cuando se pulsa "Publicar".
    * Deshabilita el botón "Publicar" mientras se está enviando el POST.

---

## Qué espero de tus respuestas (muy importante)

Cada vez que te pida ayuda, quiero que:

1. **Antes de mostrar código**, expliques brevemente:
   * Qué vas a hacer.
   * En qué archivo(s) vas a tocar.
   * Cómo eso ayuda a cumplir la consigna.

2. Cuando propongas cambios de código:
   * Indiques claramente el **nombre del archivo** y, si corresponde, el **path** (por ejemplo `src/features/posts/postsSlice.js`).
   * Pegues el **archivo completo actualizado** si el cambio es grande, para poder copiar/pegar directo.
   * Mantengas el estilo de código consistente (funcional components, hooks, etc.).

3. Tengas en cuenta buenas prácticas:
   * Usar `createSlice` y `createAsyncThunk` (o equivalente moderno de Redux Toolkit).
   * Manejar errores con `try/catch` o `rejectWithValue`.
   * Evitar lógica innecesaria en los componentes (delegar en thunks y selectores cuando tenga sentido).
   * Mantener el código legible y comentado de forma mínima pero útil.

4. Si detectás que algo en mi código actual **no cumple la consigna**:
   * Explícamelo en 3–5 líneas.
   * Proponé el cambio concreto de código necesario para corregirlo.

5. Si necesitás más contexto:
   * Primero inferí lo máximo posible a partir de lo que ya te di.
   * Solo si es imprescindible, pedime el contenido actual de archivos específicos.

---

## Tarea inicial

1. Revisá la consigna de "MiniBlog de Clases" y asumí que el código base está en el repo indicado.

2. Indicame:
   * Si la estructura y el enfoque de Redux son correctos para cumplir con todos los requisitos.
   * Qué archivos debería crear o modificar.
   * El código completo sugerido para:
     * `postsSlice.js`
     * `store.js`
     * `HomeScreen.js`
     * Cualquier componente adicional que consideres necesario (por ejemplo un componente `PostItem` o `PostForm`), explicando por qué.

Quiero que todas tus respuestas estén en **español**, técnicas pero claras, sin ser excesivamente largas.

