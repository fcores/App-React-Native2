// src/components/users/UserList.js
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text, Card, Button } from 'react-native-paper';
import UserItem from './UserItem';

/**
 * Componente que renderiza la lista de usuarios
 * Props:
 *  - users: array de objetos usuario
 *  - isLoading: boolean
 *  - onRefresh: función para recargar datos
 */
const UserList = ({ users, isLoading, onRefresh }) => {
  if (isLoading) {
    return null; // El loading se maneja en UserManagerScreen
  }

  // Si no hay usuarios, mostrar estado vacío
  if (users.length === 0) {
    return (
      <Card style={styles.emptyCard} mode="outlined">
        <Card.Content style={styles.emptyContent}>
          <Text variant="displaySmall" style={styles.emptyIcon}>
            {`👥`}
          </Text>
          <Text variant="titleLarge" style={styles.emptyTitle}>
            {`No hay usuarios`}
          </Text>
          <Text variant="bodyMedium" style={styles.emptyText}>
            {`Aún no hay usuarios en la lista. Crea tu primer usuario usando el formulario de abajo.`}
          </Text>
          {onRefresh && (
            <Button
              mode="outlined"
              onPress={onRefresh}
              icon="reload"
              style={styles.emptyButton}
            >
              {`Recargar`}
            </Button>
          )}
        </Card.Content>
      </Card>
    );
  }

  // Renderizar lista de usuarios
  return (
    <View>
      {users.map((item, index) => (
        <UserItem 
          key={item.uniqueId || item.id?.toString() || `user-${index}`} 
          user={item} 
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  emptyCard: {
    margin: 24,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderColor: '#e0e0e0',
  },
  emptyContent: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    color: '#424242',
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: '#757575',
    lineHeight: 22,
    marginBottom: 20,
  },
  emptyButton: {
    marginTop: 8,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 20,
  },
});

export default UserList;



