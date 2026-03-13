import { View, Text, FlatList, StyleSheet } from "react-native";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function ProductsScreen() {
  return (
    <View style={styles.container}>

      <Navbar />

      <Text style={styles.title}>Our Products</Text>

      <FlatList
        data={products}
        renderItem={({ item }) => <ProductCard product={item} />}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        contentContainerStyle={styles.products}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5"
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#4E342E",
    textAlign: "center",
    marginTop: 20
  },

  products: {
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 20
  }
});