_declareType_6(
  "PolygonWithHoles",
  false,
  "PolygonWithHoles",
  ["@Object", "@Equal", "@Geometry"],
  ["outerVertexCoordinates", "innerVertexCoordinatesList"],
  "List",
);
_declareMethodList_3(["PolygonWithHoles"], "PolygonWithHoles", [[
  ["area"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG8gPSBzZWxmLm91dGVyVmVydGV4Q29vcmRpbmF0ZXMuc2hvZWxhY2VGb3JtdWxhOwoJCWxldCBpID0gc2VsZi5pbm5lclZlcnRleENvb3JkaW5hdGVzTGlzdC5jb2xsZWN0KHNob2VsYWNlRm9ybXVsYS8xKTsKCQlvICsgaS5zdW0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _o = _shoelaceFormula_1(_outerVertexCoordinates_1(_self));
    let _i = _collect_2(
      _innerVertexCoordinatesList_1(_self),
      _shoelaceFormula_1,
    );
    return _plusSign_2(_o, _sum_1(_i));
  }, ["self"]),
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vdXRlclZlcnRleENvb3JkaW5hdGVzLmNvb3JkaW5hdGVCb3VuZGluZ0JveAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coordinateBoundingBox_1(_outerVertexCoordinates_1(_self));
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vdXRlclZlcnRleENvb3JkaW5hdGVzLmFueU9uZS5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_anyOne_1(_outerVertexCoordinates_1(_self)));
  }, ["self"]),
], [
  ["innerPolygons"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbm5lclZlcnRleENvb3JkaW5hdGVzTGlzdC5jb2xsZWN0KFBvbHlnb24vMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_innerVertexCoordinatesList_1(_self), _Polygon_1);
  }, ["self"]),
], [
  ["outerPolygon"],
  ["self"],
  "eyA6c2VsZiB8CgkJUG9seWdvbihzZWxmLm91dGVyVmVydGV4Q29vcmRpbmF0ZXMpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Polygon_1(_outerVertexCoordinates_1(_self));
  }, ["self"]),
], [
  ["project"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJbGV0IGYvMSA9IHByb2plY3Rpb24udW5hcnlGdW5jdGlvbjsKCQlQb2x5Z29uV2l0aEhvbGVzKAoJCQlzZWxmLm91dGVyVmVydGV4Q29vcmRpbmF0ZXMuY29sbGVjdChmLzEpLAoJCQlzZWxmLmlubmVyVmVydGV4Q29vcmRpbmF0ZXNMaXN0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLmNvbGxlY3QoZi8xKQoJCQl9CgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    let _f_1 = _unaryFunction_1(_projection);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _PolygonWithHoles_2(
      _collect_2(_outerVertexCoordinates_1(_self), _f_1),
      _collect_2(
        _innerVertexCoordinatesList_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _collect_2(_each, _f_1);
        }, ["each"]),
      ),
    );
  }, ["self", "projection"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJR2VvbWV0cnlDb2xsZWN0aW9uKAoJCQlzZWxmLnZlcnRleENvb3JkaW5hdGVzTGlzdC5jb2xsZWN0KFBvbHlnb24vMSkKCQkpLnN2Z0ZyYWdtZW50KG9wdGlvbnMpCgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _svgFragment_2(
      _GeometryCollection_1(
        _collect_2(_vertexCoordinatesList_1(_self), _Polygon_1),
      ),
      _options,
    );
  }, ["self", "options"]),
], [
  ["vertexCoordinatesList"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYub3V0ZXJWZXJ0ZXhDb29yZGluYXRlc10gKysgc2VsZi5pbm5lclZlcnRleENvb3JkaW5hdGVzTGlzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSignPlusSign_2(
      [_outerVertexCoordinates_1(_self)],
      _innerVertexCoordinatesList_1(_self),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "PolygonWithHoles", [[
  ["PolygonWithHoles"],
  ["o", "i"],
  "eyA6byA6aSB8CgkJdW5jaGVja2VkUG9seWdvbldpdGhIb2xlcyhvLCBpKQoJfQ==",
  sl.annotateFunction(function (_o, _i) {
    /* Statements */
    return _uncheckedPolygonWithHoles_2(_o, _i);
  }, ["o", "i"]),
]]);
