/*  Requires: CartesianCoordinates  */

_declareType_6(
  "CylindricalCoordinates",
  false,
  "CylindricalCoordinates",
  ["@Object", "@Equal"],
  ["coordinates"],
  "List",
);
_declareMethodList_3(["CylindricalCoordinates"], "CylindricalCoordinates", [[
  ["CartesianCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2FydGVzaWFuQ29vcmRpbmF0ZXMoCgkJCXNlbGYuY29vcmRpbmF0ZXMuZnJvbUN5bGluZHJpY2FsQ29vcmRpbmF0ZXMKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _CartesianCoordinates_1(
      _fromCylindricalCoordinates_1(_coordinates_1(_self)),
    );
  }, ["self"]),
], [
  ["List", "cylindricalCoordinatesToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcy5jb3B5Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_coordinates_1(_self));
  }, ["self"]),
], [
  ["Record", "cylindricalCoordinatesToRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyaG8sIHBoaSwgel0gPSBzZWxmLmNvb3JkaW5hdGVzOwoJCShyaG86IHJobywgcGhpOiBwaGksIHo6IHopCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_coordinates_1(_self), 3n);
    let _rho = _at_2(__SplVar1, 1n);
    let _phi = _at_2(__SplVar1, 2n);
    let _z = _at_2(__SplVar1, 3n);
    return _Record_1([["rho", _rho], ["phi", _phi], ["z", _z]]);
  }, ["self"]),
], [
  ["phi"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1syXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 2n);
  }, ["self"]),
], [
  ["radius"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yaG8KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rho_1(_self);
  }, ["self"]),
], [
  ["rho"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1sxXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 1n);
  }, ["self"]),
], [
  ["theta"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5waGkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _phi_1(_self);
  }, ["self"]),
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yaG8gKiBzZWxmLnBoaS5jb3MKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_rho_1(_self), _cos_1(_phi_1(_self)));
  }, ["self"]),
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yaG8gKiBzZWxmLnBoaS5zaW4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_rho_1(_self), _sin_1(_phi_1(_self)));
  }, ["self"]),
], [
  ["z"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1szXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 3n);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "CylindricalCoordinates", [[
  ["CylindricalCoordinates", "listToCylindricalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCWxldCBbcmhvLCBwaGksIHpdID0gZWFjaDsKCQkJdW5jaGVja2VkQ3lsaW5kcmljYWxDb29yZGluYXRlcyhlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_each, 3n);
        let _rho = _at_2(__SplVar2, 1n);
        let _phi = _at_2(__SplVar2, 2n);
        let _z = _at_2(__SplVar2, 3n);
        return _uncheckedCylindricalCoordinates_1(_each);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["fromCylindricalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCWxldCBbcmhvLCBwaGksIHpdID0gc2VsZjsKCQkJbGV0IHggPSByaG8gKiBwaGkuY29zOwoJCQlsZXQgeSA9IHJobyAqIHBoaS5zaW47CgkJCVt4IHkgel0KCQl9IHsKCQkJc2VsZi5jb2xsZWN0KGZyb21DeWxpbmRyaWNhbENvb3JkaW5hdGVzLzEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar3 = _assertIsOfSize_2(_self, 3n);
        let _rho = _at_2(__SplVar3, 1n);
        let _phi = _at_2(__SplVar3, 2n);
        let _z = _at_2(__SplVar3, 3n);
        let _x = _asterisk_2(_rho, _cos_1(_phi));
        let _y = _asterisk_2(_rho, _sin_1(_phi));
        return [_x, _y, _z];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _fromCylindricalCoordinates_1);
      }, []),
    );
  }, ["self"]),
], [
  ["toCylindricalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCWxldCBbeCwgeSwgel0gPSBzZWxmOwoJCQlsZXQgcmhvID0gKHguc3F1YXJlICsgeS5zcXVhcmUpLnNxcnQ7CgkJCWxldCBwaGkgPSB5LmF0YW4yKHgpOwoJCQlbcmhvIHBoaSB6XQoJCX0gewoJCQlzZWxmLmNvbGxlY3QodG9DeWxpbmRyaWNhbENvb3JkaW5hdGVzLzEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar4 = _assertIsOfSize_2(_self, 3n);
        let _x = _at_2(__SplVar4, 1n);
        let _y = _at_2(__SplVar4, 2n);
        let _z = _at_2(__SplVar4, 3n);
        let _rho = _sqrt_1(_plusSign_2(_square_1(_x), _square_1(_y)));
        let _phi = _atan2_2(_y, _x);
        return [_rho, _phi, _z];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _toCylindricalCoordinates_1);
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Record"], "CylindricalCoordinates", [[
  ["CylindricalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ3lsaW5kcmljYWxDb29yZGluYXRlcygKCQkJWwoJCQkJc2VsZlsncmhvJ10sCgkJCQlzZWxmWydwaGknXSwKCQkJCXNlbGZbJ3onXQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _CylindricalCoordinates_1([
      _at_2(_self, "rho"),
      _at_2(_self, "phi"),
      _at_2(_self, "z"),
    ]);
  }, ["self"]),
]]);
_declareMethodList_3(["CartesianCoordinates"], "CylindricalCoordinates", [[
  ["CylindricalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ3lsaW5kcmljYWxDb29yZGluYXRlcygKCQkJc2VsZi5jb29yZGluYXRlcy50b0N5bGluZHJpY2FsQ29vcmRpbmF0ZXMKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _CylindricalCoordinates_1(
      _toCylindricalCoordinates_1(_coordinates_1(_self)),
    );
  }, ["self"]),
]]);
