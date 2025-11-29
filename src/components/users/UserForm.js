// src/components/users/UserForm.js
import React, { useState, useRef } from 'react';
import { View, StyleSheet, Keyboard, ScrollView } from 'react-native';
import { TextInput, Button, Text, Surface, ActivityIndicator, HelperText, IconButton } from 'react-native-paper';

/**
 * Formulario de creación de usuarios
 * Props:
 *  - onSubmit: función que recibe { name, job }
 *  - isCreating: boolean indicando si está en proceso de creación
 *  - createSuccess: boolean indicando si la creación fue exitosa
 */
const UserForm = ({ onSubmit, isCreating, createSuccess }) => {
  const [name, setName] = useState('');
  const [job, setJob] = useState('');
  const [nameError, setNameError] = useState('');
  const [jobError, setJobError] = useState('');
  const [nameTouched, setNameTouched] = useState(false);
  const [jobTouched, setJobTouched] = useState(false);
  
  const jobInputRef = useRef(null);

  // Limpiar formulario cuando la creación es exitosa
  React.useEffect(() => {
    if (createSuccess) {
      setName('');
      setJob('');
      setNameError('');
      setJobError('');
      setNameTouched(false);
      setJobTouched(false);
    }
  }, [createSuccess]);

  // ===================================
  // NIELSEN #5: Prevención de errores
  // Validación en tiempo real
  // ===================================
  const validateName = (value) => {
    if (!value.trim()) {
      return 'El nombre es obligatorio';
    }
    if (value.trim().length < 2) {
      return 'El nombre debe tener al menos 2 caracteres';
    }
    if (value.trim().length > 50) {
      return 'El nombre no puede exceder 50 caracteres';
    }
    return '';
  };

  const validateJob = (value) => {
    if (!value.trim()) {
      return 'El trabajo es obligatorio';
    }
    if (value.trim().length < 2) {
      return 'El trabajo debe tener al menos 2 caracteres';
    }
    return '';
  };

  const handleNameChange = (text) => {
    setName(text);
    if (nameTouched) {
      setNameError(validateName(text));
    }
  };

  const handleJobChange = (text) => {
    setJob(text);
    if (jobTouched) {
      setJobError(validateJob(text));
    }
  };

  const handleNameBlur = () => {
    setNameTouched(true);
    setNameError(validateName(name));
  };

  const handleJobBlur = () => {
    setJobTouched(true);
    setJobError(validateJob(job));
  };

  // ===================================
  // NIELSEN #3: Control y libertad del usuario
  // Permitir limpiar el formulario
  // ===================================
  const handleClear = () => {
    setName('');
    setJob('');
    setNameError('');
    setJobError('');
    setNameTouched(false);
    setJobTouched(false);
    Keyboard.dismiss();
  };

  const handleSubmit = () => {
    // Validar todos los campos
    const nameValidation = validateName(name);
    const jobValidation = validateJob(job);

    setNameError(nameValidation);
    setJobError(jobValidation);
    setNameTouched(true);
    setJobTouched(true);

    if (nameValidation || jobValidation) {
      return;
    }

    // Cerrar teclado
    Keyboard.dismiss();

    // Llamar a la función del padre con los datos
    onSubmit({ name: name.trim(), job: job.trim() });
  };

  const isFormValid = name.trim().length >= 2 && job.trim().length >= 2 && !nameError && !jobError;

  return (
    <Surface style={styles.surface} elevation={4}>
      <View style={styles.headerContainer}>
        <Text variant="titleLarge" style={styles.title}>
          {`➕ Crear nuevo usuario`}
        </Text>
        {/* NIELSEN #3: Control del usuario - Botón limpiar */}
        {(name || job) && !isCreating && (
          <IconButton
            icon="broom"
            size={20}
            onPress={handleClear}
            iconColor="#666"
            style={styles.clearButton}
          />
        )}
      </View>

      {/* NIELSEN #10: Ayuda y documentación */}
      <Text variant="bodySmall" style={styles.helperIntro}>
        {`Complete los datos del nuevo usuario`}
      </Text>

      {/* Campo Name con validación en tiempo real */}
      <TextInput
        mode="outlined"
        label="Nombre completo *"
        placeholder="Ej: Juan Pérez"
        value={name}
        onChangeText={handleNameChange}
        onBlur={handleNameBlur}
        disabled={isCreating}
        style={styles.input}
        outlineColor={nameError && nameTouched ? '#d32f2f' : '#1976d2'}
        activeOutlineColor={nameError && nameTouched ? '#d32f2f' : '#1976d2'}
        error={nameError && nameTouched}
        left={<TextInput.Icon icon="account" />}
        maxLength={50}
        autoCapitalize="words"
        autoComplete="name"
        returnKeyType="next"
        onSubmitEditing={() => jobInputRef.current?.focus()}
        blurOnSubmit={false}
      />
      {/* NIELSEN #9: Ayudar a reconocer y recuperarse de errores */}
      <HelperText type={nameError && nameTouched ? 'error' : 'info'} visible={true}>
        {nameError && nameTouched ? nameError : `${name.length}/50 caracteres`}
      </HelperText>

      {/* Campo Job con validación en tiempo real */}
      <TextInput
        ref={jobInputRef}
        mode="outlined"
        label="Trabajo o profesión *"
        placeholder="Ej: Desarrollador, Diseñador"
        value={job}
        onChangeText={handleJobChange}
        onBlur={handleJobBlur}
        disabled={isCreating}
        style={styles.input}
        outlineColor={jobError && jobTouched ? '#d32f2f' : '#1976d2'}
        activeOutlineColor={jobError && jobTouched ? '#d32f2f' : '#1976d2'}
        error={jobError && jobTouched}
        left={<TextInput.Icon icon="briefcase" />}
        autoCapitalize="sentences"
        returnKeyType="done"
        onSubmitEditing={handleSubmit}
      />
      {/* NIELSEN #9: Mensajes de error claros */}
      <HelperText type={jobError && jobTouched ? 'error' : 'info'} visible={true}>
        {jobError && jobTouched ? jobError : 'Ingrese la ocupación del usuario'}
      </HelperText>

      {/* NIELSEN #1: Visibilidad del estado del sistema */}
      {isCreating && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator animating={true} color="#1976d2" size="small" />
          <Text variant="bodyMedium" style={styles.loadingText}>
            {`Enviando datos a la API...`}
          </Text>
        </View>
      )}

      {/* Botón de envío con mejor feedback */}
      <View style={styles.buttonContainer}>
        <Button
          mode="contained"
          onPress={handleSubmit}
          disabled={!isFormValid || isCreating}
          loading={isCreating}
          icon={isCreating ? 'cloud-upload' : 'account-plus'}
          style={[styles.button, (!isFormValid && !isCreating) && styles.buttonDisabled]}
          buttonColor={isFormValid && !isCreating ? '#1976d2' : '#999'}
          contentStyle={styles.buttonContent}
        >
          {isCreating ? 'Enviando...' : 'Crear usuario'}
        </Button>
        
        {/* NIELSEN #6: Reconocimiento antes que recuerdo */}
        {!isFormValid && !isCreating && (
          <HelperText type="info" visible={true} style={styles.buttonHelper}>
            {`Complete todos los campos para continuar`}
          </HelperText>
        )}
      </View>
    </Surface>
  );
};

const styles = StyleSheet.create({
  surface: {
    margin: 12,
    marginBottom: 24,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 4,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    color: '#333',
    fontWeight: 'bold',
    flex: 1,
  },
  clearButton: {
    margin: 0,
  },
  helperIntro: {
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
  },
  input: {
    marginBottom: 4,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 12,
    padding: 12,
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
  },
  loadingText: {
    marginLeft: 12,
    color: '#1976d2',
    fontSize: 14,
  },
  buttonContainer: {
    marginTop: 8,
  },
  button: {
    borderRadius: 8,
  },
  buttonContent: {
    paddingVertical: 6,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonHelper: {
    textAlign: 'center',
    marginTop: 4,
  },
});

export default UserForm;



