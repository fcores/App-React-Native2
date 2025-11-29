// src/features/users/usersSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  createStatus: 'idle',
  error: null,
  createError: null,
};

// ===================================
// Thunk para GET - Obtener usuarios de reqres.in
// ===================================
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (page = 1, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `https://reqres.in/api/users?page=${page}`
      );
      if (!response.ok) {
        throw new Error('Error al obtener usuarios');
      }
      const data = await response.json();
      // reqres.in devuelve: { page, per_page, total, total_pages, data: [...] }
      return data.data; // Array de usuarios
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ===================================
// Thunk para POST - Crear nuevo usuario
// ===================================
export const createUser = createAsyncThunk(
  'users/createUser',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await fetch('https://reqres.in/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      if (!response.ok) {
        throw new Error('Error al crear usuario');
      }
      const data = await response.json();
      // reqres.in devuelve: { name, job, id, createdAt }
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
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
        // Guardar usuarios obtenidos de la API
        state.items = action.payload;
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
        // Agregar el nuevo usuario al INICIO de la lista
        // Como reqres.in NO devuelve email, lo generamos localmente
        const newUser = {
          ...action.payload,
          // Generar email ficticio basado en el nombre
          email: `${action.payload.name.toLowerCase().replace(/\s/g, '.')}@prueba.com`,
          // Agregar uniqueId para evitar conflictos de keys
          uniqueId: `new-${Date.now()}-${Math.random()}`,
        };
        state.items.unshift(newUser);
      })
      .addCase(createUser.rejected, (state, action) => {
        state.createStatus = 'failed';
        state.createError = action.payload || 'Error al crear usuario';
      });
  },
});

export const { clearCreateError } = usersSlice.actions;
export default usersSlice.reducer;



