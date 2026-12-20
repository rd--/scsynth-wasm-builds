/*  Requires: BinaryLargeObject ByteArray Float64Array Sequence  */

_declareType_6(
  "File",
  true,
  "File",
  ["@Object", "@BinaryLargeObject"],
  [],
  null,
);
_declareMethodList_3(["File"], "File", [[
  ["lastModified"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZpbGUpIC0+IEZsb2F0ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEubGFzdE1vZGlmaWVkOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.lastModified;
  },
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZpbGUpIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLm5hbWU7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.name;
  },
]]);
_declareMethodList_3(["List"], "File", [[
  ["File"],
  ["fileBits", "fileName", "options"],
  "eyA6ZmlsZUJpdHMgOmZpbGVOYW1lIDpvcHRpb25zIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX2ZpbGVCaXRzOwoJCWNvbnN0IHAyID0gX2ZpbGVOYW1lOwoJCWNvbnN0IHAzID0gX29wdGlvbnM7CgkJcmV0dXJuIG5ldyBGaWxlKHAxLCBwMiwgcDMpOwoJCT4KCX0=",
  function (_fileBits, _fileName, _options) {
    const p1 = _fileBits;
    const p2 = _fileName;
    const p3 = _options;
    return new File(p1, p2, p3);
  },
]]);
_declareMethodList_3(
  ["BinaryLargeObject", "ByteArray", "Float64Array"],
  "File",
  [[
    ["File"],
    ["self", "fileName", "options"],
    "eyA6c2VsZiA6ZmlsZU5hbWUgOm9wdGlvbnMgfAoJCUZpbGUoW3NlbGZdLCBmaWxlTmFtZSwgb3B0aW9ucykKCX0=",
    function (_self, _fileName, _options) {
      return _File_3([_self], _fileName, _options);
    },
  ]],
);
_declareMethodList_3(
  ["List", "BinaryLargeObject", "ByteArray", "Float64Array"],
  "File",
  [[
    ["File"],
    ["fileBits", "fileName"],
    "eyA6ZmlsZUJpdHMgOmZpbGVOYW1lIHwKCQlGaWxlKGZpbGVCaXRzLCBmaWxlTmFtZSwgUmVjb3JkKCkpCgl9",
    function (_fileBits, _fileName) {
      return _File_3(_fileBits, _fileName, _Record_0());
    },
  ]],
);
