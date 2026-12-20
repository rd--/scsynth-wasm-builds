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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFdlYlNvY2tldCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuYmluYXJ5VHlwZTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.binaryType;
  },
], [
  ["binaryType"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CS8qIChXZWJTb2NrZXQsIFN0cmluZykgLT4gTmlsICovCgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FTdHJpbmc7CgkJcDEuYmluYXJ5VHlwZSA9IHAyOwoJCT4KCQluaWwKCX0=",
  function (_self, _aString) {
    const p1 = _self;
    const p2 = _aString;
    p1.binaryType = p2;
    return null;
  },
], [
  ["bufferedAmount"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFdlYlNvY2tldCkgLT4gSW50ZWdlciAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIEJpZ0ludChwMS5idWZmZXJlZEFtb3VudCk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.bufferedAmount);
  },
], [
  ["close"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFdlYlNvY2tldCkgLT4gTmlsICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlwMS5jbG9zZSgpOwoJCT4KCQluaWwKCX0=",
  function (_self) {
    const p1 = _self;
    p1.close();
    return null;
  },
], [
  ["close"],
  ["self", "code", "reason"],
  "eyA6c2VsZiA6Y29kZSA6cmVhc29uIHwKCQk8cHJpbWl0aXZlOgkvKiAoV2ViU29ja2V0LCBJbnRlZ2VyLCBTdHJpbmcpIC0+IE5pbCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfY29kZTsKCQljb25zdCBwMyA9IF9yZWFzb247CgkJcDEuY2xvc2UoTnVtYmVyKHAyKSwgcDMpOwoJCT4KCQluaWwKCX0=",
  function (_self, _code, _reason) {
    const p1 = _self;
    const p2 = _code;
    const p3 = _reason;
    p1.close(Number(p2), p3);
    return null;
  },
], [
  ["extensions"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFdlYlNvY2tldCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuZXh0ZW5zaW9uczsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.extensions;
  },
], [
  ["onClose"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CS8qIChXZWJTb2NrZXQsIEZ1bmN0aW9uKSAtPiBOaWwgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FGdW5jdGlvbl8xOwoJCXAxLm9uY2xvc2UgPSBwMjsKCQk+CgkJbmlsCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    p1.onclose = p2;
    return null;
  },
], [
  ["onMessage"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CS8qIChXZWJTb2NrZXQsIEZ1bmN0aW9uKSAtPiBOaWwgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FGdW5jdGlvbl8xOwoJCXAxLm9ubWVzc2FnZSA9IHAyOwoJCT4KCQluaWwKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    p1.onmessage = p2;
    return null;
  },
], [
  ["onOpen"],
  ["self", "aFunction"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uIHwKCQlzZWxmLnVuY2hlY2tlZE9uT3BlbiB7IDpldmVudCB8CgkJCWFGdW5jdGlvbi5jdWxsKGV2ZW50KQoJCX0KCX0=",
  function (_self, _aFunction) {
    return _uncheckedOnOpen_2(_self, function (_event) {
      return _cull_2(_aFunction, _event);
    });
  },
], [
  ["protocol"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFdlYlNvY2tldCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEucHJvdG9jb2w7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.protocol;
  },
], [
  ["readyState"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFdlYlNvY2tldCkgLT4gSW50ZWdlciAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIEJpZ0ludChwMS5yZWFkeVN0YXRlKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.readyState);
  },
], [
  ["send"],
  ["self", "data"],
  "eyA6c2VsZiA6ZGF0YSB8CgkJPHByaW1pdGl2ZToJLyogKFdlYlNvY2tldCwgQnl0ZUFycmF5KSAtPiBOaWwgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2RhdGE7CgkJcDEuc2VuZChwMik7CgkJPgoJCW5pbAoJfQ==",
  function (_self, _data) {
    const p1 = _self;
    const p2 = _data;
    p1.send(p2);
    return null;
  },
], [
  ["uncheckedOnOpen"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CS8qIChXZWJTb2NrZXQsIEZ1bmN0aW9uKSAtPiBOaWwgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FGdW5jdGlvbl8xOwoJCXAxLm9ub3BlbiA9IHAyOwoJCT4KCQluaWwKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    p1.onopen = p2;
    return null;
  },
], [
  ["url"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFdlYlNvY2tldCkgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEudXJsOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.url;
  },
]]);
_declareMethodList_3(["String", "URL"], "WebSocket", [[
  ["WebSocket"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogCS8qIChVcmwpIC0+IFdlYlNvY2tldCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIG5ldyBXZWJTb2NrZXQocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return new WebSocket(p1);
  },
], [
  ["WebSocket"],
  ["self", "protocols"],
  "eyA6c2VsZiA6cHJvdG9jb2xzIHwKCQk8cHJpbWl0aXZlOiAvKiBfICovIAkvKiAoVXJsLCBTdHJpbmdbXSkgLT4gV2ViU29ja2V0ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9wcm90b2NvbHM7CgkJcmV0dXJuIG5ldyBXZWJTb2NrZXQocDEsIHAyKTsKCQk+Cgl9",
  function (_self, _protocols) {
    const p1 = _self;
    const p2 = _protocols;
    return new WebSocket(p1, p2);
  },
]]);
