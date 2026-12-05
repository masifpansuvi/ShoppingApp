import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider,  useSafeAreaInsets,} from 'react-native-safe-area-context';
import Login from './src/components/Home/Login.jsx';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Login />
    </SafeAreaProvider>
  );
}
export default App;
