import { View, Text, Button, TextInput, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import { router } from "expo-router";
import axios from "axios";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

const handleLogin = async () => {
  try {
    const response = await axios.post("https://fakestoreapi.com/auth/login", {
      username: username,
      password: password,
    });

    const data = response.data;

    if (data?.token) {
      await AsyncStorage.setItem("token", data.token);
      router.replace("/"); // Navigate to Home
    } else {
      Alert.alert("Login Failed", "Invalid username or password");
    }
  } catch (error) {
    Alert.alert("Error", "Something went wrong");
  }
};

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Login</Text>

      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={{
          width: "100%",
          padding: 12,
          borderWidth: 1,
          borderRadius: 8,
          marginBottom: 10,
        }}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          width: "100%",
          padding: 12,
          borderWidth: 1,
          borderRadius: 8,
          marginBottom: 20,
        }}
      />

      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}
