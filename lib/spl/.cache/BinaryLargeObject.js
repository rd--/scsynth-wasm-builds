/*  Requires: List Object  */

_declareTrait_2("@BinaryLargeObject", "BinaryLargeObject");
_declareMethodList_3(["@BinaryLargeObject"], "BinaryLargeObject", [[
  ["arrayBuffer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEJpbmFyeUxhcmdlT2JqZWN0KSAtPiBQcm9taXNlPEFycmF5QnVmZmVyPiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLmFycmF5QnVmZmVyKCk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.arrayBuffer();
  },
], [
  ["isBinaryLargeObject"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplID0gMAoJfQ==",
  function (_self) {
    return _equalsSign_2(_size_1(_self), 0n);
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEJpbmFyeUxhcmdlT2JqZWN0KSAtPiBJbnRlZ2VyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gQmlnSW50KHAxLnNpemUpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.size);
  },
], [
  ["slice"],
  ["self", "start", "end", "contentType"],
  "eyA6c2VsZiA6c3RhcnQgSW50ZWdlciA6ZW5kIEludGVnZXIgOmNvbnRlbnRUeXBlIFN0cmluZyB8CgkJc2VsZi51bmNoZWNrZWRTbGljZShzdGFydCwgZW5kLCBjb250ZW50VHlwZSkKCX0=",
  function (_self, _start, _end, _contentType) {
    _start = _Integer_1(_start);
    _end = _Integer_1(_end);
    _contentType = _String_1(_contentType);
    return _uncheckedSlice_4(_self, _start, _end, _contentType);
  },
], [
  ["text"],
  ["self"],
  "eyA6c2VsZiB8CS8qIChCaW5hcnlMYXJnZU9iamVjdCkgLT4gUHJvbWlzZTxTdHJpbmc+ICovCgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS50ZXh0KCk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.text();
  },
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEJpbmFyeUxhcmdlT2JqZWN0KSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS50eXBlOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.type;
  },
], [
  ["uncheckedSlice"],
  ["self", "start", "end", "contentType"],
  "eyA6c2VsZiA6c3RhcnQgOmVuZCA6Y29udGVudFR5cGUgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9zdGFydDsKCQljb25zdCBwMyA9IF9lbmQ7CgkJY29uc3QgcDQgPSBfY29udGVudFR5cGU7CgkJcmV0dXJuIHAxLnNsaWNlKE51bWJlcihwMiksIE51bWJlcihwMyksIHA0KTsKCQk+Cgl9",
  function (_self, _start, _end, _contentType) {
    const p1 = _self;
    const p2 = _start;
    const p3 = _end;
    const p4 = _contentType;
    return p1.slice(Number(p2), Number(p3), p4);
  },
]]);
_declareMethodList_3(["@Object"], "BinaryLargeObject", [[
  ["isBinaryLargeObject"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  function (_unused) {
    return false;
  },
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
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wdGlvbnM7CgkJcmV0dXJuIG5ldyBCbG9iKHAxLCBwMik7CgkJPgoJfQ==",
  function (_self, _options) {
    const p1 = _self;
    const p2 = _options;
    return new Blob(p1, p2);
  },
]]);
