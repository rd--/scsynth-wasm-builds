_declareType_6(
  "UndirectedEdge",
  false,
  "UndirectedEdge",
  ["@Object", "@Store", "@Equal", "@Compare", "@At", "@Indices"],
  ["vertexList"],
  "List",
);
_declareMethodList_3(["UndirectedEdge"], "UndirectedEdge", [[
  ["DirectedEdge", "undirectedEdgeToDirectedEdge"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtpLCBqXSA9IHNlbGYudmVydGV4TGlzdDsKCQlEaXJlY3RlZEVkZ2UoaSwgaikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar1, 1n);
    let _j = _at_2(__SplVar1, 2n);
    return _DirectedEdge_2(_i, _j);
  }, ["self"]),
], [
  ["List", "undirectedEdgeToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _vertexList_1(_self);
  }, ["self"]),
], [
  ["UndirectedEdge", "Edge", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYudmVydGV4TGlzdC5hdChpbmRleCkKCX0=",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _at_2(_vertexList_1(_self), _index);
  }, ["self", "index"]),
], [
  ["compare"],
  ["self", "anEdge"],
  "eyA6c2VsZiA6YW5FZGdlIHwKCQljb21wYXJlT24oc2VsZiwgYW5FZGdlLCB2ZXJ0ZXhMaXN0LzEpCgl9",
  sl.annotateFunction(function (_self, _anEdge) {
    /* Statements */
    return _compareOn_3(_self, _anEdge, _vertexList_1);
  }, ["self", "anEdge"]),
], [
  ["forDot"],
  ["self", "isMixed"],
  "eyA6c2VsZiA6aXNNaXhlZCB8CgkJbGV0IFtpLCBqXSA9IHNlbGYudmVydGV4TGlzdDsKCQlpc01peGVkLmlmIHsKCQkJJyUgLT4gJSBbZGlyPW5vbmVdOycuZm9ybWF0KFtpLCBqXSkKCQl9IHsKCQkJJyUgLS0gJTsnLmZvcm1hdChbaSwgal0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _isMixed) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar2, 1n);
    let _j = _at_2(__SplVar2, 2n);
    return _if_3(
      _isMixed,
      sl.annotateFunction(function () {
        /* Statements */
        return _format_2("% -> % [dir=none];", [_i, _j]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _format_2("% -- %;", [_i, _j]);
      }, []),
    );
  }, ["self", "isMixed"]),
], [
  ["hasCommonVertex"],
  ["self", "anEdge"],
  "eyA6c2VsZiA6YW5FZGdlIHwKCQlsZXQgW2ksIGpdID0gYW5FZGdlLnZlcnRleExpc3Q7CgkJc2VsZi52ZXJ0ZXhMaXN0LmluY2x1ZGVzKGkpIHwgewoJCQlzZWxmLnZlcnRleExpc3QuaW5jbHVkZXMoaikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anEdge) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_vertexList_1(_anEdge), 2n);
    let _i = _at_2(__SplVar3, 1n);
    let _j = _at_2(__SplVar3, 2n);
    return _verticalLine_2(
      _includes_2(_vertexList_1(_self), _i),
      sl.annotateFunction(function () {
        /* Statements */
        return _includes_2(_vertexList_1(_self), _j);
      }, []),
    );
  }, ["self", "anEdge"]),
], [
  ["includes"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlzZWxmLnZlcnRleExpc3QuaW5jbHVkZXModmVydGV4KQoJfQ==",
  sl.annotateFunction(function (_self, _vertex) {
    /* Statements */
    return _includes_2(_vertexList_1(_self), _vertex);
  }, ["self", "vertex"]),
], [
  ["indices"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlbMUwsIDJMXQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return [1n, 2n];
  }, ["unused"]),
], [
  ["isDirected"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
], [
  ["isEdge"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isSelfLoop"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtpLCBqXSA9IHNlbGYudmVydGV4TGlzdDsKCQlpID0gagoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar4, 1n);
    let _j = _at_2(__SplVar4, 2n);
    return _equalsSign_2(_i, _j);
  }, ["self"]),
], [
  ["isUndirected"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["matchesEdge"],
  ["self", "edge"],
  "eyA6c2VsZiA6ZWRnZSB8CgkJc2VsZi52ZXJ0ZXhMaXN0ID0gZWRnZS52ZXJ0ZXhMaXN0LnNvcnQKCX0=",
  sl.annotateFunction(function (_self, _edge) {
    /* Statements */
    return _equalsSign_2(_vertexList_1(_self), _sort_1(_vertexList_1(_edge)));
  }, ["self", "edge"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtpLCBqXSA9IHNlbGYudmVydGV4TGlzdDsKCQknJSAtLS0gJScuZm9ybWF0KFtpLnByaW50U3RyaW5nLCBqLnByaW50U3RyaW5nXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar5, 1n);
    let _j = _at_2(__SplVar5, 2n);
    return _format_2("% --- %", [_printString_1(_i), _printString_1(_j)]);
  }, ["self"]),
], [
  ["rename"],
  ["self", "aDictionary"],
  "eyA6c2VsZiA6YURpY3Rpb25hcnkgfAoJCWxldCBbaSwgal0gPSBzZWxmLnZlcnRleExpc3Q7CgkJYURpY3Rpb25hcnlbaV0gLS0tIGFEaWN0aW9uYXJ5W2pdCgl9",
  sl.annotateFunction(function (_self, _aDictionary) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar6, 1n);
    let _j = _at_2(__SplVar6, 2n);
    return _hyphenMinusHyphenMinusHyphenMinus_2(
      _at_2(_aDictionary, _i),
      _at_2(_aDictionary, _j),
    );
  }, ["self", "aDictionary"]),
], [
  ["size"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkyTAoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 2n;
  }, ["unused"]),
]]);
_declareMethodList_3(["List"], "UndirectedEdge", [[
  ["Edge"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtpLCBqXSA9IHNlbGY7CgkJVW5kaXJlY3RlZEVkZ2UoaSwgaikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_self, 2n);
    let _i = _at_2(__SplVar7, 1n);
    let _j = _at_2(__SplVar7, 2n);
    return _UndirectedEdge_2(_i, _j);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "UndirectedEdge", [[
  ["UndirectedEdge", "hyphenMinusHyphenMinusHyphenMinus"],
  ["self", "anInteger"],
  "eyA6c2VsZiBJbnRlZ2VyIDphbkludGVnZXIgSW50ZWdlciB8CgkJdW5jaGVja2VkVW5kaXJlY3RlZEVkZ2UoCgkJCVtzZWxmLCBhbkludGVnZXJdLnNvcnQhCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    _self = _Integer_1(_self);
    _anInteger = _Integer_1(_anInteger);
    return _uncheckedUndirectedEdge_1(_sortInPlace_1([_self, _anInteger]));
  }, ["self", "anInteger"]),
]]);
