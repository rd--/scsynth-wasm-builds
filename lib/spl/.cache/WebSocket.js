/*  Requires: EventTarget Url  */

_declareType_6(
  "WebSocket",
  true,
  "WebSocket",
  ["@Object", "@EventTarget"],
  [],
  null,
);
_declareMethodList_3(["WebSocket"], "WebSocket", [[
  ["binaryType"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYmluYXJ5VHlwZTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.binaryType;
  }, ["self"]),
], [
  ["binaryType"],
  ["self", "value"],
  "eyA6c2VsZiA6dmFsdWUgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYuYmluYXJ5VHlwZSA9IF92YWx1ZTsKCQlyZXR1cm4gX3NlbGY7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _value) {
    /* Primitive */
    _self.binaryType = _value;
    return _self;
  }, ["self", "value"]),
], [
  ["bufferedAmount"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYnVmZmVyZWRBbW91bnQ7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.bufferedAmount;
  }, ["self"]),
], [
  ["close"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2xvc2UoKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.close();
  }, ["self"]),
], [
  ["close"],
  ["self", "code", "reason"],
  "eyA6c2VsZiA6Y29kZSA6cmVhc29uIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5jbG9zZShzbC50b0Zsb2F0KF9jb2RlKSwgX3JlYXNvbik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _code, _reason) {
    /* Primitive */
    return _self.close(sl.toFloat(_code), _reason);
  }, ["self", "code", "reason"]),
], [
  ["extensions"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZXh0ZW5zaW9uczsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.extensions;
  }, ["self"]),
], [
  ["onClose"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYub25jbG9zZSA9IF9hRnVuY3Rpb25fMTsKCQlyZXR1cm4gX3NlbGY7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    _self.onclose = _aFunction_1;
    return _self;
  }, ["self", "aFunction/1"]),
], [
  ["onMessage"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYub25tZXNzYWdlID0gX2FGdW5jdGlvbl8xOwoJCXJldHVybiBfc2VsZjsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    _self.onmessage = _aFunction_1;
    return _self;
  }, ["self", "aFunction/1"]),
], [
  ["onOpen"],
  ["self", "aFunction"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uIHwKCQlzZWxmLnVuY2hlY2tlZE9uT3BlbiB7IDpldmVudCB8CgkJCWFGdW5jdGlvbi5jdWxsKGV2ZW50KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction) {
    /* Statements */
    return _uncheckedOnOpen_2(
      _self,
      sl.annotateFunction(function (_event) {
        /* Statements */
        return _cull_2(_aFunction, _event);
      }, ["event"]),
    );
  }, ["self", "aFunction"]),
], [
  ["protocol"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucHJvdG9jb2w7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.protocol;
  }, ["self"]),
], [
  ["readyState"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmVhZHlTdGF0ZTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.readyState;
  }, ["self"]),
], [
  ["send"],
  ["self", "data"],
  "eyA6c2VsZiA6ZGF0YSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2VuZChfZGF0YSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _data) {
    /* Primitive */
    return _self.send(_data);
  }, ["self", "data"]),
], [
  ["uncheckedOnOpen"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYub25vcGVuID0gX2FGdW5jdGlvbl8xOwoJCXJldHVybiBfc2VsZjsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    _self.onopen = _aFunction_1;
    return _self;
  }, ["self", "aFunction/1"]),
], [
  ["url"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudXJsOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.url;
  }, ["self"]),
]]);
_declareMethodList_3(["String", "URL"], "WebSocket", [[
  ["WebSocket"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFdlYlNvY2tldChfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new WebSocket(_self);
  }, ["self"]),
], [
  ["WebSocket"],
  ["self", "protocols"],
  "eyA6c2VsZiA6cHJvdG9jb2xzIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBuZXcgV2ViU29ja2V0KF9zZWxmLCBfcHJvdG9jb2xzKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _protocols) {
    /* Primitive */
    return new WebSocket(_self, _protocols);
  }, ["self", "protocols"]),
]]);
