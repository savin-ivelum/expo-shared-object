import ExpoModulesCore

public class FooModule: Module {
  public func definition() -> ModuleDefinition {
    Name("Foo")

    View(FooView.self) {
      Prop("bar") { (view: FooView, bar: Bar) in
        print("module bar")
        view.testBar(bar)
      }

      Prop("val") { (view: FooView, val: String) in
        print("module val")
        view.testVal(val)
      }
    }

    Class(Bar.self) {
        Constructor { (baz: String) -> Bar in
            return Bar(baz)
        }
    }
  }
}
