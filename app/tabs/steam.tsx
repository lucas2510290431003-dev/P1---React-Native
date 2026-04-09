import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "@/constants/styles";

export default function Tab() {
  return (
    <View style={styles.centralizado}>
      <Ionicons name="logo-steam" size={200} color="rgb(4, 14, 95)"/>
      <Text style = {{fontSize: 30,fontWeight:700}}>Steam</Text>
    </View>
  );
}