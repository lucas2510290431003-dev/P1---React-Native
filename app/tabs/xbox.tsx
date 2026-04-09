import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "@/constants/styles";

export default function Tab() {
  return (
    <View style={styles.centralizado}>
      <Ionicons name="logo-xbox" size={200} color="rgb(6, 126, 12)"/>
      <Text style = {{fontSize: 30,fontWeight:700}}>Xbox</Text>
    </View>
  );
}
