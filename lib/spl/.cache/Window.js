_declareType_6("Window", true, "Window", ["@Object"], [], null);
_declareMethodList_3(["Window"], "Window", [[
  ["alert"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYWxlcnQoX2FTdHJpbmcpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.alert(_aString);
  }, ["self", "aString"]),
], [
  ["caches"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2FjaGVzOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.caches;
  }, ["self"]),
], [
  ["confirm"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY29uZmlybShfYVN0cmluZyk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.confirm(_aString);
  }, ["self", "aString"]),
], [
  ["document"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZG9jdW1lbnQ7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.document;
  }, ["self"]),
], [
  ["localStorage"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubG9jYWxTdG9yYWdlOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.localStorage;
  }, ["self"]),
], [
  ["location"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubG9jYXRpb247CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.location;
  }, ["self"]),
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubmFtZTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.name;
  }, ["self"]),
], [
  ["navigator"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubmF2aWdhdG9yOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.navigator;
  }, ["self"]),
], [
  ["prompt"],
  ["self", "message", "defaultValueString"],
  "eyA6c2VsZiA6bWVzc2FnZSA6ZGVmYXVsdFZhbHVlU3RyaW5nIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5wcm9tcHQoX21lc3NhZ2UsIF9kZWZhdWx0VmFsdWVTdHJpbmcpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _message, _defaultValueString) {
    /* Primitive */
    return _self.prompt(_message, _defaultValueString);
  }, ["self", "message", "defaultValueString"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydsb2NhbFN0b3JhZ2UnLCAnbG9jYXRpb24nLCAnbmFtZScsICduYXZpZ2F0b3InLCAnc2Vzc2lvblN0b3JhZ2UnXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["localStorage", "location", "name", "navigator", "sessionStorage"];
  }, ["self"]),
], [
  ["requestAnimationFrame"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnJlcXVlc3RBbmltYXRpb25GcmFtZShfYUZ1bmN0aW9uXzEpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    return _self.requestAnimationFrame(_aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["sessionStorage"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2Vzc2lvblN0b3JhZ2U7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.sessionStorage;
  }, ["self"]),
]]);
