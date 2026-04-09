import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "PlayStation",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="apple" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="xbox"
        options={{
          title: "Xbox",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="android" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="steam"
        options={{
          title: "Steam",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="steam" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="windows"
        options={{
          title: "Windows",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="windows" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
