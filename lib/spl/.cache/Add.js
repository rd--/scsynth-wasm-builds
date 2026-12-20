_declareTrait_2("@Add", "Add");
_declareMethodList_3(["@Add"], "Add", [[
  ["addInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYudHlwZVJlc3BvbnNpYmlsaXR5KCdAQWRkPj5hZGQhJykKCX0=",
  function (_self, _anObject) {
    return _typeResponsibility_2(_self, "@Add>>add!");
  },
], [
  ["addAllInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmRvIHsgOmVhY2ggfAoJCQlzZWxmLmFkZCEoZWFjaCkKCQl9OwoJCWFDb2xsZWN0aW9uCgl9",
  function (_self, _aCollection) {
    _do_2(_aCollection, function (_each) {
      return _addInPlace_2(_self, _each);
    });
    return _aCollection;
  },
], [
  ["addAllIfNotPresentInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmRvIHsgOmVhY2ggfAoJCQlzZWxmLmFkZElmTm90UHJlc2VudCEoZWFjaCkKCQl9Cgl9",
  function (_self, _aCollection) {
    return _do_2(_aCollection, function (_each) {
      return _addIfNotPresentInPlace_2(_self, _each);
    });
  },
], [
  ["addIfNotPresentInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5jbHVkZXMoYW5PYmplY3QpLmlmRmFsc2UgewoJCQlzZWxmLmFkZCEoYW5PYmplY3QpCgkJfTsKCQlhbk9iamVjdAoJfQ==",
  function (_self, _anObject) {
    _ifFalse_2(_includes_2(_self, _anObject), function () {
      return _addInPlace_2(_self, _anObject);
    });
    return _anObject;
  },
], [
  ["addIfNotPresentByInPlace"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmluY2x1ZGVzQnkoYW5PYmplY3QsIGFGdW5jdGlvbi8yKS5pZkZhbHNlIHsKCQkJc2VsZi5hZGQhKGFuT2JqZWN0KQoJCX07CgkJYW5PYmplY3QKCX0=",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    _ifFalse_2(_includesBy_3(_self, _anObject, _aFunction_2), function () {
      return _addInPlace_2(_self, _anObject);
    });
    return _anObject;
  },
], [
  ["addUtf8EncodedInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5hZGRBbGwhKGFTdHJpbmcudXRmOEJ5dGVBcnJheSkKCX0=",
  function (_self, _aString) {
    return _addAllInPlace_2(_self, _utf8ByteArray_1(_aString));
  },
], [
  ["addWithOccurrencesInPlace"],
  ["self", "newObject", "anInteger"],
  "eyA6c2VsZiA6bmV3T2JqZWN0IDphbkludGVnZXIgfAoJCWFuSW50ZWdlci50aW1lc1JlcGVhdCB7CgkJCXNlbGYuYWRkIShuZXdPYmplY3QpCgkJfTsKCQluZXdPYmplY3QKCX0=",
  function (_self, _newObject, _anInteger) {
    _timesRepeat_2(_anInteger, function () {
      return _addInPlace_2(_self, _newObject);
    });
    return _newObject;
  },
], [
  ["concatenation", "plusSignPlusSign"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWxldCBhbnN3ZXIgPSBzZWxmLmNvcHk7CgkJYW5zd2VyLmFkZEFsbCEoYUNvbGxlY3Rpb24uYXNzZXJ0SXNDb2xsZWN0aW9uKTsKCQlhbnN3ZXIKCX0=",
  function (_self, _aCollection) {
    let _answer = _copy_1(_self);
    _addAllInPlace_2(_answer, _assertIsCollection_1(_aCollection));
    return _answer;
  },
], [
  ["copyWith"],
  ["self", "newElement"],
  "eyA6c2VsZiA6bmV3RWxlbWVudCB8CgkJbGV0IGFuc3dlciA9IHNlbGYuY29weTsKCQlhbnN3ZXIuYWRkIShuZXdFbGVtZW50KTsKCQlhbnN3ZXIKCX0=",
  function (_self, _newElement) {
    let _answer = _copy_1(_self);
    _addInPlace_2(_answer, _newElement);
    return _answer;
  },
], [
  ["extendInPlace"],
  ["self", "aNumber", "anObject"],
  "eyA6c2VsZiA6YU51bWJlciA6YW5PYmplY3QgfAoJCShhTnVtYmVyIC0gc2VsZi5zaXplKS50aW1lc1JlcGVhdCB7CgkJCXNlbGYuYWRkIShhbk9iamVjdCkKCQl9OwoJCXNlbGYKCX0=",
  function (_self, _aNumber, _anObject) {
    _timesRepeat_2(_hyphenMinus_2(_aNumber, _size_1(_self)), function () {
      return _addInPlace_2(_self, _anObject);
    });
    return _self;
  },
], [
  ["fillFromWithInPlace"],
  ["self", "aCollection", "aFunction/1"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOmFGdW5jdGlvbi8xIHwKCQlhQ29sbGVjdGlvbi5kbyB7IDplYWNoIHwKCQkJc2VsZi5hZGQhKGFGdW5jdGlvbihlYWNoKSkKCQl9Cgl9",
  function (_self, _aCollection, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aCollection, _aFunction_1",
    );

    return _do_2(_aCollection, function (_each) {
      return _addInPlace_2(_self, _aFunction_1(_each));
    });
  },
], [
  ["ifAbsentAddInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5jbHVkZXMoYW5PYmplY3QpLmlmIHsKCQkJZmFsc2UKCQl9IHsKCQkJc2VsZi5hZGQhKGFuT2JqZWN0KTsKCQkJdHJ1ZQoJCX0KCX0=",
  function (_self, _anObject) {
    return _if_3(_includes_2(_self, _anObject), function () {
      return false;
    }, function () {
      _addInPlace_2(_self, _anObject);
      return true;
    });
  },
], [
  ["includeInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCS8qIHNlbGYudHlwZVJlc3BvbnNpYmlsaXR5KCdAQWRkPj5pbmNsdWRlIScpICovCgkJc2VsZi5hZGQhKGFuT2JqZWN0KQoJfQ==",
  function (_self, _anObject) {
    return _addInPlace_2(_self, _anObject);
  },
], [
  ["includeAllInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmRvIHsgOmVhY2ggfAoJCQlzZWxmLmluY2x1ZGUhKGVhY2gpCgkJfTsKCQlhQ29sbGVjdGlvbgoJfQ==",
  function (_self, _aCollection) {
    _do_2(_aCollection, function (_each) {
      return _includeInPlace_2(_self, _each);
    });
    return _aCollection;
  },
], [
  ["intersperse"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLmRvU2VwYXJhdGVkQnkgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gpCgkJfSB7CgkJCWFuc3dlci5hZGQhKGFuT2JqZWN0KQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _anObject) {
    let _answer = _new_1(_self);
    _doSeparatedBy_3(_self, function (_each) {
      return _addInPlace_2(_answer, _each);
    }, function () {
      return _addInPlace_2(_answer, _anObject);
    });
    return _answer;
  },
], [
  ["select"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oZWFjaCkuaWZUcnVlIHsKCQkJCWFuc3dlci5pbmNsdWRlIShlYWNoKQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _answer = _new_1(_self);
    _do_2(_self, function (_each) {
      return _ifTrue_2(_aFunction_1(_each), function () {
        return _includeInPlace_2(_answer, _each);
      });
    });
    return _answer;
  },
], [
  ["selectThenCollect"],
  ["self", "selectFunction/1", "collectFunction/1"],
  "eyA6c2VsZiA6c2VsZWN0RnVuY3Rpb24vMSA6Y29sbGVjdEZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLnNlbGVjdFRoZW5EbyhzZWxlY3RGdW5jdGlvbi8xKSB7IDplYWNoIHwKCQkJYW5zd2VyLmFkZCEoY29sbGVjdEZ1bmN0aW9uKGVhY2gpKQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _selectFunction_1, _collectFunction_1) {
    sl.splArityCheck(
      _selectFunction_1,
      1,
      "Function definition: _self, _selectFunction_1, _collectFunction_1",
    );
    sl.splArityCheck(
      _collectFunction_1,
      1,
      "Function definition: _self, _selectFunction_1, _collectFunction_1",
    );

    let _answer = _new_1(_self);
    _selectThenDo_3(_self, _selectFunction_1, function (_each) {
      return _addInPlace_2(_answer, _collectFunction_1(_each));
    });
    return _answer;
  },
], [
  ["union"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWxldCBhbnN3ZXIgPSBzZWxmLmNvcHk7CgkJYW5zd2VyLmluY2x1ZGVBbGwhKGFDb2xsZWN0aW9uKTsKCQlhbnN3ZXIKCX0=",
  function (_self, _aCollection) {
    let _answer = _copy_1(_self);
    _includeAllInPlace_2(_answer, _aCollection);
    return _answer;
  },
]]);
