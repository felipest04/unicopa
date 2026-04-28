import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
       <Image source={require("./assets/unicopa.png")} style={styles.logo} />
      <Text style={styles.texto}>Calendário</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#010314',
  
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  texto: {
    color: '#ffff', 
    fontSize: 30,
  },
  logo: {
    width: 120,
    height: 120,
    resizeMode: "contain",
    marginBottom: 20,
  },
});