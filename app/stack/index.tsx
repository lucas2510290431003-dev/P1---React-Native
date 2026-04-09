import Botao from "@/components/Botao";
import styles from "@/constants/styles";
import { Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { Text, View } from "react-native";

// função principal da tela
export default function Index() {
  const router = useRouter();
  return (
    // buscar o estilo centralizado do arquivo styles.ts
    <View style={[styles.centralizado, { gap: 10 }]}>
      <Ionicons name="cloud-download" size={200} color="rgb(21, 6, 116)" />
      <Text style={{ fontSize: 20, fontWeight: 700 }}>Download</Text>

      <Botao
        onPress={() => {
          router.push("/stack/download");
        }}
      >
        <Link href="/stack/download" style={{ color: "#fff" }}>
          Continuar para Downloads
        </Link>
      </Botao>
      <Botao
        onPress={() => {
          router.push("/");
        }}
      >
        <Link href="/" style={{ color: "#fff" }}>
          Voltar para Home
        </Link>
      </Botao>
    </View>
  );
}
