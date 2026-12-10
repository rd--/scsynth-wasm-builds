/*  Requires: Object  */

_declareTrait_2("@BinaryLargeObject", "BinaryLargeObject");
_declareMethodList_3(["@BinaryLargeObject"], "BinaryLargeObject", [[
  ["arrayBuffer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYXJyYXlCdWZmZXIoKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.arrayBuffer();
  }, ["self"]),
], [
  ["isBinaryLargeObject"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplID0gMAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_size_1(_self), 0n);
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wudG9JbnRlZ2VyKF9zZWxmLnNpemUpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.size);
  }, ["self"]),
], [
  ["slice"],
  ["self", "start", "end", "contentType"],
  "eyA6c2VsZiA6c3RhcnQgOmVuZCA6Y29udGVudFR5cGUgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnNsaWNlKAoJCQlzbC50b0Zsb2F0KF9zdGFydCksCgkJCXNsLnRvRmxvYXQoX2VuZCksCgkJCV9jb250ZW50VHlwZQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _start, _end, _contentType) {
    /* Primitive */
    return _self.slice(
      sl.toFloat(_start),
      sl.toFloat(_end),
      _contentType,
    );
  }, ["self", "start", "end", "contentType"]),
], [
  ["text"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGV4dCgpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.text();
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
_declareMethodList_3(["@Object"], "BinaryLargeObject", [[
  ["isBinaryLargeObject"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
]]);
_declareType_6(
  "BinaryLargeObject",
  true,
  "BinaryLargeObject",
  ["@Object", "@Equal", "@BinaryLargeObject"],
  [],
  null,
);
_declareMethodList_3(["BinaryLargeObject"], "BinaryLargeObject", []);
_declareMethodList_3(["List"], "BinaryLargeObject", [[
  ["BinaryLargeObject"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IEJsb2IoX3NlbGYsIF9vcHRpb25zKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Primitive */
    return new Blob(_self, _options);
  }, ["self", "options"]),
]]);
_declareMethodList_3(["ByteArray", "Float64Array"], "BinaryLargeObject", [[
  ["BinaryLargeObject"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJQmluYXJ5TGFyZ2VPYmplY3QoW3NlbGZdLCBvcHRpb25zKQoJfQ==",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _BinaryLargeObject_2([_self], _options);
  }, ["self", "options"]),
], [
  ["BinaryLargeObject"],
  ["self"],
  "eyA6c2VsZiB8CgkJQmluYXJ5TGFyZ2VPYmplY3QoW3NlbGZdLCBSZWNvcmQoKSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _BinaryLargeObject_2([_self], _Record_0());
  }, ["self"]),
]]);
