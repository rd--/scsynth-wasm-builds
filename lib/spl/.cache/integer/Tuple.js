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
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_collection_1(_self));
  }, ["self"]),
], [
  ["assertIsOfSize"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmNvbGxlY3Rpb24uYXNzZXJ0SXNPZlNpemUoYW5JbnRlZ2VyKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _assertIsOfSize_2(_collection_1(_self), _anInteger);
  }, ["self", "anInteger"]),
], [
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuY29sbGVjdGlvbi5hdChpbmRleCkKCX0=",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _at_2(_collection_1(_self), _index);
  }, ["self", "index"]),
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0xpdGVyYWwoY29uY2lzZVByaW50U3RyaW5nLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringLiteral_2(_self, _concisePrintString_1);
  }, ["self"]),
], [
  ["indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLmluZGljZXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _indices_1(_collection_1(_self));
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1R1cGxlICYgewoJCQlhRnVuY3Rpb24oc2VsZi5jb2xsZWN0aW9uLCBhbk9iamVjdC5jb2xsZWN0aW9uKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isTuple_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_2(_collection_1(_self), _collection_1(_anObject));
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uIDo9IHNlbGYuY29sbGVjdGlvbi5jb3B5Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collectionMutateInPlace_2(_self, _copy_1(_collection_1(_self)));
  }, ["self"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0xpdGVyYWwocHJpbnRTdHJpbmcvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringLiteral_2(_self, _printString_1);
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_collection_1(_self));
  }, ["self"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0xpdGVyYWwoc3RvcmVTdHJpbmcvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringLiteral_2(_self, _storeString_1);
  }, ["self"]),
], [
  ["storeStringLiteral"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCScoJyArKyBzZWxmLmNvbGxlY3Rpb24uY29sbGVjdChhRnVuY3Rpb24vMSkuY29tbWFTZXBhcmF0ZWQgKysgJyknCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _plusSignPlusSign_2(
      _plusSignPlusSign_2(
        "(",
        _commaSeparated_1(_collect_2(_collection_1(_self), _aFunction_1)),
      ),
      ")",
    );
  }, ["self", "aFunction/1"]),
]]);
_declareMethodList_3(["List"], "Tuple", [[
  ["Tuple"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkVHVwbGUoc2VsZi5jb3B5KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedTuple_1(_copy_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Tuple"], "Tuple", [[
  ["unitBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLmNvbGxlY3QodW5pdEJveC8xKS5wcm9kdWN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _product_1(_collect_2(_collection_1(_self), _unitBox_1));
  }, ["self"]),
], [
  ["unitStep"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLm5vbmVTYXRpc2Z5KGlzTmVnYXRpdmUvMSkuYm9vbGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boole_1(_noneSatisfy_2(_collection_1(_self), _isNegative_1));
  }, ["self"]),
], [
  ["unitTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0aW9uLmNvbGxlY3QodW5pdFRyaWFuZ2xlLzEpLnByb2R1Y3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _product_1(_collect_2(_collection_1(_self), _unitTriangle_1));
  }, ["self"]),
]]);
