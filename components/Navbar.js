import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function Navbar() {
  return (
    <View style={styles.navbar}>
      
      <Text style={styles.logo}>Luxury Fashion</Text>

      <View style={styles.menu}>
        <TouchableOpacity>
          <Text style={styles.link}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.link}>Bags</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.link}>Jewelry</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.link}>Cart</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    width: "100%",
    height: 70,
    backgroundColor: "#4E342E", // brown
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 30
  },

  logo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#D4AF37" // gold
  },

  menu: {
    flexDirection: "row",
    gap: 25
  },

  link: {
    fontSize: 16,
    color: "#F5E6C8"
  }
});