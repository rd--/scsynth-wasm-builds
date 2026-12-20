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
  function (_self) {
    let __SplVar1 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar1, 1n);
    let _j = _at_2(__SplVar1, 2n);
    return _DirectedEdge_2(_i, _j);
  },
], [
  ["List", "undirectedEdgeToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0Cgl9",
  function (_self) {
    return _vertexList_1(_self);
  },
], [
  ["UndirectedEdge", "Edge", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYudmVydGV4TGlzdC5hdChpbmRleCkKCX0=",
  function (_self, _index) {
    return _at_2(_vertexList_1(_self), _index);
  },
], [
  ["compare"],
  ["self", "anEdge"],
  "eyA6c2VsZiA6YW5FZGdlIHwKCQljb21wYXJlT24oc2VsZiwgYW5FZGdlLCB2ZXJ0ZXhMaXN0LzEpCgl9",
  function (_self, _anEdge) {
    return _compareOn_3(_self, _anEdge, _vertexList_1);
  },
], [
  ["forDot"],
  ["self", "isMixed"],
  "eyA6c2VsZiA6aXNNaXhlZCB8CgkJbGV0IFtpLCBqXSA9IHNlbGYudmVydGV4TGlzdDsKCQlpc01peGVkLmlmIHsKCQkJJyUgLT4gJSBbZGlyPW5vbmVdOycuZm9ybWF0KFtpLCBqXSkKCQl9IHsKCQkJJyUgLS0gJTsnLmZvcm1hdChbaSwgal0pCgkJfQoJfQ==",
  function (_self, _isMixed) {
    let __SplVar2 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar2, 1n);
    let _j = _at_2(__SplVar2, 2n);
    return _if_3(_isMixed, function () {
      return _format_2("% -> % [dir=none];", [_i, _j]);
    }, function () {
      return _format_2("% -- %;", [_i, _j]);
    });
  },
], [
  ["hasCommonVertex"],
  ["self", "anEdge"],
  "eyA6c2VsZiA6YW5FZGdlIHwKCQlsZXQgW2ksIGpdID0gYW5FZGdlLnZlcnRleExpc3Q7CgkJc2VsZi52ZXJ0ZXhMaXN0LmluY2x1ZGVzKGkpIHwgewoJCQlzZWxmLnZlcnRleExpc3QuaW5jbHVkZXMoaikKCQl9Cgl9",
  function (_self, _anEdge) {
    let __SplVar3 = _assertIsOfSize_2(_vertexList_1(_anEdge), 2n);
    let _i = _at_2(__SplVar3, 1n);
    let _j = _at_2(__SplVar3, 2n);
    return _verticalLine_2(_includes_2(_vertexList_1(_self), _i), function () {
      return _includes_2(_vertexList_1(_self), _j);
    });
  },
], [
  ["includes"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlzZWxmLnZlcnRleExpc3QuaW5jbHVkZXModmVydGV4KQoJfQ==",
  function (_self, _vertex) {
    return _includes_2(_vertexList_1(_self), _vertex);
  },
], [
  ["indices"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlbMUwsIDJMXQoJfQ==",
  function (_unused) {
    return [1n, 2n];
  },
], [
  ["isDirected"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  function (_unused) {
    return false;
  },
], [["isEdge"], ["unused"], "eyA6dW51c2VkIHwKCQl0cnVlCgl9", function (_unused) {
  return true;
}], [
  ["isSelfLoop"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtpLCBqXSA9IHNlbGYudmVydGV4TGlzdDsKCQlpID0gagoJfQ==",
  function (_self) {
    let __SplVar4 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar4, 1n);
    let _j = _at_2(__SplVar4, 2n);
    return _equalsSign_2(_i, _j);
  },
], [
  ["isUndirected"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["matchesEdge"],
  ["self", "edge"],
  "eyA6c2VsZiA6ZWRnZSB8CgkJc2VsZi52ZXJ0ZXhMaXN0ID0gZWRnZS52ZXJ0ZXhMaXN0LnNvcnQKCX0=",
  function (_self, _edge) {
    return _equalsSign_2(_vertexList_1(_self), _sort_1(_vertexList_1(_edge)));
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtpLCBqXSA9IHNlbGYudmVydGV4TGlzdDsKCQknJSAtLS0gJScuZm9ybWF0KFtpLnByaW50U3RyaW5nLCBqLnByaW50U3RyaW5nXSkKCX0=",
  function (_self) {
    let __SplVar5 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar5, 1n);
    let _j = _at_2(__SplVar5, 2n);
    return _format_2("% --- %", [_printString_1(_i), _printString_1(_j)]);
  },
], [
  ["rename"],
  ["self", "aDictionary"],
  "eyA6c2VsZiA6YURpY3Rpb25hcnkgfAoJCWxldCBbaSwgal0gPSBzZWxmLnZlcnRleExpc3Q7CgkJYURpY3Rpb25hcnlbaV0gLS0tIGFEaWN0aW9uYXJ5W2pdCgl9",
  function (_self, _aDictionary) {
    let __SplVar6 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar6, 1n);
    let _j = _at_2(__SplVar6, 2n);
    return _hyphenMinusHyphenMinusHyphenMinus_2(
      _at_2(_aDictionary, _i),
      _at_2(_aDictionary, _j),
    );
  },
], [["size"], ["unused"], "eyA6dW51c2VkIHwKCQkyTAoJfQ==", function (_unused) {
  return 2n;
}]]);
_declareMethodList_3(["List"], "UndirectedEdge", [[
  ["Edge"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtpLCBqXSA9IHNlbGY7CgkJVW5kaXJlY3RlZEVkZ2UoaSwgaikKCX0=",
  function (_self) {
    let __SplVar7 = _assertIsOfSize_2(_self, 2n);
    let _i = _at_2(__SplVar7, 1n);
    let _j = _at_2(__SplVar7, 2n);
    return _UndirectedEdge_2(_i, _j);
  },
]]);
_declareMethodList_3(["Integer"], "UndirectedEdge", [[
  ["UndirectedEdge", "hyphenMinusHyphenMinusHyphenMinus"],
  ["self", "anInteger"],
  "eyA6c2VsZiBJbnRlZ2VyIDphbkludGVnZXIgSW50ZWdlciB8CgkJdW5jaGVja2VkVW5kaXJlY3RlZEVkZ2UoCgkJCVtzZWxmLCBhbkludGVnZXJdLnNvcnQhCgkJKQoJfQ==",
  function (_self, _anInteger) {
    _self = _Integer_1(_self);
    _anInteger = _Integer_1(_anInteger);
    return _uncheckedUndirectedEdge_1(_sortInPlace_1([_self, _anInteger]));
  },
]]);
