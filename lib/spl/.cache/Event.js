_declareTrait_2("@Event", "Event");
_declareMethodList_3(["@Event"], "Event", [[
  ["cancelable"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2FuY2VsYWJsZTsKCQk+Cgl9",
  function (_self) {
    return _self.cancelable;
  },
], [
  ["preventDefault"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucHJldmVudERlZmF1bHQoKTsKCQk+Cgl9",
  function (_self) {
    return _self.preventDefault();
  },
], [
  ["stopImmediatePropagation"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc3RvcEltbWVkaWF0ZVByb3BhZ2F0aW9uKCk7CgkJPgoJfQ==",
  function (_self) {
    return _self.stopImmediatePropagation();
  },
], [
  ["stopPropagation"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc3RvcFByb3BhZ2F0aW9uKCk7CgkJPgoJfQ==",
  function (_self) {
    return _self.stopPropagation();
  },
], [
  ["stopPropagationAndPreventDefault"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9wUHJvcGFnYXRpb247CgkJc2VsZi5jYW5jZWxhYmxlLmlmVHJ1ZSB7CgkJCXNlbGYucHJldmVudERlZmF1bHQKCQl9Cgl9",
  function (_self) {
    _stopPropagation_1(_self);
    return _ifTrue_2(_cancelable_1(_self), function () {
      return _preventDefault_1(_self);
    });
  },
], [
  ["target"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGFyZ2V0OwoJCT4KCX0=",
  function (_self) {
    return _self.target;
  },
], [
  ["timeStamp"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGltZVN0YW1wOwoJCT4KCX0=",
  function (_self) {
    return _self.timeStamp;
  },
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudHlwZTsKCQk+Cgl9",
  function (_self) {
    return _self.type;
  },
]]);
_declareType_6("Event", true, "Event", ["@Object", "@Event"], [], null);
_declareMethodList_3(["Event"], "Event", []);
_declareMethodList_3(["String"], "Event", [[
  ["Event"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IEV2ZW50KF9zZWxmKTsKCQk+Cgl9",
  function (_self) {
    return new Event(_self);
  },
]]);
