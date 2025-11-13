import { requireNativeView } from "expo";
import * as React from "react";

import { FooViewProps } from "./Foo.types";

const NativeView: React.ComponentType<FooViewProps> = requireNativeView("Foo");

export default function FooView(props: FooViewProps) {
  return <NativeView {...props} />;
}
