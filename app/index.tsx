import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { styles } from './css/style';
import { Link } from 'expo-router';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Página Inicial</Text>
      <Link style={styles.btn} href="/dashboard">
        <Text>Dashboard</Text>
      </Link>
      <StatusBar style="auto" />
    </View>
  );
}