sl.addType(
  false,
  "Parallelogram",
  "Parallelogram",
  ["@Object", "@Equal", "@Geometry"],
  ["origin", "vectorList"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "Parallelogram",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "Parallelogram",
);

sl.copyTraitMethodsToType(
  "@Geometry",
  "Parallelogram",
);

sl.addMethodToExistingType(
  "Parallelogram",
  "Parallelogram",
  "Polygon",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Polygon_1(_vertexCoordinates_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tPolygon(self.vertexCoordinates)\n\t}",
);

sl.addMethodToExistingType(
  "Parallelogram",
  "Parallelogram",
  "area",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _o = _origin_1(_self);
    let __SplVar1 = _assertIsOfSize_2(_vectorList_1(_self), 2n);
    let _u = _at_2(__SplVar1, 1n);
    let _v = _at_2(__SplVar1, 2n);
    let _b = _at_2(_u, 1n);
    let _h = _hyphenMinus_2(_at_2(_v, 2n), _at_2(_o, 2n));
    return _asterisk_2(_b, _h);
  }, ["self"]),
  "{ :self |\n\t\tlet o = self.origin;\n\t\tlet [u, v] = self.vectorList;\n\t\tlet b = u[1];\n\t\tlet h = v[2] - o[2];\n\t\tb * h\n\t}",
);

sl.addMethodToExistingType(
  "Parallelogram",
  "Parallelogram",
  "boundingBox",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boundingBox_1(_Polygon_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.Polygon.boundingBox\n\t}",
);

sl.addMethodToExistingType(
  "Parallelogram",
  "Parallelogram",
  "dimension",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 2n;
  }, ["self"]),
  "{ :self |\n\t\t2\n\t}",
);

sl.addMethodToExistingType(
  "Parallelogram",
  "Parallelogram",
  "embeddingDimension",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_origin_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.origin.size\n\t}",
);

sl.addMethodToExistingType(
  "Parallelogram",
  "Parallelogram",
  "height",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _o = _origin_1(_self);
    let __SplVar2 = _assertIsOfSize_2(_vectorList_1(_self), 2n);
    let __SplUnused4 = _at_2(__SplVar2, 1n);
    let _v = _at_2(__SplVar2, 2n);
    return _hyphenMinus_2(_at_2(_v, 2n), _at_2(_o, 2n));
  }, ["self"]),
  "{ :self |\n\t\tlet o = self.origin;\n\t\tlet [_, v] = self.vectorList;\n\t\tv[2] - o[2]\n\t}",
);

sl.addMethodToExistingType(
  "Parallelogram",
  "Parallelogram",
  "svgFragment",
  ["self", "options"],
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _svgFragment_2(_Polygon_1(_self), _options);
  }, ["self", "options"]),
  "{ :self :options |\n\t\tself.Polygon.svgFragment(options)\n\t}",
);

sl.addMethodToExistingType(
  "Parallelogram",
  "Parallelogram",
  "vertexCoordinates",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _o = _origin_1(_self);
    let __SplVar3 = _assertIsOfSize_2(_vectorList_1(_self), 2n);
    let _u = _at_2(__SplVar3, 1n);
    let _v = _at_2(__SplVar3, 2n);
    let _a = _o;
    let _b = _plusSign_2(_a, _u);
    let _c = _plusSign_2(_b, _v);
    let _d = _plusSign_2(_a, _v);
    return [_a, _b, _c, _d];
  }, ["self"]),
  "{ :self |\n\t\tlet o = self.origin;\n\t\tlet [u, v] = self.vectorList;\n\t\tlet a = o;\n\t\tlet b = a + u;\n\t\tlet c = b + v;\n\t\tlet d = a + v;\n\t\t[a, b, c, d]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Parallelogram",
  "Parallelogram",
  ["self", "vectorList"],
  sl.annotateFunction(function (_self, _vectorList) {
    /* Statements */
    return _initializeSlots_3(_newParallelogram_0(), _self, _vectorList);
  }, ["self", "vectorList"]),
  "{ :self :vectorList |\n\t\tnewParallelogram().initializeSlots(self, vectorList)\n\t}",
);
