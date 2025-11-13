import ExpoModulesCore

internal final class Bar: SharedObject {
    var baz: String

    init(_ baz: String) {
        self.baz = baz
    }
}