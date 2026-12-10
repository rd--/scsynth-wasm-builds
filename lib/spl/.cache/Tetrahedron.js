_declareType_6(
  "Tetrahedron",
  false,
  "Tetrahedron",
  ["@Object", "@Store", "@Equal", "@Geometry", "@PolygonMesh"],
  ["vertexCoordinates"],
  "List",
);
_declareMethodList_3(["Tetrahedron"], "Tetrahedron", [[
  ["PerspectiveDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5Qb2x5aGVkcm9uLlBlcnNwZWN0aXZlRHJhd2luZwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _PerspectiveDrawing_1(_Polyhedron_1(_self));
  }, ["self"]),
], [
  ["Polyhedron"],
  ["self"],
  "eyA6c2VsZiB8CgkJUG9seWhlZHJvbigKCQkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcywKCQkJc2VsZi5mYWNlSW5kaWNlcwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Polyhedron_2(_vertexCoordinates_1(_self), _faceIndices_1(_self));
  }, ["self"]),
], [
  ["circumcenter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaXJjdW1zcGhlcmUuY2VudGVyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _center_1(_circumsphere_1(_self));
  }, ["self"]),
], [
  ["circumradius"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaXJjdW1zcGhlcmUucmFkaXVzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _radius_1(_circumsphere_1(_self));
  }, ["self"]),
], [
  ["circumsphere"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleENvb3JkaW5hdGVzOwoJCWxldCBhID0gdi5hcnJheVBhZChbMEwgMEw7IDBMIDFMXSwgMS4wKS5kZXRlcm1pbmFudDsKCQlsZXQgdlNxdWFyZVN1bSA9IHYuc3F1YXJlLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWVhY2guc3VtLmVuY2xvc2UKCQl9OwoJCWxldCBjID0gW3ZTcXVhcmVTdW0sIHZdLmpvaW4oMi4wKTsKCQlsZXQgZCA9IGMuYXJyYXlQYWQoWzBMIDBMOyAwTCAxTF0sIDEuMCk7CgkJbGV0IGYgPSB7IDptIDppIHwKCQkJZC5zdWJtYXRyaXgoCgkJCQk0TC5pb3RhLAoJCQkJNUwuaW90YS53aXRob3V0IShpICsgMUwpCgkJCSkuZGV0ZXJtaW5hbnQgKiBtCgkJfTsKCQlsZXQgZHggPSBmKDEuMCwgMUwpOwoJCWxldCBkeSA9IGYoLTEuMCwgMkwpOwoJCWxldCBkeiA9IGYoMS4wLCAzTCk7CgkJbGV0IHIgPSAoZHguc3F1YXJlICsgZHkuc3F1YXJlICsgZHouc3F1YXJlIC0gKDQgKiBhICogYy5kZXRlcm1pbmFudCkpLnNxcnQgLyAoMi4wICogYS5hYnMpOwoJCVNwaGVyZSgKCQkJW2R4IGR5IGR6XSAvIChhICogMi4wKSwKCQkJcgoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _vertexCoordinates_1(_self);
    let _a = _determinant_1(_arrayPad_3(_v, [[0n, 0n], [0n, 1n]], 1.0));
    let _vSquareSum = _collect_2(
      _square_1(_v),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _enclose_1(_sum_1(_each));
      }, ["each"]),
    );
    let _c = _join_2([_vSquareSum, _v], 2.0);
    let _d = _arrayPad_3(_c, [[0n, 0n], [0n, 1n]], 1.0);
    let _f_2 = sl.annotateFunction(function (_m, _i) {
      /* Statements */
      return _asterisk_2(
        _determinant_1(
          _submatrix_3(
            _d,
            _iota_1(4n),
            _withoutInPlace_2(_iota_1(5n), _plusSign_2(_i, 1n)),
          ),
        ),
        _m,
      );
    }, ["m", "i"]);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    let _dx = _f_2(1.0, 1n);
    let _dy = _f_2(-1.0, 2n);
    let _dz = _f_2(1.0, 3n);
    let _r = _solidus_2(
      _sqrt_1(
        _hyphenMinus_2(
          _plusSign_2(
            _plusSign_2(_square_1(_dx), _square_1(_dy)),
            _square_1(_dz),
          ),
          _asterisk_2(_asterisk_2(4n, _a), _determinant_1(_c)),
        ),
      ),
      _asterisk_2(2.0, _abs_1(_a)),
    );
    return _Sphere_2(_solidus_2([_dx, _dy, _dz], _asterisk_2(_a, 2.0)), _r);
  }, ["self"]),
], [
  ["faceIndices"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlbCgkJCTJMIDNMIDRMOwoJCQkzTCAyTCAxTDsKCQkJNEwgMUwgMkw7CgkJCTFMIDRMIDNMCgkJXQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return [[2n, 3n, 4n], [3n, 2n, 1n], [4n, 1n, 2n], [1n, 4n, 3n]];
  }, ["unused"]),
], [
  ["fromBarycentricCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleENvb3JkaW5hdGVzOwoJCXsgOmxhbWJkYSB8CgkJCSh2ICogbGFtYmRhKS5zdW0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _vertexCoordinates_1(_self);
    return sl.annotateFunction(function (_lambda) {
      /* Statements */
      return _sum_1(_asterisk_2(_v, _lambda));
    }, ["lambda"]);
  }, ["self"]),
], [
  ["project"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJUG9seWhlZHJvbihzZWxmKS5wcm9qZWN0KHByb2plY3Rpb24pCgl9",
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    return _project_2(_Polyhedron_1(_self), _projection);
  }, ["self", "projection"]),
], [
  ["toBarycentricCoordinates"],
  ["self", "c"],
  "eyA6c2VsZiA6YyB8CgkJbGV0IGYvMSA9IHNlbGYudG9CYXJ5Y2VudHJpY0Nvb3JkaW5hdGVzOwoJCWYoYykKCX0=",
  sl.annotateFunction(function (_self, _c) {
    /* Statements */
    let _f_1 = _toBarycentricCoordinates_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_c);
  }, ["self", "c"]),
], [
  ["toBarycentricCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjLCBkXSA9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJdG9CYXJ5Y2VudHJpY0Nvb3JkaW5hdGVzKGEsIGIsIGMsIGQpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 4n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _c = _at_2(__SplVar1, 3n);
    let _d = _at_2(__SplVar1, 4n);
    return _toBarycentricCoordinates_4(_a, _b, _c, _d);
  }, ["self"]),
], [
  ["translate"],
  ["self", "v"],
  "eyA6c2VsZiA6diB8CgkJVGV0cmFoZWRyb24oCgkJCXNlbGYudmVydGV4Q29vcmRpbmF0ZXMuY29sbGVjdCB7IDplYWNoIHwKCQkJCWVhY2ggKyB2CgkJCX0KCQkpCgl9",
  sl.annotateFunction(function (_self, _v) {
    /* Statements */
    return _Tetrahedron_1(
      _collect_2(
        _vertexCoordinates_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _plusSign_2(_each, _v);
        }, ["each"]),
      ),
    );
  }, ["self", "v"]),
]]);
_declareMethodList_3(["List"], "Tetrahedron", [[
  ["Tetrahedron"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2hhcGUgPSBbNEwsIDNMXSkuaWYgewoJCQl1bmNoZWNrZWRUZXRyYWhlZHJvbihzZWxmKQoJCX0gewoJCQlzZWxmLmVycm9yKCdUZXRyYWhlZHJvbjogaW52YWxpZCBtYXRyaXgnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_shape_1(_self), [4n, 3n]),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedTetrahedron_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Tetrahedron: invalid matrix");
      }, []),
    );
  }, ["self"]),
]]);
