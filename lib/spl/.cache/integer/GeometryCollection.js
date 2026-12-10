_declareType_6(
  "GeometryCollection",
  false,
  "GeometryCollection",
  ["@Object", "@Equal", "@Geometry"],
  ["geometryList"],
  "List",
);
_declareMethodList_3(["GeometryCollection"], "GeometryCollection", [[
  ["arcLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nZW9tZXRyeUxpc3QuY29sbGVjdChhcmNMZW5ndGgvMSkuc3VtCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_1(_collect_2(_geometryList_1(_self), _arcLength_1));
  }, ["self"]),
], [
  ["area"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nZW9tZXRyeUxpc3QuY29sbGVjdChhcmVhLzEpLnN1bQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_1(_collect_2(_geometryList_1(_self), _area_1));
  }, ["self"]),
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nZW9tZXRyeUxpc3QuY29sbGVjdChib3VuZGluZ0JveC8xKS5ib3VuZGluZ0JveE1lcmdpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boundingBoxMerging_1(
      _collect_2(_geometryList_1(_self), _boundingBox_1),
    );
  }, ["self"]),
], [
  ["circleInversion"],
  ["self", "circle"],
  "eyA6c2VsZiA6Y2lyY2xlIHwKCQlzZWxmLmdlb21ldHJ5TGlzdC5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmNpcmNsZUludmVyc2lvbihjaXJjbGUpCgkJfS5HZW9tZXRyeUNvbGxlY3Rpb24KCX0=",
  sl.annotateFunction(function (_self, _circle) {
    /* Statements */
    return _GeometryCollection_1(
      _collect_2(
        _geometryList_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _circleInversion_2(_each, _circle);
        }, ["each"]),
      ),
    );
  }, ["self", "circle"]),
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCUdlb21ldHJ5Q29sbGVjdGlvbigKCQkJc2VsZi5nZW9tZXRyeUxpc3QuY29sbGVjdChhRnVuY3Rpb24vMSkKCQkpCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _GeometryCollection_1(
      _collect_2(_geometryList_1(_self), _aFunction_1),
    );
  }, ["self", "aFunction/1"]),
], [
  ["downsample"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWVhY2guZG93bnNhbXBsZShhbkludGVnZXIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _downsample_2(_each, _anInteger);
      }, ["each"]),
    );
  }, ["self", "anInteger"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtuXSA9IHNlbGYuZ2VvbWV0cnlMaXN0LmNvbGxlY3QoZW1iZWRkaW5nRGltZW5zaW9uLzEpLm51YjsKCQluCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(
      _nub_1(_collect_2(_geometryList_1(_self), _embeddingDimension_1)),
      1n,
    );
    let _n = _at_2(__SplVar1, 1n);
    return _n;
  }, ["self"]),
], [
  ["project"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJbGV0IHByb2plY3Rpb25GdW5jdGlvbiA9IHByb2plY3Rpb24udW5hcnlGdW5jdGlvbjsKCQlHZW9tZXRyeUNvbGxlY3Rpb24oCgkJCXNlbGYuZ2VvbWV0cnlMaXN0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLnByb2plY3QocHJvamVjdGlvbkZ1bmN0aW9uKQoJCQl9CgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    let _projectionFunction = _unaryFunction_1(_projection);
    return _GeometryCollection_1(
      _collect_2(
        _geometryList_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _project_2(_each, _projectionFunction);
        }, ["each"]),
      ),
    );
  }, ["self", "projection"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJc2VsZi5nZW9tZXRyeUxpc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5zdmdGcmFnbWVudChvcHRpb25zKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _collect_2(
      _geometryList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _svgFragment_2(_each, _options);
      }, ["each"]),
    );
  }, ["self", "options"]),
]]);
_declareMethodList_3(["List"], "GeometryCollection", [[
  ["GeometryCollection"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkR2VvbWV0cnlDb2xsZWN0aW9uKAoJCQlzZWxmLmZsYXR0ZW4KCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedGeometryCollection_1(_flatten_1(_self));
  }, ["self"]),
], [
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJR2VvbWV0cnlDb2xsZWN0aW9uKHNlbGYpLmRyYXdpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _drawing_1(_GeometryCollection_1(_self));
  }, ["self"]),
], [
  ["lineCollection"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KExpbmUvMSkuR2VvbWV0cnlDb2xsZWN0aW9uCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _GeometryCollection_1(_collect_2(_self, _Line_1));
  }, ["self"]),
], [
  ["polygonCollection"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KFBvbHlnb24vMSkuR2VvbWV0cnlDb2xsZWN0aW9uCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _GeometryCollection_1(_collect_2(_self, _Polygon_1));
  }, ["self"]),
]]);
