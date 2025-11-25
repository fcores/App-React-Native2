import React from 'react';
import { Provider } from 'react-redux';
import { PaperProvider } from 'react-native-paper';
import { store } from './src/store/store';
import UserManagerScreen from './src/screens/UserManagerScreen';
// import HomeScreen from './src/screens/HomeScreen'; // Consigna 1

export default function App() {
  return (
    <Provider store={store}>
      <PaperProvider>
        <UserManagerScreen />
      </PaperProvider>
    </Provider>
  );
}
