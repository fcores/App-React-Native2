// src/screens/UserManagerScreen.js
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import {
  Text,
  Surface,
  ActivityIndicator,
  Card,
  Snackbar,
  Banner,
  Button,
  IconButton,
} from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers, createUser, clearCreateError, changePage } from '../features/users/usersSlice';
import UserList from '../components/users/UserList';
import UserForm from '../components/users/UserForm';

const UserManagerScreen = () => {
  const dispatch = useDispatch();
  const { items, status, createStatus, error, createError, currentPage, totalPages } = useSelector(
    (state) => state.users
  );

  const [showSuccessSnackbar, setShowSuccessSnackbar] = useState(false);
  const [showErrorSnackbar, setShowErrorSnackbar] = useState(false);
  const [showFetchBanner, setShowFetchBanner] = useState(false);

  // ===================================
  // Al montar el componente: obtener todos los usuarios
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

  // ===================================
  // Handlers de paginación
  // ===================================
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      dispatch(changePage(currentPage + 1));
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      dispatch(changePage(currentPage - 1));
    }
  };

  const handleRefresh = () => {
    dispatch(fetchUsers());
  };

  const isLoadingUsers = status === 'loading';
  const isCreatingUser = createStatus === 'loading';

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      {/* Header */}
      <Surface style={styles.header} elevation={2}>
        <Text variant="headlineMedium" style={styles.headerText}>
          {`👥 Gestor de Usuarios`}
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          {`Reqres.in API`}
        </Text>
      </Surface>

      {/* NIELSEN #9: Ayudar a usuarios a recuperarse de errores */}
      <Banner
        visible={showFetchBanner}
        actions={[
          {
            label: 'Reintentar',
            onPress: () => {
              console.log('🔄 Reintentando obtener usuarios...');
              dispatch(fetchUsers());
            },
            icon: 'reload',
          },
          {
            label: 'Cerrar',
            onPress: () => setShowFetchBanner(false),
          },
        ]}
        icon="alert-circle"
        style={styles.banner}
      >
        <View>
          <Text style={styles.bannerTitle}>
            {`Error de conexión`}
          </Text>
          <Text style={styles.bannerText}>
            {`No se pudieron cargar los usuarios. Verifica tu conexión a internet y presiona "Reintentar".`}
          </Text>
          {error && (
            <Text style={styles.bannerDetail}>
              {`Detalle: ${error}`}
            </Text>
          )}
        </View>
      </Banner>

      {/* Indicador de carga inicial para GET */}
      {isLoadingUsers && items.length === 0 && (
        <Card style={styles.loadingCard}>
          <Card.Content style={styles.loadingContent}>
            <ActivityIndicator size="large" animating={true} color="#1976d2" />
            <Text variant="bodyLarge" style={styles.loadingText}>
              {`Cargando usuarios…`}
            </Text>
          </Card.Content>
        </Card>
      )}

      {/* Contenedor con scroll para evitar que el teclado tape el contenido */}
      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Lista de usuarios */}
        {!isLoadingUsers || items.length > 0 ? (
          <View style={styles.listContainer}>
            {/* Paginación superior */}
            {items.length > 0 && (
              <Surface style={styles.paginationContainer} elevation={1}>
                <IconButton
                  icon="chevron-left"
                  size={24}
                  onPress={handlePreviousPage}
                  disabled={currentPage === 1 || isLoadingUsers}
                  iconColor={currentPage === 1 ? '#ccc' : '#1976d2'}
                />
                <View style={styles.pageInfo}>
                  <Text variant="bodyMedium" style={styles.pageText}>
                    {`Página ${currentPage} de ${totalPages}`}
                  </Text>
                  <Text variant="bodySmall" style={styles.pageSubtext}>
                    {`${items.length} usuario${items.length !== 1 ? 's' : ''}`}
                  </Text>
                </View>
                <IconButton
                  icon="chevron-right"
                  size={24}
                  onPress={handleNextPage}
                  disabled={currentPage === totalPages || isLoadingUsers}
                  iconColor={currentPage === totalPages ? '#ccc' : '#1976d2'}
                />
              </Surface>
            )}
            
            <UserList 
              users={items} 
              isLoading={false}
              onRefresh={handleRefresh}
            />
          </View>
        ) : null}

        {/* Formulario de creación */}
        <UserForm 
          onSubmit={handleCreateUser} 
          isCreating={isCreatingUser}
          createSuccess={createStatus === 'succeeded'}
        />
      </ScrollView>

      {/* NIELSEN #1: Visibilidad del estado - Snackbar de éxito con icono */}
      <Snackbar
        visible={showSuccessSnackbar}
        onDismiss={() => setShowSuccessSnackbar(false)}
        duration={3500}
        style={styles.snackbarSuccess}
        action={{
          label: 'OK',
          onPress: () => setShowSuccessSnackbar(false),
          labelStyle: { color: '#fff' },
        }}
      >
        {`✅ Usuario creado y agregado a la lista`}
      </Snackbar>

      {/* NIELSEN #9: Mensajes de error útiles y accionables */}
      <Snackbar
        visible={showErrorSnackbar}
        onDismiss={() => {
          setShowErrorSnackbar(false);
          dispatch(clearCreateError());
        }}
        duration={5000}
        action={{
          label: 'Entendido',
          onPress: () => {
            setShowErrorSnackbar(false);
            dispatch(clearCreateError());
          },
          labelStyle: { color: '#fff' },
        }}
        style={styles.snackbarError}
      >
        {`❌ Error al crear usuario. ${createError || 'Verifica tu conexión e intenta nuevamente.'}`}
      </Snackbar>
    </KeyboardAvoidingView>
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
    elevation: 4,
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
    fontSize: 13,
  },
  banner: {
    backgroundColor: '#ffebee',
    marginHorizontal: 8,
    marginBottom: 8,
    borderRadius: 8,
  },
  bannerTitle: {
    color: '#c62828',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 4,
  },
  bannerText: {
    color: '#d32f2f',
    fontSize: 14,
    lineHeight: 20,
  },
  bannerDetail: {
    color: '#e57373',
    fontSize: 12,
    marginTop: 4,
    fontStyle: 'italic',
  },
  loadingCard: {
    margin: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  loadingContent: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  loadingText: {
    marginTop: 12,
    color: '#666',
    fontSize: 15,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  listContainer: {
    minHeight: 200,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginTop: 8,
    marginBottom: 4,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  pageInfo: {
    alignItems: 'center',
  },
  pageText: {
    color: '#424242',
    fontWeight: '600',
  },
  pageSubtext: {
    color: '#757575',
    fontSize: 12,
    marginTop: 2,
  },
  snackbarSuccess: {
    backgroundColor: '#2e7d32',
    marginBottom: 16,
  },
  snackbarError: {
    backgroundColor: '#c62828',
    marginBottom: 16,
  },
});

export default UserManagerScreen;



