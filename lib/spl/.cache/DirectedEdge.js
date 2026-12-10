_declareType_6(
  "DirectedEdge",
  false,
  "DirectedEdge",
  ["@Object", "@Store", "@Equal", "@Compare", "@At", "@Indices"],
  ["vertexList"],
  "List",
);
_declareMethodList_3(["DirectedEdge"], "DirectedEdge", [[
  ["Association", "directedEdgeToAssociation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtmcm9tLCB0b10gPSBzZWxmLnZlcnRleExpc3Q7CgkJZnJvbSAtPiB0bwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _from = _at_2(__SplVar1, 1n);
    let _to = _at_2(__SplVar1, 2n);
    return _hyphenMinusGreaterThanSign_2(_from, _to);
  }, ["self"]),
], [
  ["DirectedEdge", "Edge", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["UndirectedEdge", "directedEdgeToUndirectedEdge"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtpLCBqXSA9IHNlbGYudmVydGV4TGlzdDsKCQlVbmRpcmVjdGVkRWRnZShpLCBqKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar2, 1n);
    let _j = _at_2(__SplVar2, 2n);
    return _UndirectedEdge_2(_i, _j);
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
  "eyA6c2VsZiA6aXNNaXhlZCB8CgkJbGV0IFtmcm9tLCB0b10gPSBzZWxmLnZlcnRleExpc3Q7CgkJJyUgLT4gJTsnLmZvcm1hdChbZnJvbSwgdG9dKQoJfQ==",
  sl.annotateFunction(function (_self, _isMixed) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _from = _at_2(__SplVar3, 1n);
    let _to = _at_2(__SplVar3, 2n);
    return _format_2("% -> %;", [_from, _to]);
  }, ["self", "isMixed"]),
], [
  ["head"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LmF0KDJMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_vertexList_1(_self), 2n);
  }, ["self"]),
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
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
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
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
], [
  ["matchesEdge"],
  ["self", "edge"],
  "eyA6c2VsZiA6ZWRnZSB8CgkJc2VsZiA9IGVkZ2UgfCB7CgkJCWVkZ2UuaXNVbmRpcmVjdGVkRWRnZS5pZiB7CgkJCQllZGdlLm1hdGNoZXNFZGdlKHNlbGYpCgkJCX0gewoJCQkJZmFsc2UKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _edge) {
    /* Statements */
    return _verticalLine_2(
      _equalsSign_2(_self, _edge),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isUndirectedEdge_1(_edge),
          sl.annotateFunction(function () {
            /* Statements */
            return _matchesEdge_2(_edge, _self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return false;
          }, []),
        );
      }, []),
    );
  }, ["self", "edge"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtpLCBqXSA9IHNlbGYudmVydGV4TGlzdDsKCQknJSAtLT4gJScuZm9ybWF0KFtpLnByaW50U3RyaW5nLCBqLnByaW50U3RyaW5nXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar5, 1n);
    let _j = _at_2(__SplVar5, 2n);
    return _format_2("% --> %", [_printString_1(_i), _printString_1(_j)]);
  }, ["self"]),
], [
  ["rename"],
  ["self", "aDictionary"],
  "eyA6c2VsZiA6YURpY3Rpb25hcnkgfAoJCWxldCBbaSwgal0gPSBzZWxmLnZlcnRleExpc3Q7CgkJYURpY3Rpb25hcnlbaV0gLS0+IGFEaWN0aW9uYXJ5W2pdCgl9",
  sl.annotateFunction(function (_self, _aDictionary) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar6, 1n);
    let _j = _at_2(__SplVar6, 2n);
    return _hyphenMinusHyphenMinusGreaterThanSign_2(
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
], [
  ["tail"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LmF0KDFMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_vertexList_1(_self), 1n);
  }, ["self"]),
]]);
_declareMethodList_3(["Association"], "DirectedEdge", [[
  ["Edge"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGlyZWN0ZWRFZGdlKHNlbGYua2V5LCBzZWxmLnZhbHVlKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _DirectedEdge_2(_key_1(_self), _value_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "DirectedEdge", [[
  ["DirectedEdge", "hyphenMinusHyphenMinusGreaterThanSign"],
  ["self", "anInteger"],
  "eyA6c2VsZiBJbnRlZ2VyIDphbkludGVnZXIgSW50ZWdlciB8CgkJdW5jaGVja2VkRGlyZWN0ZWRFZGdlKFtzZWxmLCBhbkludGVnZXJdKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    _self = _Integer_1(_self);
    _anInteger = _Integer_1(_anInteger);
    return _uncheckedDirectedEdge_1([_self, _anInteger]);
  }, ["self", "anInteger"]),
]]);
