import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

export default function Index() {
  const router = useRouter();
  const isLogged = false;

  useEffect(() => {
    // Biroz kutib turib keyin ishlaydi (ba'zan navigatsiya tayyor bo'lmay qoladi)
    const timer = setTimeout(() => {
      if (!isLogged) {
        // DIQQAT: (auth) papka nomi URLda qatnashmaydi!
        // /login deb yozish kerak.
        router.replace("/login");
      } else {
        router.replace("/(tabs)");
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" />
    </View>
  );
}
