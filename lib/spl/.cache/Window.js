_declareType_6("Window", true, "Window", ["@Object"], [], null);
_declareMethodList_3(["Window"], "Window", [[
  ["alert"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYWxlcnQoX2FTdHJpbmcpOwoJCT4KCX0=",
  function (_self, _aString) {
    return _self.alert(_aString);
  },
], [
  ["caches"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2FjaGVzOwoJCT4KCX0=",
  function (_self) {
    return _self.caches;
  },
], [
  ["confirm"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY29uZmlybShfYVN0cmluZyk7CgkJPgoJfQ==",
  function (_self, _aString) {
    return _self.confirm(_aString);
  },
], [
  ["document"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZG9jdW1lbnQ7CgkJPgoJfQ==",
  function (_self) {
    return _self.document;
  },
], [
  ["localStorage"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubG9jYWxTdG9yYWdlOwoJCT4KCX0=",
  function (_self) {
    return _self.localStorage;
  },
], [
  ["location"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubG9jYXRpb247CgkJPgoJfQ==",
  function (_self) {
    return _self.location;
  },
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubmFtZTsKCQk+Cgl9",
  function (_self) {
    return _self.name;
  },
], [
  ["navigator"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubmF2aWdhdG9yOwoJCT4KCX0=",
  function (_self) {
    return _self.navigator;
  },
], [
  ["prompt"],
  ["self", "message", "defaultValueString"],
  "eyA6c2VsZiA6bWVzc2FnZSA6ZGVmYXVsdFZhbHVlU3RyaW5nIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5wcm9tcHQoX21lc3NhZ2UsIF9kZWZhdWx0VmFsdWVTdHJpbmcpOwoJCT4KCX0=",
  function (_self, _message, _defaultValueString) {
    return _self.prompt(_message, _defaultValueString);
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydsb2NhbFN0b3JhZ2UnLCAnbG9jYXRpb24nLCAnbmFtZScsICduYXZpZ2F0b3InLCAnc2Vzc2lvblN0b3JhZ2UnXQoJfQ==",
  function (_self) {
    return ["localStorage", "location", "name", "navigator", "sessionStorage"];
  },
], [
  ["requestAnimationFrame"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnJlcXVlc3RBbmltYXRpb25GcmFtZShfYUZ1bmN0aW9uXzEpOwoJCT4KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    return _self.requestAnimationFrame(_aFunction_1);
  },
], [
  ["sessionStorage"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2Vzc2lvblN0b3JhZ2U7CgkJPgoJfQ==",
  function (_self) {
    return _self.sessionStorage;
  },
]]);
