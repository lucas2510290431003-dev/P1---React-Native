import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "@/constants/styles";

export default function Index() {
  return (
    <View style={styles.centralizado}>
      <Ionicons name="logo-playstation" size={200} color="rgb(7, 33, 225)"/>
      <Text style = {{fontSize: 30,fontWeight:700}}>PlayStation</Text>
    </View>
  );
}
