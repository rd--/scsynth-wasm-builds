_declareType_6(
  "WeakMap",
  true,
  "WeakMap",
  ["@Object", "@At", "@Put"],
  [],
  null,
);
_declareMethodList_3(["WeakMap"], "WeakMap", [[
  ["includesIndex"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5oYXMoX2tleSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.has(_key);
  }, ["self", "key"]),
], [
  ["putInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJPHByaW1pdGl2ZToKCQlfc2VsZi5zZXQoX2tleSwgX3ZhbHVlKTsKCQk+CgkJdmFsdWUKCX0=",
  sl.annotateFunction(function (_self, _key, _value) {
    /* Primitive */
    _self.set(_key, _value);
    /* Statements */
    return _value;
  }, ["self", "key", "value"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lcnJvcignV2Vha01hcD4+c2l6ZTogY2Fubm90IGJlIG9ic2VydmVkJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(_self, "WeakMap>>size: cannot be observed");
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "WeakMap", [[
  ["WeakMap"],
  [],
  "ewoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIG5ldyBXZWFrTWFwKCk7CgkJPgoJfQ==",
  sl.annotateFunction(function () {
    /* Primitive */
    return new WeakMap();
  }, []),
]]);
