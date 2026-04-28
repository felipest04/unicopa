import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Image source={require("./assets/unicopa.png")} style={styles.logo} />
      <Text style={styles.texto}>Calendário</Text>
      <StatusBar style="auto" />

      <View style={styles.card}>
        <Text style={styles.data}>11/06</Text>
        <Text style={styles.grupo}>GRUPO A México x África do Sul</Text>
        <View style={styles.jogo}>
          <Image source={require("./assets/mexico.png")} style={styles.bandeira}/>
          <Text style={styles.sigla}>MEX</Text>
          <View style={styles.centro}>
            <Text style={styles.horario}>16:00</Text>
            <Text style={styles.vs}>vs</Text>
          </View>
          <Image source={require("./assets/south africa.png")} style={styles.bandeira}/>
          <Text style={styles.sigla}>RSA</Text>
        </View>
        <View style={styles.rodape}>
          <Text style={styles.cinza}>Estádio Azteca</Text>
          <Text style={styles.cinza}>Cidade do México • México</Text>
        </View>

       
        <Text style={styles.grupo}>GRUPO A Coreia do Sul x Tchéquia</Text>
        <View style={styles.jogo}>
          <Image source={require("./assets/south korea.png")} style={styles.bandeira}/>
          <Text style={styles.sigla}>KOR</Text>
          <View style={styles.centro}>
            <Text style={styles.horario}>23:00</Text>
            <Text style={styles.vs}>vs</Text>
          </View>
          <Image source={require("./assets/czech republic.png")} style={styles.bandeira}/>
          <Text style={styles.sigla}>CZE</Text>
        </View>
        <View style={styles.rodape}>
          <Text style={styles.cinza}>Estádio Akron</Text>
          <Text style={styles.cinza}>Guadalajara • México</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#010314",

    alignItems: "center",
    justifyContent: "center",
  },

  texto: {
    color: "#ffff",
    fontSize: 30,
  },
  logo: {
    width: 120,
    height: 120,
    resizeMode: "contain",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#0d1030",
    margin: 16,
    borderRadius: 12,
    padding: 16,
  },
  data: {
    color: "#f5a623",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  grupo: {
    color: "#7a7faa",
    fontSize: 11,
    marginBottom: 10,
  },
  jogo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  bandeira: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  sigla: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  centro: {
    alignItems: "center",
  },
  horario: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  vs: {
    color: "#7a7faa",
    fontSize: 12,
  },
  cinza: {
    color: "#7a7faa",
    fontSize: 11,
  },
  bandeira: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});
