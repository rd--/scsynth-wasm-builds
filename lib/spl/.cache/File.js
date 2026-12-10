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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubGFzdE1vZGlmaWVkOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.lastModified;
  }, ["self"]),
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubmFtZTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.name;
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "File", [[
  ["File"],
  ["fileBits", "fileName", "options"],
  "eyA6ZmlsZUJpdHMgOmZpbGVOYW1lIDpvcHRpb25zIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBuZXcgRmlsZShfZmlsZUJpdHMsIF9maWxlTmFtZSwgX29wdGlvbnMpOwoJCT4KCX0=",
  sl.annotateFunction(function (_fileBits, _fileName, _options) {
    /* Primitive */
    return new File(_fileBits, _fileName, _options);
  }, ["fileBits", "fileName", "options"]),
]]);
_declareMethodList_3(
  ["BinaryLargeObject", "ByteArray", "Float64Array"],
  "File",
  [[
    ["File"],
    ["self", "fileName", "options"],
    "eyA6c2VsZiA6ZmlsZU5hbWUgOm9wdGlvbnMgfAoJCUZpbGUoW3NlbGZdLCBmaWxlTmFtZSwgb3B0aW9ucykKCX0=",
    sl.annotateFunction(function (_self, _fileName, _options) {
      /* Statements */
      return _File_3([_self], _fileName, _options);
    }, ["self", "fileName", "options"]),
  ]],
);
_declareMethodList_3(
  ["List", "BinaryLargeObject", "ByteArray", "Float64Array"],
  "File",
  [[
    ["File"],
    ["fileBits", "fileName"],
    "eyA6ZmlsZUJpdHMgOmZpbGVOYW1lIHwKCQlGaWxlKGZpbGVCaXRzLCBmaWxlTmFtZSwgUmVjb3JkKCkpCgl9",
    sl.annotateFunction(function (_fileBits, _fileName) {
      /* Statements */
      return _File_3(_fileBits, _fileName, _Record_0());
    }, ["fileBits", "fileName"]),
  ]],
);
