import { NativeModule, requireNativeModule } from "expo";

import { Bar } from "./Foo.types";

declare class FooModule extends NativeModule {
  bar: typeof Bar;
}

export default requireNativeModule<FooModule>("Foo");
