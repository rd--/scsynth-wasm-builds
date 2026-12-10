/*  Requires: Float  */

_declareType_6("ArrayBuffer", true, "ArrayBuffer", ["@Object"], [], null);
_declareMethodList_3(["ArrayBuffer"], "ArrayBuffer", [[
  ["ByteArray", "arrayBufferToByteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFVpbnQ4QXJyYXkoX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Uint8Array(_self);
  }, ["self"]),
], [
  ["Float32Array", "arrayBufferToFloat32Array"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IEZsb2F0MzJBcnJheShfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Float32Array(_self);
  }, ["self"]),
], [
  ["Float64Array", "arrayBufferToFloat64Array"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IEZsb2F0NjRBcnJheShfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Float64Array(_self);
  }, ["self"]),
], [
  ["byteSize"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wudG9JbnRlZ2VyKF9zZWxmLmJ5dGVMZW5ndGgpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.byteLength);
  }, ["self"]),
], [
  ["isDetached"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZGV0YWNoZWQ7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.detached;
  }, ["self"]),
], [
  ["isResizable"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmVzaXphYmxlOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.resizable;
  }, ["self"]),
], [
  ["maxByteSize"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wudG9JbnRlZ2VyKF9zZWxmLm1heEJ5dGVMZW5ndGgpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.maxByteLength);
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaG91bGROb3RJbXBsZW1lbnQoJ3NpemU6IHNlZSBieXRlU2l6ZScpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _shouldNotImplement_2(_self, "size: see byteSize");
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "ArrayBuffer", [[
  ["ArrayBuffer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IEFycmF5QnVmZmVyKHNsLnRvRmxvYXQoX3NlbGYpKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new ArrayBuffer(sl.toFloat(_self));
  }, ["self"]),
]]);
