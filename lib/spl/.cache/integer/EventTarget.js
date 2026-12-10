_declareTrait_2("@EventTarget", "EventTarget");
_declareMethodList_3(["@EventTarget"], "EventTarget", [[
  ["addEventListener"],
  ["self", "aString", "aFunction/1"],
  "eyA6c2VsZiA6YVN0cmluZyA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLmFkZEV2ZW50TGlzdGVuZXIoX2FTdHJpbmcsIF9hRnVuY3Rpb25fMSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _aString, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aString, _aFunction_1",
    ); /* Primitive */
    return _self.addEventListener(_aString, _aFunction_1);
  }, ["self", "aString", "aFunction/1"]),
], [
  ["addEventListener"],
  ["self", "aString", "aFunction/1", "options"],
  "eyA6c2VsZiA6YVN0cmluZyA6YUZ1bmN0aW9uLzEgOm9wdGlvbnMgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLmFkZEV2ZW50TGlzdGVuZXIoX2FTdHJpbmcsIF9hRnVuY3Rpb25fMSwgX29wdGlvbnMpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _aString, _aFunction_1, _options) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aString, _aFunction_1, _options",
    ); /* Primitive */
    return _self.addEventListener(_aString, _aFunction_1, _options);
  }, ["self", "aString", "aFunction/1", "options"]),
], [
  ["dispatchEvent"],
  ["self", "event"],
  "eyA6c2VsZiA6ZXZlbnQgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLmRpc3BhdGNoRXZlbnQoX2V2ZW50KTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _event) {
    /* Primitive */
    return _self.dispatchEvent(_event);
  }, ["self", "event"]),
], [
  ["removeEventListener"],
  ["self", "aString", "aFunction/1"],
  "eyA6c2VsZiA6YVN0cmluZyA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnJlbW92ZUV2ZW50TGlzdGVuZXIoX2FTdHJpbmcsIF9hRnVuY3Rpb25fMSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _aString, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aString, _aFunction_1",
    ); /* Primitive */
    return _self.removeEventListener(_aString, _aFunction_1);
  }, ["self", "aString", "aFunction/1"]),
]]);
