// src/screens/HomeScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Card,
  ActivityIndicator,
  Snackbar,
  Banner,
  Chip,
  Surface,
} from 'react-native-paper';
import { useSelector, useDispatch } from 'react-redux';
import { fetchPosts, addPost, clearAddError } from '../features/posts/postsSlice';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const { items, fetchStatus, addStatus, fetchError, addError } = useSelector(
    (state) => state.posts
  );

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [showSuccessSnackbar, setShowSuccessSnackbar] = useState(false);
  const [showFetchBanner, setShowFetchBanner] = useState(false);

  // Al montar el componente, obtener publicaciones
  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  // Mostrar error de obtención de posts
  useEffect(() => {
    if (fetchError) {
      setShowFetchBanner(true);
    } else {
      setShowFetchBanner(false);
    }
  }, [fetchError]);

  // Mostrar error de creación si existe
  useEffect(() => {
    if (addError) {
      setSnackbarMessage(addError);
      setShowSnackbar(true);
    }
  }, [addError]);

  // Limpiar formulario cuando se crea exitosamente
  useEffect(() => {
    if (addStatus === 'succeeded') {
      setTitle('');
      setBody('');
      setShowSuccessSnackbar(true);
      setTimeout(() => {
        dispatch(clearAddError()); // Reset status
      }, 500);
    }
  }, [addStatus, dispatch]);

  const handleAddPost = () => {
    // Validar campos no vacíos
    if (!title.trim() || !body.trim()) {
      setSnackbarMessage('Por favor completa título y contenido');
      setShowSnackbar(true);
      return;
    }

    const newPost = {
      title,
      body,
      userId: 1,
    };

    dispatch(addPost(newPost));
  };

  const isFetchingPosts = fetchStatus === 'loading';
  const isAddingPost = addStatus === 'loading';

  return (
    <View style={styles.container}>
      {/* Header */}
      <Surface style={styles.header} elevation={2}>
        <Text variant="headlineMedium" style={styles.headerText}>
          📱 MiniBlog de Clases
        </Text>
      </Surface>

      {/* Banner de error para obtención de posts */}
      <Banner
        visible={showFetchBanner}
        actions={[
          {
            label: 'Reintentar',
            onPress: () => dispatch(fetchPosts()),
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
          Error al obtener publicaciones: {fetchError}
        </Text>
      </Banner>

      {/* Indicador de carga para GET */}
      {isFetchingPosts && (
        <Card style={styles.loadingCard}>
          <Card.Content style={styles.loadingContent}>
            <ActivityIndicator size="large" animating={true} color="#6200ee" />
            <Text variant="bodyLarge" style={styles.loadingText}>
              Cargando publicaciones…
            </Text>
          </Card.Content>
        </Card>
      )}

      {/* Lista de publicaciones */}
      <FlatList
        data={items}
        keyExtractor={(item, index) =>
          item.uniqueId || `post-${item.id}-${index}`
        }
        renderItem={({ item }) => (
          <Card style={styles.postCard} mode="elevated">
            <Card.Content>
              <Text variant="titleMedium" style={styles.postTitle}>
                {item.title}
              </Text>
              <Text variant="bodyMedium" style={styles.postBody}>
                {item.body}
              </Text>
            </Card.Content>
            <Card.Actions>
              <Chip icon="account-circle" style={styles.chip}>
                Usuario {item.userId}
              </Chip>
            </Card.Actions>
          </Card>
        )}
        ListEmptyComponent={
          !isFetchingPosts && !fetchError && (
            <Card style={styles.emptyCard}>
              <Card.Content>
                <Text variant="bodyLarge" style={styles.emptyText}>
                  📭 No hay publicaciones todavía
                </Text>
              </Card.Content>
            </Card>
          )
        }
        contentContainerStyle={items.length === 0 && styles.emptyList}
      />

      {/* Formulario de nueva publicación */}
      <Surface style={styles.form} elevation={4}>
        <Text variant="titleLarge" style={styles.formTitle}>
          ✍️ Nueva publicación
        </Text>
        
        <TextInput
          mode="outlined"
          label="Título"
          placeholder="Escribe el título..."
          value={title}
          onChangeText={setTitle}
          disabled={isAddingPost}
          style={styles.input}
          outlineColor="#6200ee"
          activeOutlineColor="#6200ee"
        />
        
        <TextInput
          mode="outlined"
          label="Contenido"
          placeholder="Escribe el contenido..."
          value={body}
          onChangeText={setBody}
          multiline
          numberOfLines={3}
          disabled={isAddingPost}
          style={styles.input}
          outlineColor="#6200ee"
          activeOutlineColor="#6200ee"
        />
        
        {/* Indicador de envío */}
        {isAddingPost && (
          <View style={styles.sendingContainer}>
            <ActivityIndicator animating={true} color="#6200ee" />
            <Text variant="bodyMedium" style={styles.sendingText}>
              Enviando publicación…
            </Text>
          </View>
        )}
        
        <Button
          mode="contained"
          onPress={handleAddPost}
          disabled={!title.trim() || !body.trim() || isAddingPost}
          loading={isAddingPost}
          icon="send"
          style={styles.button}
          buttonColor="#6200ee"
        >
          {isAddingPost ? 'Enviando...' : 'PUBLICAR'}
        </Button>
      </Surface>

      {/* Snackbar para errores */}
      <Snackbar
        visible={showSnackbar}
        onDismiss={() => {
          setShowSnackbar(false);
          dispatch(clearAddError());
        }}
        duration={4000}
        action={{
          label: 'Cerrar',
          onPress: () => {
            setShowSnackbar(false);
            dispatch(clearAddError());
          },
        }}
        style={styles.snackbarError}
      >
        ❌ {snackbarMessage}
      </Snackbar>

      {/* Snackbar para éxito */}
      <Snackbar
        visible={showSuccessSnackbar}
        onDismiss={() => setShowSuccessSnackbar(false)}
        duration={3000}
        style={styles.snackbarSuccess}
      >
        ✅ Publicación creada exitosamente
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
    backgroundColor: '#6200ee',
    marginBottom: 8,
  },
  headerText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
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
    margin: 8,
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
  postCard: {
    margin: 8,
    backgroundColor: '#fff',
  },
  postTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  postBody: {
    color: '#666',
    lineHeight: 22,
  },
  chip: {
    marginTop: 8,
    backgroundColor: '#e1bee7',
  },
  emptyCard: {
    margin: 16,
    backgroundColor: '#fff',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  form: {
    margin: 8,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  formTitle: {
    marginBottom: 16,
    color: '#333',
    fontWeight: 'bold',
  },
  input: {
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  sendingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#f3e5f5',
    borderRadius: 8,
  },
  sendingText: {
    marginLeft: 12,
    color: '#6200ee',
  },
  button: {
    marginTop: 8,
    borderRadius: 8,
  },
  snackbarError: {
    backgroundColor: '#d32f2f',
  },
  snackbarSuccess: {
    backgroundColor: '#388e3c',
  },
});

export default HomeScreen;
