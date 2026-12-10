_declareTrait_2("@Ordered", "Ordered");
_declareMethodList_3(["@Ordered"], "Ordered", [[
  ["addInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYWRkTGFzdCEoYW5PYmplY3QpCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _addLastInPlace_2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["addAfterInPlace"],
  ["self", "newObject", "oldObject"],
  "eyA6c2VsZiA6bmV3T2JqZWN0IDpvbGRPYmplY3QgfAoJCWxldCBpbmRleCA9IHNlbGYuaW5kZXhPZihvbGRPYmplY3QpOwoJCXNlbGYuaW5zZXJ0QXQhKG5ld09iamVjdCwgaW5kZXggKyAxKQoJfQ==",
  sl.annotateFunction(function (_self, _newObject, _oldObject) {
    /* Statements */
    let _index = _indexOf_2(_self, _oldObject);
    return _insertAtInPlace_3(_self, _newObject, _plusSign_2(_index, 1n));
  }, ["self", "newObject", "oldObject"]),
], [
  ["addAfterIndexInPlace"],
  ["self", "newObject", "index"],
  "eyA6c2VsZiA6bmV3T2JqZWN0IDppbmRleCB8CgkJaW5kZXguaXNCZXR3ZWVuKDAsIHNlbGYuc2l6ZSkuaWYgewoJCQlzZWxmLmluc2VydEF0IShuZXdPYmplY3QsIGluZGV4ICsgMSk7CgkJCW5ld09iamVjdAoJCX0gewoJCQlzZWxmLmVycm9ySW52YWxpZEluZGV4KCdhZGRBZnRlckluZGV4IScsIGluZGV4KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _newObject, _index) {
    /* Statements */
    return _if_3(
      _isBetween_3(_index, 0n, _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        _insertAtInPlace_3(_self, _newObject, _plusSign_2(_index, 1n));
        return _newObject;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _errorInvalidIndex_3(_self, "addAfterIndex!", _index);
      }, []),
    );
  }, ["self", "newObject", "index"]),
], [
  ["addAllFirstInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuYWRkTGlzdEZpcnN0ISgKCQkJTGlzdChhQ29sbGVjdGlvbikKCQkpCgl9",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _addListFirstInPlace_2(_self, _List_1(_aCollection));
  }, ["self", "aCollection"]),
], [
  ["addAllLastInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuYWRkTGlzdExhc3QhKAoJCQlMaXN0KGFDb2xsZWN0aW9uKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _addListLastInPlace_2(_self, _List_1(_aCollection));
  }, ["self", "aCollection"]),
], [
  ["addBeforeInPlace"],
  ["self", "newObject", "oldObject"],
  "eyA6c2VsZiA6bmV3T2JqZWN0IDpvbGRPYmplY3QgfAoJCWxldCBpbmRleCA9IHNlbGYuaW5kZXhPZihvbGRPYmplY3QpOwoJCXNlbGYuaW5zZXJ0QXQhKG5ld09iamVjdCwgaW5kZXgpCgl9",
  sl.annotateFunction(function (_self, _newObject, _oldObject) {
    /* Statements */
    let _index = _indexOf_2(_self, _oldObject);
    return _insertAtInPlace_3(_self, _newObject, _index);
  }, ["self", "newObject", "oldObject"]),
], [
  ["addBeforeIndexInPlace"],
  ["self", "newObject", "index"],
  "eyA6c2VsZiA6bmV3T2JqZWN0IDppbmRleCB8CgkJaW5kZXguaXNCZXR3ZWVuKDEsIHNlbGYuc2l6ZSArIDEpLmlmIHsKCQkJc2VsZi5pbnNlcnRBdCEobmV3T2JqZWN0LCBpbmRleCk7CgkJCW5ld09iamVjdAoJCX0gewoJCQlzZWxmLmVycm9ySW52YWxpZEluZGV4KCdhZGRCZWZvcmVJbmRleCcsIGluZGV4KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _newObject, _index) {
    /* Statements */
    return _if_3(
      _isBetween_3(_index, 1n, _plusSign_2(_size_1(_self), 1n)),
      sl.annotateFunction(function () {
        /* Statements */
        _insertAtInPlace_3(_self, _newObject, _index);
        return _newObject;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _errorInvalidIndex_3(_self, "addBeforeIndex", _index);
      }, []),
    );
  }, ["self", "newObject", "index"]),
], [
  ["removeIfAbsentInPlace"],
  ["self", "oldObject", "anExceptionFunction/0"],
  "eyA6c2VsZiA6b2xkT2JqZWN0IDphbkV4Y2VwdGlvbkZ1bmN0aW9uLzAgfAoJCWxldCBpbmRleCA9IHNlbGYuaW5kZXhPZihvbGRPYmplY3QpOwoJCShpbmRleCA9IDApLmlmIHsKCQkJYW5FeGNlcHRpb25GdW5jdGlvbigpCgkJfSB7CgkJCXNlbGYucmVtb3ZlQXQhKGluZGV4KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _oldObject, _anExceptionFunction_0) {
    sl.splArityCheck(
      _anExceptionFunction_0,
      0,
      "Function definition: _self, _oldObject, _anExceptionFunction_0",
    ); /* Statements */
    let _index = _indexOf_2(_self, _oldObject);
    return _if_3(
      _equalsSign_2(_index, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _anExceptionFunction_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _removeAtInPlace_2(_self, _index);
      }, []),
    );
  }, ["self", "oldObject", "anExceptionFunction/0"]),
]]);
