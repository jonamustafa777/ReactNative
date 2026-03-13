import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function CartScreen() {
  return (
    <View style={styles.container}>
      
      <Text style={styles.title}>Your Cart</Text>

      <Text style={styles.emptyText}>
        Your cart is empty
      </Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Continue Shopping</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F5F5F5"
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#4E342E",
    marginBottom: 20
  },

  emptyText: {
    fontSize: 18,
    color: "#777",
    marginBottom: 30
  },

  button: {
    backgroundColor: "#4E342E",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8
  },

  buttonText: {
    color: "#D4AF37",
    fontWeight: "bold",
    fontSize: 16
  }
});