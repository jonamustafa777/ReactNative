import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function ProductCard({ product }) {
  return (
    <View style={styles.card}>

      <Image source={{ uri: product.image }} style={styles.image} />

      <Text style={styles.name}>{product.name}</Text>

      <Text style={styles.price}>${product.price}</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Add to Cart</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 220,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 15,
    margin: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4
  },

  image: {
    width: 180,
    height: 180,
    borderRadius: 10,
    marginBottom: 10
  },

  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#4E342E",
    marginBottom: 5,
    textAlign: "center"
  },

  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#D4AF37",
    marginBottom: 10
  },

  button: {
    backgroundColor: "#4E342E",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8
  },

  buttonText: {
    color: "#D4AF37",
    fontWeight: "bold"
  }
});