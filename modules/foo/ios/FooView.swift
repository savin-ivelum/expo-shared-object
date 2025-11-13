import ExpoModulesCore

class FooView: ExpoView {
  let view = UIView()

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    clipsToBounds = true
    addSubview(view)
  }

  override func layoutSubviews() {
    view.frame = bounds
  }

  public func testBar(_ bar: Bar) {
    print("view: testBar")
  }

  public func testVal(_ val: String) {
    print("view: testVal")
  }
}
