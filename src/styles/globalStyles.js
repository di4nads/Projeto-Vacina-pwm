import { StyleSheet } from 'react-native';

export const statusConfig = {
  pending: {
    color: '#f39c12',
    label: 'Pendente',
  },
  completed: {
    color: '#27ae60',
    label: 'Completa',
  },
  delayed: {
    color: '#e74c3c',
    label: 'Atrasada',
  },
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1c648e',
  },

  text: {
    fontSize: 16,
    color: '#000000',
  },
});