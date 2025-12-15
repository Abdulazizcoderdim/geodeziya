import { useSession } from "@/provider/ctx";
import {
  Badge,
  Icon,
  Label,
  NativeTabs,
} from "expo-router/unstable-native-tabs";
import { Text, useColorScheme } from "react-native";

export default function TabLayout() {
  const colorSchema = useColorScheme();
  const { session, isLoading } = useSession();

  // Agar loading bo'lsa yoki session yo'q bo'lsa (xavfsizlik uchun qo'shimcha tekshiruv)
  if (isLoading) {
    return <Text>Yuklanmoqda...</Text>;
  }

  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <Label>Home</Label>
        <Icon sf={"house.fill"} drawable="ic_menu_home" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <Label>Explore</Label>
        <Icon
          sf={"gearshape.arrow.trianglehead.2.clockwise.rotate.90"}
          drawable="ic_menu_manage"
        />
        <Badge>9+</Badge>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
