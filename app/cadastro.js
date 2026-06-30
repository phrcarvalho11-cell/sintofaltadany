import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";

const API_URL = "http://localhost:3000";

export default function App() {
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const [mensagemSistema, setMensagemSistema] = useState("");
  const [tipoMensagem, setTipoMensagem] = useState("");

  async function cadastrar() {
    if (nome === "") {
      setMensagemSistema("Digite seu nome!");
      setTipoMensagem("erro");
      return;
    }

    if (email === "") {
      setMensagemSistema("Digite seu e-mail!");
      setTipoMensagem("erro");
      return;
    }

    if (!email.includes("@")) {
      setMensagemSistema("Digite um e-mail válido!");
      setTipoMensagem("erro");
      return;
    }

    if (senha === "") {
      setMensagemSistema("Digite sua senha!");
      setTipoMensagem("erro");
      return;
    }

    if (senha.length < 6) {
      setMensagemSistema("A senha deve ter pelo menos 6 caracteres!");
      setTipoMensagem("erro");
      return;
    }

    try {
      const resposta = await fetch(`${API_URL}/cadastro`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome,
          email,
          senha,
        }),
      });

      const dados = await resposta.json();

      if (resposta.ok) {
        setMensagemSistema(dados.mensagem || "Cadastro realizado com sucesso!");
        setTipoMensagem("sucesso");

        setNome("");
        setEmail("");
        setSenha("");

        setTimeout(() => {
          router.replace("/login");
        }, 1000);
      } else {
        setMensagemSistema(dados.erro || "Erro ao cadastrar.");
        setTipoMensagem("erro");
      }
    } catch (erro) {
      console.log(erro);
      setMensagemSistema(erro.message);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro</Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu e-mail"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity style={styles.botao} onPress={cadastrar}>
        <Text style={styles.textoBotao}>Cadastrar</Text>
      </TouchableOpacity>

      <Text
        style={[
          styles.mensagem,
          {
            color: tipoMensagem === "erro" ? "red" : "green",
          },
        ]}
      >
        {mensagemSistema}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#F5F5F5",
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },

  label: {
    fontWeight: "bold",
    marginBottom: 5,
  },

  input: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#CCC",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },

  botao: {
    backgroundColor: "#ff0000",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },

  textoBotao: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },

  mensagem: {
    textAlign: "center",
    marginTop: 20,
    fontWeight: "bold",
  },
});