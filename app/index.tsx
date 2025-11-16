import { View, Text, Button, FlatList } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "@/component/ProductCard";

export default function Index() {
  const [products, setProducts] = useState([]);
  const [loading,setLoading]=useState(false)

  const logout = async () => {
    await AsyncStorage.removeItem("token");
    router.replace("/login");
  };

  const fetchProducts = async () => {
    try {
      setLoading(false)
      const response = await axios.get("https://fakestoreapi.com/products");
      setProducts(response.data);
      setLoading(true)
    } catch (error) {
      console.log("API Error:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <View style={{ flex: 1, paddingTop: 50 }}>
      <Text
        style={{
          fontSize: 22,
          textAlign: "center",
          marginBottom: 20,
          fontWeight: "bold",
        }}
      >
        Products
      </Text>

  {/* Product LIst  */}

{
loading ?
products.map((e:any)=>{return <ProductCard key={e.id} item={e} />})
: 
   <Text
        style={{
          fontSize: 22,
          textAlign: "center",
          marginBottom: 20,
          fontWeight: "bold",
        }}
      >
        Loading Proudcts
      </Text>
}
      {/* Logout Button */}
      <View style={{ margin: 20 }}>
        <Button title="Logout" onPress={logout} />
      </View>
    </View>
  );
}
