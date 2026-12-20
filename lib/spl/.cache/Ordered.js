_declareTrait_2("@Ordered", "Ordered");
_declareMethodList_3(["@Ordered"], "Ordered", [[
  ["addInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYWRkTGFzdCEoYW5PYmplY3QpCgl9",
  function (_self, _anObject) {
    return _addLastInPlace_2(_self, _anObject);
  },
], [
  ["addAfterInPlace"],
  ["self", "newObject", "oldObject"],
  "eyA6c2VsZiA6bmV3T2JqZWN0IDpvbGRPYmplY3QgfAoJCWxldCBpbmRleCA9IHNlbGYuaW5kZXhPZihvbGRPYmplY3QpOwoJCXNlbGYuaW5zZXJ0QXQhKG5ld09iamVjdCwgaW5kZXggKyAxKQoJfQ==",
  function (_self, _newObject, _oldObject) {
    let _index = _indexOf_2(_self, _oldObject);
    return _insertAtInPlace_3(_self, _newObject, _plusSign_2(_index, 1n));
  },
], [
  ["addAfterIndexInPlace"],
  ["self", "newObject", "index"],
  "eyA6c2VsZiA6bmV3T2JqZWN0IDppbmRleCB8CgkJaW5kZXguaXNCZXR3ZWVuKDAsIHNlbGYuc2l6ZSkuaWYgewoJCQlzZWxmLmluc2VydEF0IShuZXdPYmplY3QsIGluZGV4ICsgMSk7CgkJCW5ld09iamVjdAoJCX0gewoJCQlzZWxmLmVycm9ySW52YWxpZEluZGV4KCdhZGRBZnRlckluZGV4IScsIGluZGV4KQoJCX0KCX0=",
  function (_self, _newObject, _index) {
    return _if_3(_isBetween_3(_index, 0n, _size_1(_self)), function () {
      _insertAtInPlace_3(_self, _newObject, _plusSign_2(_index, 1n));
      return _newObject;
    }, function () {
      return _errorInvalidIndex_3(_self, "addAfterIndex!", _index);
    });
  },
], [
  ["addAllFirstInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuYWRkTGlzdEZpcnN0ISgKCQkJTGlzdChhQ29sbGVjdGlvbikKCQkpCgl9",
  function (_self, _aCollection) {
    return _addListFirstInPlace_2(_self, _List_1(_aCollection));
  },
], [
  ["addAllLastInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuYWRkTGlzdExhc3QhKAoJCQlMaXN0KGFDb2xsZWN0aW9uKQoJCSkKCX0=",
  function (_self, _aCollection) {
    return _addListLastInPlace_2(_self, _List_1(_aCollection));
  },
], [
  ["addBeforeInPlace"],
  ["self", "newObject", "oldObject"],
  "eyA6c2VsZiA6bmV3T2JqZWN0IDpvbGRPYmplY3QgfAoJCWxldCBpbmRleCA9IHNlbGYuaW5kZXhPZihvbGRPYmplY3QpOwoJCXNlbGYuaW5zZXJ0QXQhKG5ld09iamVjdCwgaW5kZXgpCgl9",
  function (_self, _newObject, _oldObject) {
    let _index = _indexOf_2(_self, _oldObject);
    return _insertAtInPlace_3(_self, _newObject, _index);
  },
], [
  ["addBeforeIndexInPlace"],
  ["self", "newObject", "index"],
  "eyA6c2VsZiA6bmV3T2JqZWN0IDppbmRleCB8CgkJaW5kZXguaXNCZXR3ZWVuKDEsIHNlbGYuc2l6ZSArIDEpLmlmIHsKCQkJc2VsZi5pbnNlcnRBdCEobmV3T2JqZWN0LCBpbmRleCk7CgkJCW5ld09iamVjdAoJCX0gewoJCQlzZWxmLmVycm9ySW52YWxpZEluZGV4KCdhZGRCZWZvcmVJbmRleCcsIGluZGV4KQoJCX0KCX0=",
  function (_self, _newObject, _index) {
    return _if_3(
      _isBetween_3(_index, 1n, _plusSign_2(_size_1(_self), 1n)),
      function () {
        _insertAtInPlace_3(_self, _newObject, _index);
        return _newObject;
      },
      function () {
        return _errorInvalidIndex_3(_self, "addBeforeIndex", _index);
      },
    );
  },
], [
  ["removeIfAbsentInPlace"],
  ["self", "oldObject", "anExceptionFunction/0"],
  "eyA6c2VsZiA6b2xkT2JqZWN0IDphbkV4Y2VwdGlvbkZ1bmN0aW9uLzAgfAoJCWxldCBpbmRleCA9IHNlbGYuaW5kZXhPZihvbGRPYmplY3QpOwoJCShpbmRleCA9IDApLmlmIHsKCQkJYW5FeGNlcHRpb25GdW5jdGlvbigpCgkJfSB7CgkJCXNlbGYucmVtb3ZlQXQhKGluZGV4KQoJCX0KCX0=",
  function (_self, _oldObject, _anExceptionFunction_0) {
    sl.splArityCheck(
      _anExceptionFunction_0,
      0,
      "Function definition: _self, _oldObject, _anExceptionFunction_0",
    );

    let _index = _indexOf_2(_self, _oldObject);
    return _if_3(_equalsSign_2(_index, 0n), function () {
      return _anExceptionFunction_0();
    }, function () {
      return _removeAtInPlace_2(_self, _index);
    });
  },
]]);
