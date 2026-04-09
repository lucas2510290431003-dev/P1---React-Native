import styles from "@/constants/styles";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function Tab() {
  return (
    <View style={styles.centralizado}>
      <Ionicons name="logo-windows" size={200} color="rgb(10, 10, 10)" />
      <Text style={{ fontSize: 30, fontWeight: 700 }}>Windows</Text>
    </View>
  );
}
