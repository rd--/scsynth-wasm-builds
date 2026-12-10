_declareType_6(
  "Parallelogram",
  false,
  "Parallelogram",
  ["@Object", "@Equal", "@Geometry"],
  ["origin", "vectorList"],
  "List",
);
_declareMethodList_3(["Parallelogram"], "Parallelogram", [[
  ["Polygon"],
  ["self"],
  "eyA6c2VsZiB8CgkJUG9seWdvbihzZWxmLnZlcnRleENvb3JkaW5hdGVzKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Polygon_1(_vertexCoordinates_1(_self));
  }, ["self"]),
], [
  ["area"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG8gPSBzZWxmLm9yaWdpbjsKCQlsZXQgW3UsIHZdID0gc2VsZi52ZWN0b3JMaXN0OwoJCWxldCBiID0gdVsxXTsKCQlsZXQgaCA9IHZbMl0gLSBvWzJdOwoJCWIgKiBoCgl9",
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
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5Qb2x5Z29uLmJvdW5kaW5nQm94Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boundingBox_1(_Polygon_1(_self));
  }, ["self"]),
], [
  ["dimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJMgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 2n;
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
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG8gPSBzZWxmLm9yaWdpbjsKCQlsZXQgW18sIHZdID0gc2VsZi52ZWN0b3JMaXN0OwoJCXZbMl0gLSBvWzJdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _o = _origin_1(_self);
    let __SplVar2 = _assertIsOfSize_2(_vectorList_1(_self), 2n);
    let __SplUnused4 = _at_2(__SplVar2, 1n);
    let _v = _at_2(__SplVar2, 2n);
    return _hyphenMinus_2(_at_2(_v, 2n), _at_2(_o, 2n));
  }, ["self"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJc2VsZi5Qb2x5Z29uLnN2Z0ZyYWdtZW50KG9wdGlvbnMpCgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _svgFragment_2(_Polygon_1(_self), _options);
  }, ["self", "options"]),
], [
  ["vertexCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG8gPSBzZWxmLm9yaWdpbjsKCQlsZXQgW3UsIHZdID0gc2VsZi52ZWN0b3JMaXN0OwoJCWxldCBhID0gbzsKCQlsZXQgYiA9IGEgKyB1OwoJCWxldCBjID0gYiArIHY7CgkJbGV0IGQgPSBhICsgdjsKCQlbYSwgYiwgYywgZF0KCX0=",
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
]]);
_declareMethodList_3(["List"], "Parallelogram", [[
  ["Parallelogram"],
  ["self", "vectorList"],
  "eyA6c2VsZiA6dmVjdG9yTGlzdCB8CgkJdW5jaGVja2VkUGFyYWxsZWxvZ3JhbShzZWxmLCB2ZWN0b3JMaXN0KQoJfQ==",
  sl.annotateFunction(function (_self, _vectorList) {
    /* Statements */
    return _uncheckedParallelogram_2(_self, _vectorList);
  }, ["self", "vectorList"]),
]]);
