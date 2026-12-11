import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider,  useSafeAreaInsets,} from 'react-native-safe-area-context';
import StackNavigation from './src/components/Home/StackNavigation.jsx';
import  { Provider, useSelector } from 'react-redux';
import { store, persistor } from './src/redux/store.js'
import { PersistGate } from 'redux-persist/integration/react';
import { useEffect } from 'react';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  
  
  useEffect(() => {
    
  }, []);
 
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Provider store={store}>
        <PersistGate persistor={persistor}>
          <StackNavigation />
        </PersistGate>
      </Provider>
    </SafeAreaProvider>
  );
}
export default App;
