import React, { useEffect } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function Splash() {
  useEffect(() => {
const checkLogin = async () => {
  try {
    const token = await AsyncStorage.getItem("token");

    setTimeout(() => {
      if (token) {
        router.replace("/");                // Home
      } else {
        router.replace("/login");     // Login
      }
    }, 1200);
  } catch (error) {
    router.replace("/login");
  }
};


    checkLogin();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#111",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ActivityIndicator size="large" color="white" />
      <Text style={{ color: "white", marginTop: 15 }}>Loading...</Text>
    </View>
  );
}
