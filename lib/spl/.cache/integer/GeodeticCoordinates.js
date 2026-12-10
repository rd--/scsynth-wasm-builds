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
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 3n);
  }, ["self"]),
], [
  ["h"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1szXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 3n);
  }, ["self"]),
], [
  ["lambda"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1syXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 2n);
  }, ["self"]),
], [
  ["latitude"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1sxXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 1n);
  }, ["self"]),
], [
  ["longitude"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1syXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 2n);
  }, ["self"]),
], [
  ["phi"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1sxXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 1n);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "GeodeticCoordinates", [[
  ["GeodeticCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmNvcHk7CgkJKGMuc2l6ZSA9IDIpLmlmVHJ1ZSB7CgkJCWMuYWRkTGFzdCEoMCkKCQl9OwoJCXVuY2hlY2tlZEdlb2RldGljQ29vcmRpbmF0ZXMoYykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _copy_1(_self);
    _ifTrue_2(
      _equalsSign_2(_size_1(_c), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addLastInPlace_2(_c, 0n);
      }, []),
    );
    return _uncheckedGeodeticCoordinates_1(_c);
  }, ["self"]),
]]);
