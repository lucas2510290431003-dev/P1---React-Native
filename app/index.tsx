import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Ionicons name="game-controller" color="#c90707" size={250} />
      <Text style={{ fontSize: 20, fontWeight: 700 }}>Plus Games</Text>
      <Text style={{ fontSize: 20, fontWeight: 700 }}>
        A loja do Gamer Brasileiro
      </Text>
    </View>
  );
}
