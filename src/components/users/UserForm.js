// src/components/users/UserForm.js
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Text, Surface, ActivityIndicator } from 'react-native-paper';

/**
 * Formulario de creación de usuarios
 * Props:
 *  - onSubmit: función que recibe { name, job }
 *  - isCreating: boolean indicando si está en proceso de creación
 */
const UserForm = ({ onSubmit, isCreating }) => {
  const [name, setName] = useState('');
  const [job, setJob] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = () => {
    // Validar campos obligatorios
    if (!name.trim()) {
      setValidationError('El nombre es obligatorio');
      return;
    }
    if (!job.trim()) {
      setValidationError('El trabajo es obligatorio');
      return;
    }

    // Limpiar error de validación
    setValidationError('');

    // Llamar a la función del padre con los datos
    onSubmit({ name: name.trim(), job: job.trim() });

    // Limpiar formulario después de enviar
    setName('');
    setJob('');
  };

  return (
    <Surface style={styles.surface} elevation={4}>
      <Text variant="titleLarge" style={styles.title}>
        ➕ Crear nuevo usuario
      </Text>

      {/* Campo Name */}
      <TextInput
        mode="outlined"
        label="Nombre *"
        placeholder="Ej: Juan Pérez"
        value={name}
        onChangeText={(text) => {
          setName(text);
          setValidationError(''); // Limpiar error al escribir
        }}
        disabled={isCreating}
        style={styles.input}
        outlineColor="#1976d2"
        activeOutlineColor="#1976d2"
        error={validationError.includes('nombre')}
      />

      {/* Campo Job */}
      <TextInput
        mode="outlined"
        label="Trabajo *"
        placeholder="Ej: Desarrollador"
        value={job}
        onChangeText={(text) => {
          setJob(text);
          setValidationError(''); // Limpiar error al escribir
        }}
        disabled={isCreating}
        style={styles.input}
        outlineColor="#1976d2"
        activeOutlineColor="#1976d2"
        error={validationError.includes('trabajo')}
      />

      {/* Mensaje de validación */}
      {validationError ? (
        <Text variant="bodySmall" style={styles.errorText}>
          ⚠️ {validationError}
        </Text>
      ) : null}

      {/* Indicador de envío */}
      {isCreating && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator animating={true} color="#1976d2" />
          <Text variant="bodyMedium" style={styles.loadingText}>
            Creando usuario…
          </Text>
        </View>
      )}

      {/* Botón de envío */}
      <Button
        mode="contained"
        onPress={handleSubmit}
        disabled={!name.trim() || !job.trim() || isCreating}
        loading={isCreating}
        icon="account-plus"
        style={styles.button}
        buttonColor="#1976d2"
      >
        {isCreating ? 'Creando...' : 'CREAR USUARIO'}
      </Button>
    </Surface>
  );
};

const styles = StyleSheet.create({
  surface: {
    margin: 12,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  title: {
    marginBottom: 16,
    color: '#333',
    fontWeight: 'bold',
  },
  input: {
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  errorText: {
    color: '#d32f2f',
    marginBottom: 8,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
  },
  loadingText: {
    marginLeft: 12,
    color: '#1976d2',
  },
  button: {
    marginTop: 8,
    borderRadius: 8,
  },
});

export default UserForm;



