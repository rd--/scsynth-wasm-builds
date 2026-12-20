/*  Requires: List  */

_declareType_6(
  "Tuple",
  false,
  "Tuple",
  ["@Object", "@Copy", "@Store", "@Equal"],
  ["collection"],
  "List",
);
_declareMethodList_3(["Tuple"], "Tuple", [[
  ["List", "tupleToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLmNvcHkKCX0=",
  function (_self) {
    return _copy_1(_collection_1(_self));
  },
], [
  ["assertIsOfSize"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmNvbGxlY3Rpb24uYXNzZXJ0SXNPZlNpemUoYW5JbnRlZ2VyKQoJfQ==",
  function (_self, _anInteger) {
    return _assertIsOfSize_2(_collection_1(_self), _anInteger);
  },
], [
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuY29sbGVjdGlvbi5hdChpbmRleCkKCX0=",
  function (_self, _index) {
    return _at_2(_collection_1(_self), _index);
  },
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0xpdGVyYWwoY29uY2lzZVByaW50U3RyaW5nLzEpCgl9",
  function (_self) {
    return _storeStringLiteral_2(_self, _concisePrintString_1);
  },
], [
  ["indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLmluZGljZXMKCX0=",
  function (_self) {
    return _indices_1(_collection_1(_self));
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1R1cGxlICYgewoJCQlhRnVuY3Rpb24oc2VsZi5jb2xsZWN0aW9uLCBhbk9iamVjdC5jb2xsZWN0aW9uKQoJCX0KCX0=",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _ampersand_2(_isTuple_1(_anObject), function () {
      return _aFunction_2(_collection_1(_self), _collection_1(_anObject));
    });
  },
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uIDo9IHNlbGYuY29sbGVjdGlvbi5jb3B5Cgl9",
  function (_self) {
    return _collectionMutateInPlace_2(_self, _copy_1(_collection_1(_self)));
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0xpdGVyYWwocHJpbnRTdHJpbmcvMSkKCX0=",
  function (_self) {
    return _storeStringLiteral_2(_self, _printString_1);
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLnNpemUKCX0=",
  function (_self) {
    return _size_1(_collection_1(_self));
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0xpdGVyYWwoc3RvcmVTdHJpbmcvMSkKCX0=",
  function (_self) {
    return _storeStringLiteral_2(_self, _storeString_1);
  },
], [
  ["storeStringLiteral"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCScoJyArKyBzZWxmLmNvbGxlY3Rpb24uY29sbGVjdChhRnVuY3Rpb24vMSkuY29tbWFTZXBhcmF0ZWQgKysgJyknCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _plusSignPlusSign_2(
      _plusSignPlusSign_2(
        "(",
        _commaSeparated_1(_collect_2(_collection_1(_self), _aFunction_1)),
      ),
      ")",
    );
  },
]]);
_declareMethodList_3(["List"], "Tuple", [[
  ["Tuple"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkVHVwbGUoc2VsZi5jb3B5KQoJfQ==",
  function (_self) {
    return _uncheckedTuple_1(_copy_1(_self));
  },
]]);
_declareMethodList_3(["Tuple"], "Tuple", [[
  ["unitBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLmNvbGxlY3QodW5pdEJveC8xKS5wcm9kdWN0Cgl9",
  function (_self) {
    return _product_1(_collect_2(_collection_1(_self), _unitBox_1));
  },
], [
  ["unitStep"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLm5vbmVTYXRpc2Z5KGlzTmVnYXRpdmUvMSkuYm9vbGUKCX0=",
  function (_self) {
    return _boole_1(_noneSatisfy_2(_collection_1(_self), _isNegative_1));
  },
], [
  ["unitTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLmNvbGxlY3QodW5pdFRyaWFuZ2xlLzEpLnByb2R1Y3QKCX0=",
  function (_self) {
    return _product_1(_collect_2(_collection_1(_self), _unitTriangle_1));
  },
]]);
