_declareType_6("Writing", false, "Writing", ["@Object", "@Geometry"], [
  "string",
  "lowerLeft",
], "String");
_declareMethodList_3(["Writing"], "Writing", [[
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLmxvd2VyTGVmdCAtIFsxMCAxMF0sCgkJCXNlbGYubG93ZXJMZWZ0ICsgW3NlbGYuc3RyaW5nLnNpemUgKiAxMCwgMjBdCgkJXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [
      _hyphenMinus_2(_lowerLeft_1(_self), [10n, 10n]),
      _plusSign_2(_lowerLeft_1(_self), [
        _asterisk_2(_size_1(_string_1(_self)), 10n),
        20n,
      ]),
    ];
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb3dlckxlZnQuc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_lowerLeft_1(_self));
  }, ["self"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHByZWNpc2lvbiA9IG9wdGlvbnNbJ3ByZWNpc2lvbiddOwoJCWxldCBbeCwgeV0gPSBzZWxmLmxvd2VyTGVmdDsKCQlbCgkJCSc8ZyB4PSIlIiB5PSIlIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSglLCAlKSBzY2FsZSgxLCAtMSkiPicuZm9ybWF0KFsKCQkJCXguZGVjaW1hbFN0cmluZ1RvU2NhbGUocHJlY2lzaW9uKSwKCQkJCXkuZGVjaW1hbFN0cmluZ1RvU2NhbGUocHJlY2lzaW9uKSwKCQkJCXguZGVjaW1hbFN0cmluZ1RvU2NhbGUocHJlY2lzaW9uKSwKCQkJCXkuZGVjaW1hbFN0cmluZ1RvU2NhbGUocHJlY2lzaW9uKQoJCQldKSwKCQkJJzx0ZXh0IGZpbGw9ImJsYWNrIiBzdHJva2U9Im5vbmUiPiU8L3RleHQ+Jy5mb3JtYXQoWwoJCQkJc2VsZi5zdHJpbmcKCQkJXSksCgkJCSc8L2c+JwoJCV0KCX0=",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _precision = _at_2(_options, "precision");
    let __SplVar1 = _assertIsOfSize_2(_lowerLeft_1(_self), 2n);
    let _x = _at_2(__SplVar1, 1n);
    let _y = _at_2(__SplVar1, 2n);
    return [
      _format_2('<g x="%" y="%" transform="translate(%, %) scale(1, -1)">', [
        _decimalStringToScale_2(_x, _precision),
        _decimalStringToScale_2(_y, _precision),
        _decimalStringToScale_2(_x, _precision),
        _decimalStringToScale_2(_y, _precision),
      ]),
      _format_2('<text fill="black" stroke="none">%</text>', [
        _string_1(_self),
      ]),
      "</g>",
    ];
  }, ["self", "options"]),
]]);
_declareMethodList_3(["String"], "Writing", [[
  ["Writing"],
  ["self", "lowerLeft"],
  "eyA6c2VsZiA6bG93ZXJMZWZ0IHwKCQl1bmNoZWNrZWRXcml0aW5nKHNlbGYsIGxvd2VyTGVmdCkKCX0=",
  sl.annotateFunction(function (_self, _lowerLeft) {
    /* Statements */
    return _uncheckedWriting_2(_self, _lowerLeft);
  }, ["self", "lowerLeft"]),
]]);
