// src/components/users/UserList.js
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Text, Card } from 'react-native-paper';
import UserItem from './UserItem';

/**
 * Componente que renderiza la lista de usuarios
 * Props:
 *  - users: array de objetos usuario
 *  - isLoading: boolean
 */
const UserList = ({ users, isLoading }) => {
  if (isLoading) {
    return null; // El loading se maneja en UserManagerScreen
  }

  return (
    <FlatList
      data={users}
      keyExtractor={(item, index) =>
        item.uniqueId || item.id?.toString() || `user-${index}`
      }
      renderItem={({ item }) => <UserItem user={item} />}
      ListEmptyComponent={
        <Card style={styles.emptyCard}>
          <Card.Content>
            <Text variant="bodyLarge" style={styles.emptyText}>
              👤 No hay usuarios para mostrar
            </Text>
          </Card.Content>
        </Card>
      }
      contentContainerStyle={users.length === 0 && styles.emptyList}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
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
});

export default UserList;



