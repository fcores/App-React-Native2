// src/components/users/UserItem.js
import React from 'react';
import { StyleSheet } from 'react-native';
import { Card, Text, Avatar, Chip } from 'react-native-paper';

/**
 * Componente presentacional para mostrar un usuario individual
 * Props:
 *  - user: objeto con { id, first_name, last_name, email, avatar }
 */
const UserItem = ({ user }) => {
  const fullName = user.name 
    ? user.name 
    : `${user.first_name || ''} ${user.last_name || ''}`.trim();

  // Obtener iniciales para el avatar
  const getInitials = (name) => {
    const words = name.split(' ');
    if (words.length >= 2) {
      return `${words[0][0]}${words[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <Card style={styles.card} mode="elevated">
      <Card.Title
        title={fullName}
        subtitle={user.email || 'Sin email'}
        left={(props) => (
          user.avatar ? (
            <Avatar.Image
              {...props}
              size={48}
              source={{ uri: user.avatar }}
            />
          ) : (
            <Avatar.Text
              {...props}
              size={48}
              label={getInitials(fullName)}
              style={styles.avatar}
            />
          )
        )}
        titleStyle={styles.title}
        subtitleStyle={styles.subtitle}
      />
      <Card.Content>
        {user.job && (
          <Chip icon="briefcase" style={styles.chip} textStyle={styles.chipText}>
            {user.job}
          </Chip>
        )}
        {user.id && (
          <Text variant="bodySmall" style={styles.idText}>
            ID: {user.id}
          </Text>
        )}
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 12,
    marginVertical: 6,
    backgroundColor: '#fff',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
  },
  subtitle: {
    color: '#666',
    fontSize: 14,
  },
  avatar: {
    backgroundColor: '#1976d2',
  },
  chip: {
    alignSelf: 'flex-start',
    marginTop: 8,
    backgroundColor: '#e3f2fd',
  },
  chipText: {
    color: '#1976d2',
    fontSize: 12,
  },
  idText: {
    marginTop: 8,
    color: '#999',
    fontStyle: 'italic',
  },
});

export default UserItem;

