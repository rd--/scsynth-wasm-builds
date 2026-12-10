_declareTrait_2("@Event", "Event");
_declareMethodList_3(["@Event"], "Event", [[
  ["cancelable"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2FuY2VsYWJsZTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.cancelable;
  }, ["self"]),
], [
  ["preventDefault"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucHJldmVudERlZmF1bHQoKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.preventDefault();
  }, ["self"]),
], [
  ["stopImmediatePropagation"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc3RvcEltbWVkaWF0ZVByb3BhZ2F0aW9uKCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.stopImmediatePropagation();
  }, ["self"]),
], [
  ["stopPropagation"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc3RvcFByb3BhZ2F0aW9uKCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.stopPropagation();
  }, ["self"]),
], [
  ["stopPropagationAndPreventDefault"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9wUHJvcGFnYXRpb247CgkJc2VsZi5jYW5jZWxhYmxlLmlmVHJ1ZSB7CgkJCXNlbGYucHJldmVudERlZmF1bHQKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _stopPropagation_1(_self);
    return _ifTrue_2(
      _cancelable_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _preventDefault_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["target"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGFyZ2V0OwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.target;
  }, ["self"]),
], [
  ["timeStamp"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGltZVN0YW1wOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.timeStamp;
  }, ["self"]),
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudHlwZTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.type;
  }, ["self"]),
]]);
_declareType_6("Event", true, "Event", ["@Object", "@Event"], [], null);
_declareMethodList_3(["Event"], "Event", []);
_declareMethodList_3(["String"], "Event", [[
  ["Event"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IEV2ZW50KF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Event(_self);
  }, ["self"]),
]]);
