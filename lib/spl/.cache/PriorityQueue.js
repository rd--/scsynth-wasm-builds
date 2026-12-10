_declareType_6("PriorityQueue", true, "PriorityQueue", ["@Object"], [], null);
_declareMethodList_3(["PriorityQueue"], "PriorityQueue", [[
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplID0gMAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_size_1(_self), 0n);
  }, ["self"]),
], [
  ["peek"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucGVlaygpIHx8IG51bGw7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.peek() || null;
  }, ["self"]),
], [
  ["peekPriority"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucGVla1ZhbHVlKCkgfHwgbnVsbDsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.peekValue() || null;
  }, ["self"]),
], [
  ["popInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucG9wKCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.pop();
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydzaXplJ10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["size"];
  }, ["self"]),
], [
  ["pushAllWithPriorityInPlace"],
  ["self", "associationsList"],
  "eyA6c2VsZiA6YXNzb2NpYXRpb25zTGlzdCB8CgkJYXNzb2NpYXRpb25zTGlzdC5kbyB7IDplYWNoIHwKCQkJc2VsZi5wdXNoV2l0aFByaW9yaXR5IShlYWNoLmtleSwgZWFjaC52YWx1ZSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _associationsList) {
    /* Statements */
    return _do_2(
      _associationsList,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _pushWithPriorityInPlace_3(
          _self,
          _key_1(_each),
          _value_1(_each),
        );
      }, ["each"]),
    );
  }, ["self", "associationsList"]),
], [
  ["pushWithPriorityInPlace"],
  ["self", "item", "priority"],
  "eyA6c2VsZiA6aXRlbSA6cHJpb3JpdHkgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnB1c2goCgkJCV9pdGVtLAoJCQlzbC50b0Zsb2F0KF9wcmlvcml0eSkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _item, _priority) {
    /* Primitive */
    return _self.push(
      _item,
      sl.toFloat(_priority),
    );
  }, ["self", "item", "priority"]),
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlfc2VsZi5jbGVhcigpOwoJCT4KCQluaWwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    _self.clear();
    /* Statements */
    return null;
  }, ["self"]),
], [
  ["removeAllAndShrinkInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZW1vdmVBbGwhOwoJCXNlbGYuc2hyaW5rIQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _removeAllInPlace_1(_self);
    return _shrinkInPlace_1(_self);
  }, ["self"]),
], [
  ["shrinkInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2hyaW5rKCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.shrink();
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wudG9JbnRlZ2VyKF9zZWxmLmxlbmd0aCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.length);
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "PriorityQueue", [[
  ["PriorityQueue"],
  [],
  "ewoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIG5ldyBzbC5Qcmlvcml0eVF1ZXVlKCk7CgkJPgoJfQ==",
  sl.annotateFunction(function () {
    /* Primitive */
    return new sl.PriorityQueue();
  }, []),
]]);
