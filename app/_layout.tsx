import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";

export default function Layout() {
  return (
    <Drawer>
      <Drawer.Screen
        name="index" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: "Home",
          title: "Bem-vindo à Plus Games !",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="game-controller" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="form" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: "Entrar",
          title: "Cadastre-se na nossa Loja !",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person-circle" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="tabs" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: "Plataformas",
          title: "Selecione sua plataforma favorita !",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="logo-microsoft" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="stack" // This is the name of the page and must match the url from root
        options={{
          drawerLabel: "Downloads",
          title: "Realize o download do seu jogo !",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="cloud-download" size={size} color={color} />
          ),
        }}
      />
    </Drawer>
  );
}
