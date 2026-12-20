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
  function (_self) {
    let __SplVar1 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _from = _at_2(__SplVar1, 1n);
    let _to = _at_2(__SplVar1, 2n);
    return _hyphenMinusGreaterThanSign_2(_from, _to);
  },
], [
  ["DirectedEdge", "Edge", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["UndirectedEdge", "directedEdgeToUndirectedEdge"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtpLCBqXSA9IHNlbGYudmVydGV4TGlzdDsKCQlVbmRpcmVjdGVkRWRnZShpLCBqKQoJfQ==",
  function (_self) {
    let __SplVar2 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar2, 1n);
    let _j = _at_2(__SplVar2, 2n);
    return _UndirectedEdge_2(_i, _j);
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
  "eyA6c2VsZiA6aXNNaXhlZCB8CgkJbGV0IFtmcm9tLCB0b10gPSBzZWxmLnZlcnRleExpc3Q7CgkJJyUgLT4gJTsnLmZvcm1hdChbZnJvbSwgdG9dKQoJfQ==",
  function (_self, _isMixed) {
    let __SplVar3 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _from = _at_2(__SplVar3, 1n);
    let _to = _at_2(__SplVar3, 2n);
    return _format_2("% -> %;", [_from, _to]);
  },
], [
  ["head"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LmF0KDJMKQoJfQ==",
  function (_self) {
    return _at_2(_vertexList_1(_self), 2n);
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
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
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
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  function (_unused) {
    return false;
  },
], [
  ["matchesEdge"],
  ["self", "edge"],
  "eyA6c2VsZiA6ZWRnZSB8CgkJc2VsZiA9IGVkZ2UgfCB7CgkJCWVkZ2UuaXNVbmRpcmVjdGVkRWRnZS5pZiB7CgkJCQllZGdlLm1hdGNoZXNFZGdlKHNlbGYpCgkJCX0gewoJCQkJZmFsc2UKCQkJfQoJCX0KCX0=",
  function (_self, _edge) {
    return _verticalLine_2(_equalsSign_2(_self, _edge), function () {
      return _if_3(_isUndirectedEdge_1(_edge), function () {
        return _matchesEdge_2(_edge, _self);
      }, function () {
        return false;
      });
    });
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtpLCBqXSA9IHNlbGYudmVydGV4TGlzdDsKCQknJSAtLT4gJScuZm9ybWF0KFtpLnByaW50U3RyaW5nLCBqLnByaW50U3RyaW5nXSkKCX0=",
  function (_self) {
    let __SplVar5 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar5, 1n);
    let _j = _at_2(__SplVar5, 2n);
    return _format_2("% --> %", [_printString_1(_i), _printString_1(_j)]);
  },
], [
  ["rename"],
  ["self", "aDictionary"],
  "eyA6c2VsZiA6YURpY3Rpb25hcnkgfAoJCWxldCBbaSwgal0gPSBzZWxmLnZlcnRleExpc3Q7CgkJYURpY3Rpb25hcnlbaV0gLS0+IGFEaWN0aW9uYXJ5W2pdCgl9",
  function (_self, _aDictionary) {
    let __SplVar6 = _assertIsOfSize_2(_vertexList_1(_self), 2n);
    let _i = _at_2(__SplVar6, 1n);
    let _j = _at_2(__SplVar6, 2n);
    return _hyphenMinusHyphenMinusGreaterThanSign_2(
      _at_2(_aDictionary, _i),
      _at_2(_aDictionary, _j),
    );
  },
], [["size"], ["unused"], "eyA6dW51c2VkIHwKCQkyTAoJfQ==", function (_unused) {
  return 2n;
}], [
  ["tail"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LmF0KDFMKQoJfQ==",
  function (_self) {
    return _at_2(_vertexList_1(_self), 1n);
  },
]]);
_declareMethodList_3(["Association"], "DirectedEdge", [[
  ["Edge"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGlyZWN0ZWRFZGdlKHNlbGYua2V5LCBzZWxmLnZhbHVlKQoJfQ==",
  function (_self) {
    return _DirectedEdge_2(_key_1(_self), _value_1(_self));
  },
]]);
_declareMethodList_3(["Integer"], "DirectedEdge", [[
  ["DirectedEdge", "hyphenMinusHyphenMinusGreaterThanSign"],
  ["self", "anInteger"],
  "eyA6c2VsZiBJbnRlZ2VyIDphbkludGVnZXIgSW50ZWdlciB8CgkJdW5jaGVja2VkRGlyZWN0ZWRFZGdlKFtzZWxmLCBhbkludGVnZXJdKQoJfQ==",
  function (_self, _anInteger) {
    _self = _Integer_1(_self);
    _anInteger = _Integer_1(_anInteger);
    return _uncheckedDirectedEdge_1([_self, _anInteger]);
  },
]]);
