/*  Requires: Float  */

_declareType_6("ArrayBuffer", true, "ArrayBuffer", ["@Object"], [], null);
_declareMethodList_3(["ArrayBuffer"], "ArrayBuffer", [[
  ["ByteArray", "arrayBufferToByteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEFycmF5QnVmZmVyKSAtPiBCeXRlQXJyYXkgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBuZXcgVWludDhBcnJheShwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return new Uint8Array(p1);
  },
], [
  ["Float32Array", "arrayBufferToFloat32Array"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEFycmF5QnVmZmVyKSAtPiBGbG9hdDMyQXJyYXkgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBuZXcgRmxvYXQzMkFycmF5KHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return new Float32Array(p1);
  },
], [
  ["Float64Array", "arrayBufferToFloat64Array"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEFycmF5QnVmZmVyKSAtPiBGbG9hdDY0QXJyYXkgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBuZXcgRmxvYXQ2NEFycmF5KHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return new Float64Array(p1);
  },
], [
  ["byteSize"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEFycmF5QnVmZmVyKSAtPiBJbnRlZ2VyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gQmlnSW50KHAxLmJ5dGVMZW5ndGgpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.byteLength);
  },
], [
  ["isDetached"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEFycmF5QnVmZmVyKSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuZGV0YWNoZWQ7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.detached;
  },
], [
  ["isResizable"],
  ["self"],
  "eyA6c2VsZiB8CS8qIChBcnJheUJ1ZmZlcikgLT4gQm9vbGVhbiAqLwoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEucmVzaXphYmxlOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.resizable;
  },
], [
  ["maximumByteSize"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEFycmF5QnVmZmVyKSAtPiBJbnRlZ2VyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gQmlnSW50KHAxLm1heEJ5dGVMZW5ndGgpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.maxByteLength);
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaG91bGROb3RJbXBsZW1lbnQoJ3NpemU6IHNlZSBieXRlU2l6ZScpCgl9",
  function (_self) {
    return _shouldNotImplement_2(_self, "size: see byteSize");
  },
]]);
_declareMethodList_3(["Integer"], "ArrayBuffer", [[
  ["ArrayBuffer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIpIC0+IEFycmF5QnVmZmVyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gbmV3IEFycmF5QnVmZmVyKE51bWJlcihwMSkpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return new ArrayBuffer(Number(p1));
  },
]]);
