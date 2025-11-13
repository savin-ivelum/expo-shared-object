import { SharedObject } from "expo";
import type { StyleProp, ViewStyle } from "react-native";

export type FooViewProps = {
  style?: StyleProp<ViewStyle>;
  bar: Bar;
  val: string;
};

export declare class Bar extends SharedObject {
  constructor(baz: string);

  readonly baz: string;
}
