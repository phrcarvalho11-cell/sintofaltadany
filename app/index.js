import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bem-vindo</Text>

      <Text style={styles.subtitulo}>
        Escolha uma opção para continuar
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push("/cadastro")}
      >
        <Text style={styles.textoBotao}>Cadastrar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botao, styles.botaoLogin]}
        onPress={() => router.push("/login")}
      >
        <Text style={styles.textoBotao}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    padding: 20,
  },

  titulo: {
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 10,
  },

  subtitulo: {
    fontSize: 16,
    color: "#666",
    marginBottom: 40,
  },

  botao: {
    width: "100%",
    backgroundColor: "#ff0000",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },

  botaoLogin: {
    backgroundColor: "#000000",
  },

  textoBotao: {
    color: "#FFF",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});