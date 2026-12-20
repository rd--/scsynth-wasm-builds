_declareType_6(
  "GeodeticCoordinates",
  false,
  "GeodeticCoordinates",
  ["@Object", "@Equal"],
  ["coordinates"],
  "List",
);
_declareMethodList_3(["GeodeticCoordinates"], "GeodeticCoordinates", [[
  ["elevation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1szXQoJfQ==",
  function (_self) {
    return _at_2(_coordinates_1(_self), 3n);
  },
], [
  ["h"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1szXQoJfQ==",
  function (_self) {
    return _at_2(_coordinates_1(_self), 3n);
  },
], [
  ["lambda"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1syXQoJfQ==",
  function (_self) {
    return _at_2(_coordinates_1(_self), 2n);
  },
], [
  ["latitude"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1sxXQoJfQ==",
  function (_self) {
    return _at_2(_coordinates_1(_self), 1n);
  },
], [
  ["longitude"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1syXQoJfQ==",
  function (_self) {
    return _at_2(_coordinates_1(_self), 2n);
  },
], [
  ["phi"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1sxXQoJfQ==",
  function (_self) {
    return _at_2(_coordinates_1(_self), 1n);
  },
]]);
_declareMethodList_3(["List"], "GeodeticCoordinates", [[
  ["GeodeticCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmNvcHk7CgkJKGMuc2l6ZSA9IDIpLmlmVHJ1ZSB7CgkJCWMuYWRkTGFzdCEoMCkKCQl9OwoJCXVuY2hlY2tlZEdlb2RldGljQ29vcmRpbmF0ZXMoYykKCX0=",
  function (_self) {
    let _c = _copy_1(_self);
    _ifTrue_2(_equalsSign_2(_size_1(_c), 2n), function () {
      return _addLastInPlace_2(_c, 0n);
    });
    return _uncheckedGeodeticCoordinates_1(_c);
  },
]]);
