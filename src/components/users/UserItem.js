// src/components/users/UserItem.js
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Text, Avatar, Chip, Divider } from 'react-native-paper';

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
    if (!name || name.trim() === '') {
      return '??'; // Fallback si no hay nombre
    }
    const cleanName = name.trim();
    const words = cleanName.split(' ');
    if (words.length >= 2) {
      return `${words[0][0]}${words[1][0]}`.toUpperCase();
    }
    return cleanName.slice(0, 2).toUpperCase();
  };

  return (
    <Card style={styles.card} mode="elevated" accessible={true}>
      <Card.Title
        title={fullName || 'Usuario sin nombre'}
        subtitle={user.email || 'Sin email'}
        left={(props) => (
          user.avatar ? (
            <Avatar.Image
              {...props}
              size={52}
              source={{ uri: user.avatar }}
              accessible={true}
              accessibilityLabel={`Foto de ${fullName}`}
            />
          ) : (
            <Avatar.Text
              {...props}
              size={52}
              label={getInitials(fullName)}
              style={styles.avatar}
              accessible={true}
              accessibilityLabel={`Iniciales de ${fullName}`}
            />
          )
        )}
        titleStyle={styles.title}
        subtitleStyle={styles.subtitle}
      />
      
      {/* NIELSEN #8: Diseño minimalista - Separador sutil */}
      {(user.job || user.id) && <Divider style={styles.divider} />}
      
      <Card.Content style={styles.content}>
        <View style={styles.infoRow}>
          {/* NIELSEN #2: Match sistema-mundo real - Etiquetas claras */}
          {user.job && user.job.trim() !== '' && (
            <Chip 
              icon="briefcase" 
              style={styles.chip} 
              textStyle={styles.chipText}
            >
              {user.job}
            </Chip>
          )}
          {user.id && (
            <Chip 
              icon="pound" 
              style={styles.idChip} 
              textStyle={styles.idChipText}
            >
              {`${user.id}`}
            </Chip>
          )}
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 12,
    marginVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 2,
  },
  title: {
    fontWeight: '600',
    fontSize: 16,
    color: '#212121',
    letterSpacing: 0.15,
  },
  subtitle: {
    color: '#757575',
    fontSize: 14,
    marginTop: 2,
  },
  avatar: {
    backgroundColor: '#1976d2',
  },
  divider: {
    marginHorizontal: 16,
    marginVertical: 8,
    backgroundColor: '#e0e0e0',
  },
  content: {
    paddingTop: 0,
    paddingBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    alignItems: 'center',
  },
  chip: {
    backgroundColor: '#e3f2fd',
    height: 32,
  },
  chipText: {
    color: '#1565c0',
    fontSize: 13,
    fontWeight: '500',
  },
  idChip: {
    backgroundColor: '#f5f5f5',
    height: 32,
  },
  idChipText: {
    color: '#616161',
    fontSize: 12,
  },
});

export default UserItem;

