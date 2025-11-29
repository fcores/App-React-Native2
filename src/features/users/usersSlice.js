// src/features/users/usersSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  allUsers: [], // Todos los usuarios (API + locales) sin paginar
  localUsers: [], // Usuarios creados localmente (no están en la API)
  apiUsers: [], // Usuarios de la API (cache para evitar re-fetching)
  currentPage: 1, // Página actual
  totalPages: 2, // Total de páginas disponibles
  usersPerPage: 6, // Usuarios por página (constante)
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  createStatus: 'idle',
  error: null,
  createError: null,
};

// ===================================
// Thunk para GET - Obtener TODOS los usuarios de reqres.in
// ===================================
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      console.log('🔄 Obteniendo todos los usuarios de la API...');
      
      // Obtener todas las páginas de la API (página 1 y 2)
      const [response1, response2] = await Promise.all([
        fetch('https://reqres.in/api/users?page=1', {
          headers: { 'x-api-key': 'reqres-free-v1' },
        }),
        fetch('https://reqres.in/api/users?page=2', {
          headers: { 'x-api-key': 'reqres-free-v1' },
        }),
      ]);
      
      if (!response1.ok || !response2.ok) {
        throw new Error('Error al obtener usuarios');
      }
      
      const [data1, data2] = await Promise.all([
        response1.json(),
        response2.json(),
      ]);
      
      // Combinar todos los usuarios de la API
      const allApiUsers = [...data1.data, ...data2.data];
      console.log('✅ Total usuarios API obtenidos:', allApiUsers.length);
      
      return allApiUsers;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ===================================
// Configuración: cambiar a true para simular localmente (sin API)
// ===================================
const USE_LOCAL_SIMULATION = false; // Cambiar a true si querés simular sin usar la API

// ===================================
// Thunk para POST - Crear nuevo usuario
// ===================================
export const createUser = createAsyncThunk(
  'users/createUser',
  async (userData, { rejectWithValue }) => {
    try {
      console.log('📤 Enviando usuario:', userData);
      
      // ===== MODO SIMULACIÓN LOCAL =====
      if (USE_LOCAL_SIMULATION) {
        console.log('🔧 Usando simulación local (sin API)');
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simular delay de red
        
        const simulatedResponse = {
          name: userData.name,
          job: userData.job,
          id: Math.floor(Math.random() * 10000).toString(),
          createdAt: new Date().toISOString(),
        };
        
        console.log('✅ Usuario simulado creado:', simulatedResponse);
        return simulatedResponse;
      }
      
      // ===== MODO API REAL =====
      console.log('📤 JSON stringified:', JSON.stringify(userData));
      
      // Reqres.in ahora requiere API key gratuita
      const requestOptions = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': 'reqres-free-v1', // API key gratuita de Reqres.in
        },
        body: JSON.stringify(userData),
      };
      
      console.log('📤 Request options:', requestOptions);
      console.log('📤 URL:', 'https://reqres.in/api/users');
      
      const response = await fetch('https://reqres.in/api/users', requestOptions);
      
      console.log('📥 Respuesta status:', response.status);
      console.log('📥 Respuesta headers:', JSON.stringify([...response.headers]));
      
      // Leer el body de la respuesta
      const responseText = await response.text();
      console.log('📥 Respuesta text:', responseText);
      
      if (!response.ok) {
        console.error('❌ Error response:', responseText);
        console.error('❌ Error status:', response.status);
        
        // Intentar parsear como JSON para ver el error
        try {
          const errorData = JSON.parse(responseText);
          console.error('❌ Error data:', errorData);
          return rejectWithValue(errorData.error || `Error ${response.status}: ${responseText}`);
        } catch {
          return rejectWithValue(`Error ${response.status}: ${responseText}`);
        }
      }
      
      // Parsear la respuesta exitosa
      const data = JSON.parse(responseText);
      console.log('✅ Usuario creado exitosamente:', data);
      
      // reqres.in devuelve: { name, job, id, createdAt }
      return data;
    } catch (error) {
      console.error('❌ Error en createUser:', error);
      console.error('❌ Error stack:', error.stack);
      return rejectWithValue(error.message || 'Error desconocido al crear usuario');
    }
  }
);

