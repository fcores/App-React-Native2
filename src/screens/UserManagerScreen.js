// src/screens/UserManagerScreen.js
import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Text,
  Surface,
  ActivityIndicator,
  Card,
  Snackbar,
  Banner,
} from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers, createUser, clearCreateError } from '../features/users/usersSlice';
import UserList from '../components/users/UserList';
import UserForm from '../components/users/UserForm';

const UserManagerScreen = () => {
  const dispatch = useDispatch();
  const { items, status, createStatus, error, createError } = useSelector(
    (state) => state.users
  );

  const [showSuccessSnackbar, setShowSuccessSnackbar] = useState(false);
  const [showErrorSnackbar, setShowErrorSnackbar] = useState(false);
  const [showFetchBanner, setShowFetchBanner] = useState(false);

  // ===================================
  // Al montar el componente: obtener usuarios
  // ===================================
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  // ===================================
  // Mostrar banner de error para GET
  // ===================================
  useEffect(() => {
    if (error) {
      setShowFetchBanner(true);
    } else {
      setShowFetchBanner(false);
    }
  }, [error]);

  // ===================================
  // Mostrar error de creación si existe
  // ===================================
  useEffect(() => {
    if (createError) {
      setShowErrorSnackbar(true);
    }
  }, [createError]);

  // ===================================
  // Mostrar mensaje de éxito al crear usuario
  // ===================================
  useEffect(() => {
    if (createStatus === 'succeeded') {
      setShowSuccessSnackbar(true);
      // Reset status después de mostrar mensaje
      setTimeout(() => {
        dispatch(clearCreateError());
      }, 500);
    }
  }, [createStatus, dispatch]);

  // ===================================
  // Handler para crear usuario
  // ===================================
  const handleCreateUser = (userData) => {
    dispatch(createUser(userData));
  };

  const isLoadingUsers = status === 'loading';
  const isCreatingUser = createStatus === 'loading';

  return (
    <View style={styles.container}>
      {/* Header */}
      <Surface style={styles.header} elevation={2}>
        <Text variant="headlineMedium" style={styles.headerText}>
          👥 Gestor de Usuarios
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          Reqres.in API
        </Text>
      </Surface>

      {/* Banner de error para obtención de usuarios */}
      <Banner
        visible={showFetchBanner}
        actions={[
          {
            label: 'Reintentar',
            onPress: () => dispatch(fetchUsers()),
          },
          {
            label: 'Cerrar',
            onPress: () => setShowFetchBanner(false),
          },
        ]}
        icon="alert-circle"
        style={styles.banner}
      >
        <Text style={styles.bannerText}>
          Error al obtener usuarios: {error}
        </Text>
      </Banner>

      {/* Indicador de carga inicial para GET */}
      {isLoadingUsers && items.length === 0 && (
        <Card style={styles.loadingCard}>
          <Card.Content style={styles.loadingContent}>
            <ActivityIndicator size="large" animating={true} color="#1976d2" />
            <Text variant="bodyLarge" style={styles.loadingText}>
              Cargando usuarios…
            </Text>
          </Card.Content>
        </Card>
      )}

      {/* Lista de usuarios */}
      {!isLoadingUsers || items.length > 0 ? (
        <View style={styles.listContainer}>
          <UserList users={items} isLoading={false} />
        </View>
      ) : null}

      {/* Formulario de creación */}
      <UserForm onSubmit={handleCreateUser} isCreating={isCreatingUser} />

      {/* Snackbar de éxito */}
      <Snackbar
        visible={showSuccessSnackbar}
        onDismiss={() => setShowSuccessSnackbar(false)}
        duration={3000}
        style={styles.snackbarSuccess}
      >
        ✅ Usuario creado exitosamente
      </Snackbar>

      {/* Snackbar de error */}
      <Snackbar
        visible={showErrorSnackbar}
        onDismiss={() => {
          setShowErrorSnackbar(false);
          dispatch(clearCreateError());
        }}
        duration={4000}
        action={{
          label: 'Cerrar',
          onPress: () => {
            setShowErrorSnackbar(false);
            dispatch(clearCreateError());
          },
        }}
        style={styles.snackbarError}
      >
        ❌ {createError}
      </Snackbar>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#1976d2',
    marginBottom: 8,
  },
  headerText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#bbdefb',
    textAlign: 'center',
    marginTop: 4,
  },
  banner: {
    backgroundColor: '#ffebee',
    marginHorizontal: 8,
    marginBottom: 8,
  },
  bannerText: {
    color: '#c62828',
  },
  loadingCard: {
    margin: 12,
    backgroundColor: '#fff',
  },
  loadingContent: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  loadingText: {
    marginTop: 12,
    color: '#666',
  },
  listContainer: {
    flex: 1,
  },
  snackbarSuccess: {
    backgroundColor: '#388e3c',
  },
  snackbarError: {
    backgroundColor: '#d32f2f',
  },
});

export default UserManagerScreen;



