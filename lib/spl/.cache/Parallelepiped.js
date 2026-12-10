_declareType_6(
  "Parallelepiped",
  false,
  "Parallelepiped",
  ["@Object", "@Geometry"],
  ["origin", "vectorList"],
  "List",
);
_declareMethodList_3(["Parallelepiped"], "Parallelepiped", [[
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
  ["dimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZWN0b3JMaXN0LnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_vectorList_1(_self));
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vcmlnaW4uc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_origin_1(_self));
  }, ["self"]),
], [
  ["faceIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQk0IDMgMiAxOwoJCQkxIDIgNSA2OwoJCQkyIDMgOCA1OwoJCQkzIDQgNyA4OwoJCQk0IDEgNiA3OwoJCQk2IDUgOCA3CgkJXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [
      [4n, 3n, 2n, 1n],
      [1n, 2n, 5n, 6n],
      [2n, 3n, 8n, 5n],
      [3n, 4n, 7n, 8n],
      [4n, 1n, 6n, 7n],
      [6n, 5n, 8n, 7n],
    ];
  }, ["self"]),
], [
  ["project"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJc2VsZi5Qb2x5aGVkcm9uLnByb2plY3QocHJvamVjdGlvbikKCX0=",
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    return _project_2(_Polyhedron_1(_self), _projection);
  }, ["self", "projection"]),
], [
  ["vertexCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG8gPSBzZWxmLm9yaWdpbjsKCQlsZXQgW3YxLCB2MiwgdjNdID0gc2VsZi52ZWN0b3JMaXN0OwoJCVsKCQkJWzAgMCAwXSwKCQkJdjEsIHYxICsgdjIsCgkJCXYyLCB2MSArIHYzLAoJCQl2MywgdjIgKyB2MywKCQkJdjEgKyB2MiArIHYzCgkJXSArIFtvXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _o = _origin_1(_self);
    let __SplVar1 = _assertIsOfSize_2(_vectorList_1(_self), 3n);
    let _v1 = _at_2(__SplVar1, 1n);
    let _v2 = _at_2(__SplVar1, 2n);
    let _v3 = _at_2(__SplVar1, 3n);
    return _plusSign_2([
      [0n, 0n, 0n],
      _v1,
      _plusSign_2(_v1, _v2),
      _v2,
      _plusSign_2(_v1, _v3),
      _v3,
      _plusSign_2(_v2, _v3),
      _plusSign_2(_plusSign_2(_v1, _v2), _v3),
    ], [_o]);
  }, ["self"]),
], [
  ["volume"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZWN0b3JMaXN0LmRldGVybWluYW50LmFicwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _abs_1(_determinant_1(_vectorList_1(_self)));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Parallelepiped", [[
  ["Parallelepiped"],
  ["origin", "vectorList"],
  "eyA6b3JpZ2luIDp2ZWN0b3JMaXN0IHwKCQlvcmlnaW4uYXNzZXJ0SXNPZlNpemUoMyk7CgkJdmVjdG9yTGlzdC5hc3NlcnRJc09mU2hhcGUoWzMgM10pOwoJCXVuY2hlY2tlZFBhcmFsbGVsZXBpcGVkKG9yaWdpbiwgdmVjdG9yTGlzdCkKCX0=",
  sl.annotateFunction(function (_origin, _vectorList) {
    /* Statements */
    _assertIsOfSize_2(_origin, 3n);
    _assertIsOfShape_2(_vectorList, [3n, 3n]);
    return _uncheckedParallelepiped_2(_origin, _vectorList);
  }, ["origin", "vectorList"]),
]]);
