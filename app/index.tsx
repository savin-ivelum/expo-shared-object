import { FooView } from "@/modules/foo";
import FooModule from "@/modules/foo/src/FooModule";
import { View } from "react-native";

export default function Index() {
  const bar = new FooModule.Bar("555");

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <FooView bar={bar} val="123" />
    </View>
  );
}
