import { useAuth } from "@/context/auth-context";
import { View, Text, Pressable } from "react-native";

export default function DriverProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <View className="flex-1 justify-center items-center">
      <Text>{user?.email}</Text>
      <Text>{user?.role}</Text>

      <Pressable
        onPress={() => {
          logout();
        }}
        className="bg-red-400 p-2"
      >
        <Text className="text-white">Logout</Text>
      </Pressable>
    </View>
  );
}