// ===================================
// Slice de usuarios
// ===================================
const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    // Limpiar error de creación
    clearCreateError: (state) => {
      state.createError = null;
      state.createStatus = 'idle';
    },
    // Cambiar de página (paginación local)
    changePage: (state, action) => {
      const page = action.payload;
      state.currentPage = page;
      
      // Calcular índices para paginación
      const startIndex = (page - 1) * state.usersPerPage;
      const endIndex = startIndex + state.usersPerPage;
      
      // Obtener usuarios para la página actual
      state.items = state.allUsers.slice(startIndex, endIndex);
      
      console.log(`📄 Página ${page}: Mostrando ${state.items.length} usuarios (${startIndex + 1}-${Math.min(endIndex, state.allUsers.length)} de ${state.allUsers.length})`);
    },
  },
  extraReducers: (builder) => {
    builder
      // === fetchUsers (GET) ===
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        
        // Lista de trabajos ficticios para usuarios de la API
        const jobs = [
          'Designer',
          'Developer',
          'Product Manager',
          'Marketing Specialist',
          'Data Analyst',
          'UX Researcher',
          'Software Engineer',
          'Sales Manager',
          'Business Analyst',
          'Project Manager',
          'Content Writer',
          'Quality Assurance',
        ];
        
        // Enriquecer usuarios de API con campo "job"
        const enrichedUsers = action.payload.map((user) => ({
          ...user,
          job: jobs[user.id % jobs.length],
        }));
        
        // Guardar usuarios de API
        state.apiUsers = enrichedUsers;
        
        // Combinar usuarios locales + API y ordenar descendente
        state.allUsers = [
          ...state.localUsers,
          ...enrichedUsers,
        ].sort((a, b) => {
          // Primero por isLocal (locales primero), luego por ID descendente
          if (a.isLocal && !b.isLocal) return -1;
          if (!a.isLocal && b.isLocal) return 1;
          return b.id - a.id;
        });
        
        // Calcular total de páginas
        state.totalPages = Math.ceil(state.allUsers.length / state.usersPerPage);
        
        // Paginar para página actual
        const startIndex = (state.currentPage - 1) * state.usersPerPage;
        const endIndex = startIndex + state.usersPerPage;
        state.items = state.allUsers.slice(startIndex, endIndex);
        
        console.log(`✅ Total usuarios: ${state.allUsers.length} (${state.localUsers.length} locales + ${enrichedUsers.length} API)`);
        console.log(`📊 Total páginas: ${state.totalPages} (${state.usersPerPage} usuarios/página)`);
        console.log(`📄 Página ${state.currentPage}: Mostrando ${state.items.length} usuarios`);
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Error al obtener usuarios';
      })
      // === createUser (POST) ===
      .addCase(createUser.pending, (state) => {
        state.createStatus = 'loading';
        state.createError = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.createStatus = 'succeeded';
        
        const userName = action.payload.name || action.payload.nombre || 'usuario';
        const emailName = userName.toLowerCase().replace(/\s+/g, '.');
        
        const newUser = {
          id: action.payload.id || `temp-${Date.now()}`,
          name: userName,
          email: `${emailName}@prueba.com`,
          job: action.payload.job || action.payload.trabajo || 'Sin trabajo',
          createdAt: action.payload.createdAt || new Date().toISOString(),
          uniqueId: `new-${Date.now()}-${Math.random()}`,
          isLocal: true,
        };
        
        // Agregar a usuarios locales
        state.localUsers.unshift(newUser);
        
        // Recombinar todos los usuarios
        state.allUsers = [
          ...state.localUsers,
          ...state.apiUsers,
        ].sort((a, b) => {
          if (a.isLocal && !b.isLocal) return -1;
          if (!a.isLocal && b.isLocal) return 1;
          return b.id - a.id;
        });
        
        // Recalcular total de páginas
        state.totalPages = Math.ceil(state.allUsers.length / state.usersPerPage);
        
        // Volver a página 1 para ver el nuevo usuario
        state.currentPage = 1;
        
        // Actualizar items de página actual
        const startIndex = 0;
        const endIndex = state.usersPerPage;
        state.items = state.allUsers.slice(startIndex, endIndex);
        
        console.log('✅ Usuario agregado:', newUser.name);
        console.log(`📊 Total: ${state.allUsers.length} usuarios → ${state.totalPages} páginas`);
      })
      .addCase(createUser.rejected, (state, action) => {
        state.createStatus = 'failed';
        state.createError = action.payload || 'Error al crear usuario';
      });
  },
});

export const { clearCreateError, changePage } = usersSlice.actions;
export default usersSlice.reducer;



