/*  Requires: LibraryItem PolygonMesh  */

_declareType_6(
  "Polyhedron",
  false,
  "Polyhedron",
  ["@Object", "@Store", "@Equal", "@Geometry", "@PolygonMesh"],
  ["vertexCoordinates", "faceIndices"],
  "List",
);
_declareMethodList_3(["Polyhedron"], "Polyhedron", [[
  ["project"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJUG9seWdvbk1lc2goCgkJCXNlbGYudmVydGV4Q29vcmRpbmF0ZXMuY29sbGVjdChwcm9qZWN0aW9uLnVuYXJ5RnVuY3Rpb24pLAoJCQlzZWxmLmZhY2VJbmRpY2VzCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    return _PolygonMesh_2(
      _collect_2(_vertexCoordinates_1(_self), _unaryFunction_1(_projection)),
      _faceIndices_1(_self),
    );
  }, ["self", "projection"]),
], [
  ["translate"],
  ["self", "v"],
  "eyA6c2VsZiA6diB8CgkJUG9seWhlZHJvbigKCQkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5jb2xsZWN0IHsgOmVhY2ggfCBlYWNoICsgdiB9LAoJCQlzZWxmLmZhY2VJbmRpY2VzCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _v) {
    /* Statements */
    return _Polyhedron_2(
      _collect_2(
        _vertexCoordinates_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _plusSign_2(_each, _v);
        }, ["each"]),
      ),
      _faceIndices_1(_self),
    );
  }, ["self", "v"]),
]]);
_declareMethodList_3(["List"], "Polyhedron", [[
  ["Cuboid"],
  ["p", "q"],
  "eyA6cCA6cSB8CgkJbGV0IG0gPSBxIC0gcDsKCQlsZXQgYyA9IFswLjUgMC41IDAuNV0udW5pdEN1YmU7CgkJUG9seWhlZHJvbigKCQkJYy52ZXJ0ZXhDb29yZGluYXRlcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJKGVhY2ggKiBtKSArIHAKCQkJfSwKCQkJYy5mYWNlSW5kaWNlcwoJCSkKCX0=",
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    let _m = _hyphenMinus_2(_q, _p);
    let _c = _unitCube_1([0.5, 0.5, 0.5]);
    return _Polyhedron_2(
      _collect_2(
        _vertexCoordinates_1(_c),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _plusSign_2(_asterisk_2(_each, _m), _p);
        }, ["each"]),
      ),
      _faceIndices_1(_c),
    );
  }, ["p", "q"]),
], [
  ["Cuboid"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdE1hdHJpeE9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCWxldCBbcCwgcV0gPSBlYWNoOwoJCQlDdWJvaWQocCwgcSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atMatrixOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 2n);
        let _p = _at_2(__SplVar1, 1n);
        let _q = _at_2(__SplVar1, 2n);
        return _Cuboid_2(_p, _q);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["Polyhedron"],
  ["vertexCoordinates", "faceIndices"],
  "eyA6dmVydGV4Q29vcmRpbmF0ZXMgOmZhY2VJbmRpY2VzIHwKCQl1bmNoZWNrZWRQb2x5aGVkcm9uKHZlcnRleENvb3JkaW5hdGVzLCBmYWNlSW5kaWNlcykKCX0=",
  sl.annotateFunction(function (_vertexCoordinates, _faceIndices) {
    /* Statements */
    return _uncheckedPolyhedron_2(_vertexCoordinates, _faceIndices);
  }, ["vertexCoordinates", "faceIndices"]),
], [
  ["unitCube"],
  ["center"],
  "eyA6Y2VudGVyIHwKCQlQb2x5aGVkcm9uKAoJCQlbCgkJCQkwIDAgMDsKCQkJCTEgMCAwOwoJCQkJMSAxIDA7CgkJCQkwIDEgMDsKCQkJCTAgMCAxOwoJCQkJMSAwIDE7CgkJCQkxIDEgMTsKCQkJCTAgMSAxCgkJCV0gLSAwLjUgKyBjZW50ZXIsCgkJCVsKCQkJCTAgMSAyIDM7CgkJCQk0IDUgNiA3OwoJCQkJMiAzIDcgNjsKCQkJCTAgMSA1IDQ7CgkJCQkwIDQgNyAzOwoJCQkJMSAyIDYgNQoJCQldICsgMQoJCSkKCX0=",
  sl.annotateFunction(function (_center) {
    /* Statements */
    return _Polyhedron_2(
      _plusSign_2(
        _hyphenMinus_2([
          [0n, 0n, 0n],
          [1n, 0n, 0n],
          [1n, 1n, 0n],
          [0n, 1n, 0n],
          [0n, 0n, 1n],
          [1n, 0n, 1n],
          [1n, 1n, 1n],
          [0n, 1n, 1n],
        ], 0.5),
        _center,
      ),
      _plusSign_2([
        [0n, 1n, 2n, 3n],
        [4n, 5n, 6n, 7n],
        [2n, 3n, 7n, 6n],
        [0n, 1n, 5n, 4n],
        [0n, 4n, 7n, 3n],
        [1n, 2n, 6n, 5n],
      ], 1n),
    );
  }, ["center"]),
], [
  ["unitDodecahedron"],
  ["center"],
  "eyA6Y2VudGVyIHwKCQlQb2x5aGVkcm9uKAoJCQlbCgkJCQktMS4zNzYzOCAwIDAuMjYyODY2OwoJCQkJMS4zNzYzOCAwIC0wLjI2Mjg2NjsKCQkJCS0wLjQyNTMyNSAtMS4zMDkwMiAwLjI2Mjg2NjsKCQkJCS0wLjQyNTMyNSAxLjMwOTAyIDAuMjYyODY2OwoJCQkJMS4xMTM1MiAtMC44MDkwMTcgMC4yNjI4NjY7CgkJCQkxLjExMzUyIDAuODA5MDE3IDAuMjYyODY2OwoJCQkJLTAuMjYyODY2IC0wLjgwOTAxNyAxLjExMzUyOwoJCQkJLTAuMjYyODY2IDAuODA5MDE3IDEuMTEzNTI7CgkJCQktMC42ODgxOTEgLTAuNSAtMS4xMTM1MjsKCQkJCS0wLjY4ODE5MSAwLjUgLTEuMTEzNTI7CgkJCQkwLjY4ODE5MSAtMC41IDEuMTEzNTI7CgkJCQkwLjY4ODE5MSAwLjUgMS4xMTM1MjsKCQkJCTAuODUwNjUxIDAgLTEuMTEzNTI7CgkJCQktMS4xMTM1MiAtMC44MDkwMTcgLTAuMjYyODY2OwoJCQkJLTEuMTEzNTIgMC44MDkwMTcgLTAuMjYyODY2OwoJCQkJLTAuODUwNjUxIDAgMS4xMTM1MjsKCQkJCTAuMjYyODY2IC0wLjgwOTAxNyAtMS4xMTM1MjsKCQkJCTAuMjYyODY2IDAuODA5MDE3IC0xLjExMzUyOwoJCQkJMC40MjUzMjUgLTEuMzA5MDIgLTAuMjYyODY2OwoJCQkJMC40MjUzMjUgMS4zMDkwMiAtMC4yNjI4NjYKCQkJXSArIGNlbnRlciwKCQkJWwoJCQkJMTUgMTAgOSAxNCAxOwoJCQkJMiA2IDEyIDExIDU7CgkJCQk1IDExIDcgMyAxOTsKCQkJCTExIDEyIDggMTYgNzsKCQkJCTEyIDYgMjAgNCA4OwoJCQkJNiAyIDEzIDE4IDIwOwoJCQkJMiA1IDE5IDE3IDEzOwoJCQkJNCAyMCAxOCAxMCAxNTsKCQkJCTE4IDEzIDE3IDkgMTA7CgkJCQkxNyAxOSAzIDE0IDk7CgkJCQkzIDcgMTYgMSAxNDsKCQkJCTE2IDggNCAxNSAxCgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_center) {
    /* Statements */
    return _Polyhedron_2(
      _plusSign_2([
        [-1.37638, 0n, 0.262866],
        [1.37638, 0n, -0.262866],
        [-0.425325, -1.30902, 0.262866],
        [-0.425325, 1.30902, 0.262866],
        [1.11352, -0.809017, 0.262866],
        [1.11352, 0.809017, 0.262866],
        [-0.262866, -0.809017, 1.11352],
        [-0.262866, 0.809017, 1.11352],
        [-0.688191, -0.5, -1.11352],
        [-0.688191, 0.5, -1.11352],
        [0.688191, -0.5, 1.11352],
        [0.688191, 0.5, 1.11352],
        [0.850651, 0n, -1.11352],
        [-1.11352, -0.809017, -0.262866],
        [-1.11352, 0.809017, -0.262866],
        [-0.850651, 0n, 1.11352],
        [0.262866, -0.809017, -1.11352],
        [0.262866, 0.809017, -1.11352],
        [0.425325, -1.30902, -0.262866],
        [0.425325, 1.30902, -0.262866],
      ], _center),
      [
        [15n, 10n, 9n, 14n, 1n],
        [2n, 6n, 12n, 11n, 5n],
        [5n, 11n, 7n, 3n, 19n],
        [11n, 12n, 8n, 16n, 7n],
        [12n, 6n, 20n, 4n, 8n],
        [6n, 2n, 13n, 18n, 20n],
        [2n, 5n, 19n, 17n, 13n],
        [4n, 20n, 18n, 10n, 15n],
        [18n, 13n, 17n, 9n, 10n],
        [17n, 19n, 3n, 14n, 9n],
        [3n, 7n, 16n, 1n, 14n],
        [16n, 8n, 4n, 15n, 1n],
      ],
    );
  }, ["center"]),
], [
  ["unitIcosahedron"],
  ["center"],
  "eyA6Y2VudGVyIHwKCQlQb2x5aGVkcm9uKAoJCQlbCgkJCQkwLjAgMC4wIC0wLjk1MTA1NzsKCQkJCTAuMCAwLjAgMC45NTEwNTc7CgkJCQktMC44NTA2NTEgMC4wIC0wLjQyNTMyNTsKCQkJCTAuODUwNjUxIDAuMCAwLjQyNTMyNTsKCQkJCTAuNjg4MTkxIC0wLjUgLTAuNDI1MzI1OwoJCQkJMC42ODgxOTEgMC41IC0wLjQyNTMyNTsKCQkJCS0wLjY4ODE5MSAtMC41IDAuNDI1MzI1OwoJCQkJLTAuNjg4MTkxIDAuNSAwLjQyNTMyNTsKCQkJCS0wLjI2Mjg2NiAtMC44MDkwMTcgLTAuNDI1MzI1OwoJCQkJLTAuMjYyODY2IDAuODA5MDE3IC0wLjQyNTMyNTsKCQkJCTAuMjYyODY2IC0wLjgwOTAxNyAwLjQyNTMyNTsKCQkJCTAuMjYyODY2IDAuODA5MDE3IDAuNDI1MzI1CgkJCV0sCgkJCVsKCQkJCTIgMTIgODsKCQkJCTIgOCA3OwoJCQkJMiA3IDExOwoJCQkJMiAxMSA0OwoJCQkJMiA0IDEyOwoJCQkJNSA5IDE7CgkJCQk2IDUgMTsKCQkJCTEwIDYgMTsKCQkJCTMgMTAgMTsKCQkJCTkgMyAxOwoJCQkJMTIgMTAgODsKCQkJCTggMyA3OwoJCQkJNyA5IDExOwoJCQkJMTEgNSA0OwoJCQkJNCA2IDEyOwoJCQkJNSAxMSA5OwoJCQkJNiA0IDU7CgkJCQkxMCAxMiA2OwoJCQkJMyA4IDEwOwoJCQkJOSA3IDMKCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_center) {
    /* Statements */
    return _Polyhedron_2([
      [0.0, 0.0, -0.951057],
      [0.0, 0.0, 0.951057],
      [-0.850651, 0.0, -0.425325],
      [0.850651, 0.0, 0.425325],
      [0.688191, -0.5, -0.425325],
      [0.688191, 0.5, -0.425325],
      [-0.688191, -0.5, 0.425325],
      [-0.688191, 0.5, 0.425325],
      [-0.262866, -0.809017, -0.425325],
      [-0.262866, 0.809017, -0.425325],
      [0.262866, -0.809017, 0.425325],
      [0.262866, 0.809017, 0.425325],
    ], [
      [2n, 12n, 8n],
      [2n, 8n, 7n],
      [2n, 7n, 11n],
      [2n, 11n, 4n],
      [2n, 4n, 12n],
      [5n, 9n, 1n],
      [6n, 5n, 1n],
      [10n, 6n, 1n],
      [3n, 10n, 1n],
      [9n, 3n, 1n],
      [12n, 10n, 8n],
      [8n, 3n, 7n],
      [7n, 9n, 11n],
      [11n, 5n, 4n],
      [4n, 6n, 12n],
      [5n, 11n, 9n],
      [6n, 4n, 5n],
      [10n, 12n, 6n],
      [3n, 8n, 10n],
      [9n, 7n, 3n],
    ]);
  }, ["center"]),
], [
  ["unitOctahedron"],
  ["center"],
  "eyA6Y2VudGVyIHwKCQlQb2x5aGVkcm9uKAoJCQlbCgkJCQktMS4wIDAuMCAgMC4wOwoJCQkJMC4wICAxLjAgIDAuMDsKCQkJCTAuMCAgMC4wIC0xLjA7CgkJCQkwLjAgIDAuMCAgMS4wOwoJCQkJMC4wIC0xLjAgIDAuMDsKCQkJCTEuMCAgMC4wICAwLjAKCQkJXSAqIDIuMC5zcXJ0ICogMC41ICsgY2VudGVyLAoJCQlbCgkJCQk0IDUgNjsKCQkJCTQgNiAyOwoJCQkJNCAyIDE7CgkJCQk0IDEgNTsKCQkJCTUgMSAzOwoJCQkJNSAzIDY7CgkJCQkzIDEgMjsKCQkJCTYgMyAyCgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_center) {
    /* Statements */
    return _Polyhedron_2(
      _plusSign_2(
        _asterisk_2(
          _asterisk_2([
            [-1.0, 0.0, 0.0],
            [0.0, 1.0, 0.0],
            [0.0, 0.0, -1.0],
            [0.0, 0.0, 1.0],
            [0.0, -1.0, 0.0],
            [1.0, 0.0, 0.0],
          ], _sqrt_1(2.0)),
          0.5,
        ),
        _center,
      ),
      [
        [4n, 5n, 6n],
        [4n, 6n, 2n],
        [4n, 2n, 1n],
        [4n, 1n, 5n],
        [5n, 1n, 3n],
        [5n, 3n, 6n],
        [3n, 1n, 2n],
        [6n, 3n, 2n],
      ],
    );
  }, ["center"]),
], [
  ["unitTetrahedron"],
  ["center"],
  "eyA6Y2VudGVyIHwKCQlsZXQgYSA9IDEuMDsKCQlsZXQgaGFsZkEgPSBhIC8gMi4wOwoJCWxldCBuZWdhdGl2ZUhhbGZBID0gMC4wIC0gaGFsZkE7CgkJbGV0IHggPSAzLjAuc3FydCAqIGEgLyAzLjA7CgkJbGV0IHIgPSA2LjAuc3FydCAqIGEgLyAxMi4wOwoJCWxldCBuZWdhdGl2ZVIgPSAwLjAgLSByOwoJCWxldCBjYXBpdGFsUiA9IDYuMC5zcXJ0ICogYSAvIDQuMDsKCQlsZXQgZCA9IDMuMC5zcXJ0ICogYSAvIDYuMDsKCQlsZXQgbmVnYXRpdmVEID0gMC4wIC0gZDsKCQlQb2x5aGVkcm9uKAoJCQlbCgkJCQkwLjAgMC4wIGNhcGl0YWxSOwoJCQkJbmVnYXRpdmVEIG5lZ2F0aXZlSGFsZkEgbmVnYXRpdmVSOwoJCQkJbmVnYXRpdmVEIGhhbGZBIG5lZ2F0aXZlUjsKCQkJCXggMC4wIG5lZ2F0aXZlUgoJCQldICsgY2VudGVyLAoJCQlbCgkJCQkyTCAzTCA0TDsKCQkJCTNMIDJMIDFMOwoJCQkJNEwgMUwgMkw7CgkJCQkxTCA0TCAzTAoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_center) {
    /* Statements */
    let _a = 1.0;
    let _halfA = _solidus_2(_a, 2.0);
    let _negativeHalfA = _hyphenMinus_2(0.0, _halfA);
    let _x = _solidus_2(_asterisk_2(_sqrt_1(3.0), _a), 3.0);
    let _r = _solidus_2(_asterisk_2(_sqrt_1(6.0), _a), 12.0);
    let _negativeR = _hyphenMinus_2(0.0, _r);
    let _capitalR = _solidus_2(_asterisk_2(_sqrt_1(6.0), _a), 4.0);
    let _d = _solidus_2(_asterisk_2(_sqrt_1(3.0), _a), 6.0);
    let _negativeD = _hyphenMinus_2(0.0, _d);
    return _Polyhedron_2(
      _plusSign_2([
        [0.0, 0.0, _capitalR],
        [_negativeD, _negativeHalfA, _negativeR],
        [_negativeD, _halfA, _negativeR],
        [_x, 0.0, _negativeR],
      ], _center),
      [[2n, 3n, 4n], [3n, 2n, 1n], [4n, 1n, 2n], [1n, 4n, 3n]],
    );
  }, ["center"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Polyhedron", [[
  ["oloid"],
  ["nPolygons"],
  "eyA6blBvbHlnb25zIHwKCQkvKiBodHRwczovL3d3dy5jcy5jbXUuZWR1L35rbWNyYW5lL1Byb2plY3RzL01vZGVsUmVwb3NpdG9yeS8jb2xvaWQgKi8KCQlsZXQgbiA9IG5Qb2x5Z29ucyAvIDQuMCArIDEuMDsKCQlsZXQgdiA9IFtdOwoJCWxldCBmID0gW107CgkJbGV0IGluZGV4ID0geyA6aSB8CgkJCShpID4gMEwpLmlmVHJ1ZSB7CgkJCQlpIDo9IGkgLSAxTAoJCQl9OwoJCQkoaSA9IChuICogNEwgLSAyTCkpLmlmVHJ1ZSB7CgkJCQlpIDo9IGkgLSAxTAoJCQl9OwoJCQlpICsgMUwKCQl9OwoJCTAuMC50b0RvKG4gLSAxLjApIHsgOmkgfAoJCQlsZXQgcyA9IGkgLyAobiAtIDEuMCk7CgkJCWxldCB0ID0gMi8zLnBpICogKCgzLjAgKiBzKSAtICgyLjAgKiAocyBeIDEuNSkpKTsKCQkJbGV0IGEgPSBbCgkJCQl0LnNpbiwKCQkJCXQuY29zLi0sCgkJCQkwLjAKCQkJXTsKCQkJbGV0IGIgPSBbCgkJCQkwLjAsCgkJCQkxLjAgLyAoMS4wICsgdC5jb3MpLAoJCQkJKDEuMCArICgyLjAgKiB0LmNvcykpLnNxcnQgLyAoMS4wICsgdC5jb3MpCgkJCV07CgkJCXYuYWRkIShhKTsKCQkJKGkgPiAwLjApLmlmVHJ1ZSB7CgkJCQl2LmFkZCEoYSAqIFstMS4wLCAxLjAsIDEuMF0pCgkJCX07CgkJCXYuYWRkIShiKTsKCQkJKGkgIT0gKG4gLSAxLjApKS5pZlRydWUgewoJCQkJdi5hZGQhKGIgKiBbMS4wLCAxLjAsIC0xLjBdKQoJCQl9CgkJfTsKCQkwTC50b0RvKG4gLSAyTCkgeyA6aSB8CgkJCWxldCBqID0gaSArIDFMOwoJCQlmLmFkZCEoCgkJCQlbCgkJCQkJaW5kZXgoaiAqIDRMICsgMEwpLAoJCQkJCWluZGV4KGogKiA0TCArIDJMKSwKCQkJCQlpbmRleChpICogNEwgKyAyTCksCgkJCQkJaW5kZXgoaSAqIDRMICsgMEwpCgkJCQldCgkJCSk7CgkJCWYuYWRkISgKCQkJCVsKCQkJCQlpbmRleChpICogNEwgKyAwTCksCgkJCQkJaW5kZXgoaSAqIDRMICsgM0wpLAoJCQkJCWluZGV4KGogKiA0TCArIDNMKSwKCQkJCQlpbmRleChqICogNEwgKyAwTCkKCQkJCV0KCQkJKTsKCQkJZi5hZGQhKAoJCQkJWwoJCQkJCWluZGV4KGkgKiA0TCArIDFMKSwKCQkJCQlpbmRleChpICogNEwgKyAyTCksCgkJCQkJaW5kZXgoaiAqIDRMICsgMkwpLAoJCQkJCWluZGV4KGogKiA0TCArIDFMKQoJCQkJXQoJCQkpOwoJCQlmLmFkZCEoCgkJCQlbCgkJCQkJaW5kZXgoaiAqIDRMICsgMUwpLAoJCQkJCWluZGV4KGogKiA0TCArIDNMKSwKCQkJCQlpbmRleChpICogNEwgKyAzTCksCgkJCQkJaW5kZXgoaSAqIDRMICsgMUwpCgkJCQldCgkJCSkKCQl9OwoJCVBvbHloZWRyb24odiwgZikKCX0=",
  sl.annotateFunction(function (_nPolygons) {
    /* Statements */
    let _n = _plusSign_2(_solidus_2(_nPolygons, 4.0), 1.0);
    let _v = [];
    let _f = [];
    let _index_1 = sl.annotateFunction(function (_i) {
      /* Statements */
      _ifTrue_2(
        _greaterThanSign_2(_i, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _i = _hyphenMinus_2(_i, 1n);
        }, []),
      );
      _ifTrue_2(
        _equalsSign_2(_i, _hyphenMinus_2(_asterisk_2(_n, 4n), 2n)),
        sl.annotateFunction(function () {
          /* Statements */
          return _i = _hyphenMinus_2(_i, 1n);
        }, []),
      );
      return _plusSign_2(_i, 1n);
    }, ["i"]);
    sl.splArityCheck(_index_1, 1, "Initializer: _index_1");
    _toDo_3(
      0.0,
      _hyphenMinus_2(_n, 1.0),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _s = _solidus_2(_i, _hyphenMinus_2(_n, 1.0));
        let _t = _asterisk_2(
          _pi_1(_Fraction_2(2n, 3n)),
          _hyphenMinus_2(
            _asterisk_2(3.0, _s),
            _asterisk_2(2.0, _circumflexAccent_2(_s, 1.5)),
          ),
        );
        let _a = [_sin_1(_t), _hyphenMinus_1(_cos_1(_t)), 0.0];
        let _b = [
          0.0,
          _solidus_2(1.0, _plusSign_2(1.0, _cos_1(_t))),
          _solidus_2(
            _sqrt_1(_plusSign_2(1.0, _asterisk_2(2.0, _cos_1(_t)))),
            _plusSign_2(1.0, _cos_1(_t)),
          ),
        ];
        _addInPlace_2(_v, _a);
        _ifTrue_2(
          _greaterThanSign_2(_i, 0.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_v, _asterisk_2(_a, [-1.0, 1.0, 1.0]));
          }, []),
        );
        _addInPlace_2(_v, _b);
        return _ifTrue_2(
          _exclamationMarkEqualsSign_2(_i, _hyphenMinus_2(_n, 1.0)),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_v, _asterisk_2(_b, [1.0, 1.0, -1.0]));
          }, []),
        );
      }, ["i"]),
    );
    _toDo_3(
      0n,
      _hyphenMinus_2(_n, 2n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _j = _plusSign_2(_i, 1n);
        _addInPlace_2(_f, [
          _index_1(_plusSign_2(_asterisk_2(_j, 4n), 0n)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4n), 2n)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4n), 2n)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4n), 0n)),
        ]);
        _addInPlace_2(_f, [
          _index_1(_plusSign_2(_asterisk_2(_i, 4n), 0n)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4n), 3n)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4n), 3n)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4n), 0n)),
        ]);
        _addInPlace_2(_f, [
          _index_1(_plusSign_2(_asterisk_2(_i, 4n), 1n)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4n), 2n)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4n), 2n)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4n), 1n)),
        ]);
        return _addInPlace_2(_f, [
          _index_1(_plusSign_2(_asterisk_2(_j, 4n), 1n)),
          _index_1(_plusSign_2(_asterisk_2(_j, 4n), 3n)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4n), 3n)),
          _index_1(_plusSign_2(_asterisk_2(_i, 4n), 1n)),
        ]);
      }, ["i"]),
    );
    return _Polyhedron_2(_v, _f);
  }, ["nPolygons"]),
]]);
_declareMethodList_3(["System"], "Polyhedron", [[
  ["fradinPolyhedraCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdGcmFkaW5Qb2x5aGVkcmFDYXRhbG9ndWUnCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "FradinPolyhedraCatalogue");
  }, ["self"]),
], [
  ["holmesPolyhedraCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdIb2xtZXNQb2x5aGVkcmFDYXRhbG9ndWUnCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "HolmesPolyhedraCatalogue");
  }, ["self"]),
], [
  ["levskayaPolyhedraCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdMZXZza2F5YVBvbHloZWRyYUNhdGFsb2d1ZScKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "LevskayaPolyhedraCatalogue");
  }, ["self"]),
], [
  ["mcClurePolyhedraCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdNY0NsdXJlUG9seWhlZHJhQ2F0YWxvZ3VlJwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "McClurePolyhedraCatalogue");
  }, ["self"]),
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "FradinPolyhedraCatalogue"],
      ["category", "Geometry/Polyhedron"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/fradin/FradinPolyhedraCatalogue.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _Polyhedron_2(
                _at_2(_each, "vertex"),
                _plusSign_2(_Integer_1(_catenate_1(_at_2(_each, "face"))), 1n),
              );
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "HolmesPolyhedraCatalogue"],
      ["category", "Geometry/Polyhedron"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/holmes/HolmesPolyhedraCatalogue.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _Polyhedron_2(
                _at_2(_each, "vertexCoordinates"),
                _plusSign_2(_Integer_1(_at_2(_each, "faceIndices")), 1n),
              );
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "LevskayaPolyhedraCatalogue"],
      ["category", "Geometry/Polyhedron"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/levskaya/LevskayaPolyhedraCatalogue.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _Polyhedron_2(
                _at_2(_each, "vertexCoordinates"),
                _plusSign_2(_Integer_1(_at_2(_each, "faceIndices")), 1n),
              );
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "McClurePolyhedraCatalogue"],
      ["category", "Geometry/Polyhedron"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/mclure/mcClurePolyhedraCatalogue.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _Polyhedron_2(
                _at_2(_each, "vertexCoordinates"),
                _plusSign_2(_Integer_1(_at_2(_each, "faceIndices")), 1n),
              );
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
