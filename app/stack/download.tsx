import Botao from "@/components/Botao";
import styles from "@/constants/styles";
import { Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { Text, View } from "react-native";

export default function Nova() {
  const router = useRouter();
  return (
    <View style={[styles.centralizado, { gap: 10 }]}>
      <Ionicons name="cloud-download" size={200} color="rgb(21, 6, 116)" />
      <Text style={{ fontSize: 20, fontWeight: 700 }}>
        O arquivo está pronto para download !
      </Text>
      <Text style={{ fontSize: 20, fontWeight: 700 }}>
        Baixe o seu jogo e divirta-se !
      </Text>
      <Botao
        onPress={() => {
          router.push("/");
        }}
      >
        <Link href="/" style={{ color: "#fff" }}>
          Fazer download do jogo e retornar à página inicial
        </Link>
      </Botao>
    </View>
  );
}
