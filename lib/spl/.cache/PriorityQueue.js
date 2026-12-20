_declareType_6("PriorityQueue", true, "PriorityQueue", ["@Object"], [], null);
_declareMethodList_3(["PriorityQueue"], "PriorityQueue", [[
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplID0gMAoJfQ==",
  function (_self) {
    return _equalsSign_2(_size_1(_self), 0n);
  },
], [
  ["peek"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5wZWVrKCkgfHwgbnVsbDsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.peek() || null;
  },
], [
  ["peekPriority"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5wZWVrVmFsdWUoKSB8fCBudWxsOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.peekValue() || null;
  },
], [
  ["popInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5wb3AoKSB8fCBudWxsCgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.pop() || null;
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydzaXplJ10KCX0=",
  function (_self) {
    return ["size"];
  },
], [
  ["pushAllWithPriorityInPlace"],
  ["self", "associationsList"],
  "eyA6c2VsZiA6YXNzb2NpYXRpb25zTGlzdCB8CgkJYXNzb2NpYXRpb25zTGlzdC5kbyB7IDplYWNoIHwKCQkJc2VsZi5wdXNoV2l0aFByaW9yaXR5IShlYWNoLmtleSwgZWFjaC52YWx1ZSkKCQl9Cgl9",
  function (_self, _associationsList) {
    return _do_2(_associationsList, function (_each) {
      return _pushWithPriorityInPlace_3(_self, _key_1(_each), _value_1(_each));
    });
  },
], [
  ["pushWithPriorityInPlace"],
  ["self", "item", "priority"],
  "eyA6c2VsZiA6aXRlbSA6cHJpb3JpdHkgRmxvYXQgfAoJCXNlbGYudW5jaGVja2VkUHVzaFdpdGhQcmlvcml0eSEoaXRlbSwgcHJpb3JpdHkpCgl9",
  function (_self, _item, _priority) {
    _priority = _Float_1(_priority);
    return _uncheckedPushWithPriorityInPlace_3(_self, _item, _priority);
  },
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXAxLmNsZWFyKCk7CgkJPgoJCW5pbAoJfQ==",
  function (_self) {
    const p1 = _self;
    p1.clear();
    return null;
  },
], [
  ["removeAllAndShrinkInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZW1vdmVBbGwhOwoJCXNlbGYuc2hyaW5rIQoJfQ==",
  function (_self) {
    _removeAllInPlace_1(_self);
    return _shrinkInPlace_1(_self);
  },
], [
  ["shrinkInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXAxLnNocmluaygpOwoJCT4KCQluaWwKCX0=",
  function (_self) {
    const p1 = _self;
    p1.shrink();
    return null;
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFByaW9yaXR5UXVldWUpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBCaWdJbnQocDEubGVuZ3RoKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.length);
  },
], [
  ["uncheckedPushWithPriorityInPlace"],
  ["self", "item", "priority"],
  "eyA6c2VsZiA6aXRlbSA6cHJpb3JpdHkgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9pdGVtOwoJCWNvbnN0IHAzID0gX3ByaW9yaXR5OwoJCXAxLnB1c2gocDIsIHAzKTsKCQk+CgkJbmlsCgl9",
  function (_self, _item, _priority) {
    const p1 = _self;
    const p2 = _item;
    const p3 = _priority;
    p1.push(p2, p3);
    return null;
  },
]]);
_declareMethodList_3(["Void"], "PriorityQueue", [[
  ["PriorityQueue"],
  [],
  "ewoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIG5ldyBzbC5Qcmlvcml0eVF1ZXVlKCk7CgkJPgoJfQ==",
  function () {
    return new sl.PriorityQueue();
  },
]]);
