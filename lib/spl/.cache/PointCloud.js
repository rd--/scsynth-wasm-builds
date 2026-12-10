_declareType_6(
  "PointCloud",
  false,
  "PointCloud",
  ["@Object", "@Equal", "@Geometry"],
  ["vertexCoordinates"],
  "List",
);
_declareMethodList_3(["PointCloud"], "PointCloud", [[
  ["Bitmap", "pointCloudToBitmap"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJbGV0IHAgPSBzZWxmLnZlcnRleENvb3JkaW5hdGVzOwoJCWxldCBxID0gKHAgLSBbcC5taW5dKS5yZXNjYWxlOwoJCWxldCBpID0gKHEgKiBrKS5yb3VuZDsKCQlsZXQgW3csIGhdID0gaS5tYXg7CgkJbGV0IGEgPSBpLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWxldCBbeCwgeV0gPSBlYWNoOwoJCQlbaCAtIHksIHhdIC0+IDFMCgkJfTsKCQlTcGFyc2VBcnJheShhLCBbaCwgd10sIDBMKS5ub3JtYWxBcnJheS5CaXRtYXAKCX0=",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    let _p = _vertexCoordinates_1(_self);
    let _q = _rescale_1(_hyphenMinus_2(_p, [_min_1(_p)]));
    let _i = _round_1(_asterisk_2(_q, _k));
    let __SplVar1 = _assertIsOfSize_2(_max_1(_i), 2n);
    let _w = _at_2(__SplVar1, 1n);
    let _h = _at_2(__SplVar1, 2n);
    let _a = _collect_2(
      _i,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_each, 2n);
        let _x = _at_2(__SplVar2, 1n);
        let _y = _at_2(__SplVar2, 2n);
        return _hyphenMinusGreaterThanSign_2([_hyphenMinus_2(_h, _y), _x], 1n);
      }, ["each"]),
    );
    return _Bitmap_1(_normalArray_1(_SparseArray_3(_a, [_h, _w], 0n)));
  }, ["self", "k"]),
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5jb29yZGluYXRlQm91bmRpbmdCb3gKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coordinateBoundingBox_1(_vertexCoordinates_1(_self));
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5hbnlPbmUuc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_anyOne_1(_vertexCoordinates_1(_self)));
  }, ["self"]),
], [
  ["project"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJUG9pbnRDbG91ZCgKCQkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5jb2xsZWN0KHByb2plY3Rpb24udW5hcnlGdW5jdGlvbikKCQkpCgl9",
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    return _PointCloud_1(
      _collect_2(_vertexCoordinates_1(_self), _unaryFunction_1(_projection)),
    );
  }, ["self", "projection"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5Qb2ludC5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnN2Z0ZyYWdtZW50KG9wdGlvbnMpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _collect_2(
      _Point_1(_vertexCoordinates_1(_self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _svgFragment_2(_each, _options);
      }, ["each"]),
    );
  }, ["self", "options"]),
]]);
_declareMethodList_3(["List"], "PointCloud", [[
  ["PointCloud"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkUG9pbnRDbG91ZChzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedPointCloud_1(_self);
  }, ["self"]),
], [
  ["PointSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0R1cGxpY2F0ZUZyZWUoPSkuaWYgewoJCQlQb2ludENsb3VkKHNlbGYpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1BvaW50U2V0OiBub3QgZHVwbGljYXRlIGZyZWUnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isDuplicateFree_2(_self, _equalsSign_2),
      sl.annotateFunction(function () {
        /* Statements */
        return _PointCloud_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "PointSet: not duplicate free");
      }, []),
    );
  }, ["self"]),
]]);
