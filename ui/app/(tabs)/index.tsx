import { useRouter } from "expo-router";
import { Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View>
      <Text>Home</Text>
    </View>
  );
}
