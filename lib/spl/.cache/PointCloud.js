sl.addType(
  false,
  "PointCloud",
  "PointCloud",
  ["@Object", "@Equal", "@Geometry"],
  ["vertexCoordinates"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "PointCloud",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "PointCloud",
);

sl.copyTraitMethodsToType(
  "@Geometry",
  "PointCloud",
);

sl.addMethodToExistingType(
  "PointCloud",
  "PointCloud",
  "Bitmap",
  ["self", "k"],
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
  "{ :self :k |\n\t\tlet p = self.vertexCoordinates;\n\t\tlet q = (p - [p.min]).rescale;\n\t\tlet i = (q * k).round;\n\t\tlet [w, h] = i.max;\n\t\tlet a = i.collect { :each |\n\t\t\tlet [x, y] = each;\n\t\t\t[h - y, x] -> 1L\n\t\t};\n\t\tSparseArray(a, [h, w], 0L).normalArray.Bitmap\n\t}",
);

sl.addMethodToExistingType(
  "PointCloud",
  "PointCloud",
  "pointCloudToBitmap",
  ["self", "k"],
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
  "{ :self :k |\n\t\tlet p = self.vertexCoordinates;\n\t\tlet q = (p - [p.min]).rescale;\n\t\tlet i = (q * k).round;\n\t\tlet [w, h] = i.max;\n\t\tlet a = i.collect { :each |\n\t\t\tlet [x, y] = each;\n\t\t\t[h - y, x] -> 1L\n\t\t};\n\t\tSparseArray(a, [h, w], 0L).normalArray.Bitmap\n\t}",
);

sl.addMethodToExistingType(
  "PointCloud",
  "PointCloud",
  "boundingBox",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coordinateBoundingBox_1(_vertexCoordinates_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.vertexCoordinates.coordinateBoundingBox\n\t}",
);

sl.addMethodToExistingType(
  "PointCloud",
  "PointCloud",
  "embeddingDimension",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_anyOne_1(_vertexCoordinates_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.vertexCoordinates.anyOne.size\n\t}",
);

sl.addMethodToExistingType(
  "PointCloud",
  "PointCloud",
  "project",
  ["self", "projection"],
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    return _PointCloud_1(
      _collect_2(_vertexCoordinates_1(_self), _unaryBlock_1(_projection)),
    );
  }, ["self", "projection"]),
  "{ :self :projection |\n\t\tPointCloud(\n\t\t\tself.vertexCoordinates.collect(projection.unaryBlock)\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "PointCloud",
  "PointCloud",
  "svgFragment",
  ["self", "options"],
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
  "{ :self :options |\n\t\tself.vertexCoordinates.Point.collect { :each |\n\t\t\teach.svgFragment(options)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PointCloud",
  "PointCloud",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newPointCloud_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewPointCloud().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "PointCloud",
  "PointSet",
  ["self"],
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
  "{ :self |\n\t\tself.isDuplicateFree(=).if {\n\t\t\tPointCloud(self)\n\t\t} {\n\t\t\tself.error('PointSet: not duplicate free')\n\t\t}\n\t}",
);
