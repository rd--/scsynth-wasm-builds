_declareTrait_2("@Add", "Add");
_declareMethodList_3(["@Add"], "Add", [[
  ["addInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYudHlwZVJlc3BvbnNpYmlsaXR5KCdAQWRkPj5hZGQhJykKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Add>>add!");
  }, ["self", "anObject"]),
], [
  ["addAllInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmRvIHsgOmVhY2ggfAoJCQlzZWxmLmFkZCEoZWFjaCkKCQl9OwoJCWFDb2xsZWN0aW9uCgl9",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    _do_2(
      _aCollection,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_self, _each);
      }, ["each"]),
    );
    return _aCollection;
  }, ["self", "aCollection"]),
], [
  ["addAllIfNotPresentInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmRvIHsgOmVhY2ggfAoJCQlzZWxmLmFkZElmTm90UHJlc2VudCEoZWFjaCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _do_2(
      _aCollection,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addIfNotPresentInPlace_2(_self, _each);
      }, ["each"]),
    );
  }, ["self", "aCollection"]),
], [
  ["addIfNotPresentInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5jbHVkZXMoYW5PYmplY3QpLmlmRmFsc2UgewoJCQlzZWxmLmFkZCEoYW5PYmplY3QpCgkJfTsKCQlhbk9iamVjdAoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    _ifFalse_2(
      _includes_2(_self, _anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_self, _anObject);
      }, []),
    );
    return _anObject;
  }, ["self", "anObject"]),
], [
  ["addIfNotPresentByInPlace"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmluY2x1ZGVzQnkoYW5PYmplY3QsIGFGdW5jdGlvbi8yKS5pZkZhbHNlIHsKCQkJc2VsZi5hZGQhKGFuT2JqZWN0KQoJCX07CgkJYW5PYmplY3QKCX0=",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    _ifFalse_2(
      _includesBy_3(_self, _anObject, _aFunction_2),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_self, _anObject);
      }, []),
    );
    return _anObject;
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["addUtf8EncodedInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5hZGRBbGwhKGFTdHJpbmcudXRmOEJ5dGVBcnJheSkKCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _addAllInPlace_2(_self, _utf8ByteArray_1(_aString));
  }, ["self", "aString"]),
], [
  ["addWithOccurrencesInPlace"],
  ["self", "newObject", "anInteger"],
  "eyA6c2VsZiA6bmV3T2JqZWN0IDphbkludGVnZXIgfAoJCWFuSW50ZWdlci50aW1lc1JlcGVhdCB7CgkJCXNlbGYuYWRkIShuZXdPYmplY3QpCgkJfTsKCQluZXdPYmplY3QKCX0=",
  sl.annotateFunction(function (_self, _newObject, _anInteger) {
    /* Statements */
    _timesRepeat_2(
      _anInteger,
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_self, _newObject);
      }, []),
    );
    return _newObject;
  }, ["self", "newObject", "anInteger"]),
], [
  ["concatenation", "plusSignPlusSign"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWxldCBhbnN3ZXIgPSBzZWxmLmNvcHk7CgkJYW5zd2VyLmFkZEFsbCEoYUNvbGxlY3Rpb24uYXNzZXJ0SXNDb2xsZWN0aW9uKTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    let _answer = _copy_1(_self);
    _addAllInPlace_2(_answer, _assertIsCollection_1(_aCollection));
    return _answer;
  }, ["self", "aCollection"]),
], [
  ["copyWith"],
  ["self", "newElement"],
  "eyA6c2VsZiA6bmV3RWxlbWVudCB8CgkJbGV0IGFuc3dlciA9IHNlbGYuY29weTsKCQlhbnN3ZXIuYWRkIShuZXdFbGVtZW50KTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _newElement) {
    /* Statements */
    let _answer = _copy_1(_self);
    _addInPlace_2(_answer, _newElement);
    return _answer;
  }, ["self", "newElement"]),
], [
  ["extendInPlace"],
  ["self", "aNumber", "anObject"],
  "eyA6c2VsZiA6YU51bWJlciA6YW5PYmplY3QgfAoJCShhTnVtYmVyIC0gc2VsZi5zaXplKS50aW1lc1JlcGVhdCB7CgkJCXNlbGYuYWRkIShhbk9iamVjdCkKCQl9OwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self, _aNumber, _anObject) {
    /* Statements */
    _timesRepeat_2(
      _hyphenMinus_2(_aNumber, _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_self, _anObject);
      }, []),
    );
    return _self;
  }, ["self", "aNumber", "anObject"]),
], [
  ["fillFromWithInPlace"],
  ["self", "aCollection", "aFunction/1"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOmFGdW5jdGlvbi8xIHwKCQlhQ29sbGVjdGlvbi5kbyB7IDplYWNoIHwKCQkJc2VsZi5hZGQhKGFGdW5jdGlvbihlYWNoKSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aCollection, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aCollection, _aFunction_1",
    ); /* Statements */
    return _do_2(
      _aCollection,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_self, _aFunction_1(_each));
      }, ["each"]),
    );
  }, ["self", "aCollection", "aFunction/1"]),
], [
  ["ifAbsentAddInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5jbHVkZXMoYW5PYmplY3QpLmlmIHsKCQkJZmFsc2UKCQl9IHsKCQkJc2VsZi5hZGQhKGFuT2JqZWN0KTsKCQkJdHJ1ZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _includes_2(_self, _anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_self, _anObject);
        return true;
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["includeInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCS8qIHNlbGYudHlwZVJlc3BvbnNpYmlsaXR5KCdAQWRkPj5pbmNsdWRlIScpICovCgkJc2VsZi5hZGQhKGFuT2JqZWN0KQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _addInPlace_2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["includeAllInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmRvIHsgOmVhY2ggfAoJCQlzZWxmLmluY2x1ZGUhKGVhY2gpCgkJfTsKCQlhQ29sbGVjdGlvbgoJfQ==",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    _do_2(
      _aCollection,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includeInPlace_2(_self, _each);
      }, ["each"]),
    );
    return _aCollection;
  }, ["self", "aCollection"]),
], [
  ["intersperse"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLmRvU2VwYXJhdGVkQnkgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gpCgkJfSB7CgkJCWFuc3dlci5hZGQhKGFuT2JqZWN0KQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    let _answer = _new_1(_self);
    _doSeparatedBy_3(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_answer, _anObject);
      }, []),
    );
    return _answer;
  }, ["self", "anObject"]),
], [
  ["select"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oZWFjaCkuaWZUcnVlIHsKCQkJCWFuc3dlci5pbmNsdWRlIShlYWNoKQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _answer = _new_1(_self);
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _aFunction_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _includeInPlace_2(_answer, _each);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "aFunction/1"]),
], [
  ["selectThenCollect"],
  ["self", "selectFunction/1", "collectFunction/1"],
  "eyA6c2VsZiA6c2VsZWN0RnVuY3Rpb24vMSA6Y29sbGVjdEZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLnNlbGVjdFRoZW5EbyhzZWxlY3RGdW5jdGlvbi8xKSB7IDplYWNoIHwKCQkJYW5zd2VyLmFkZCEoY29sbGVjdEZ1bmN0aW9uKGVhY2gpKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _selectFunction_1, _collectFunction_1) {
    sl.splArityCheck(
      _selectFunction_1,
      1,
      "Function definition: _self, _selectFunction_1, _collectFunction_1",
    );
    sl.splArityCheck(
      _collectFunction_1,
      1,
      "Function definition: _self, _selectFunction_1, _collectFunction_1",
    ); /* Statements */
    let _answer = _new_1(_self);
    _selectThenDo_3(
      _self,
      _selectFunction_1,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _collectFunction_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["self", "selectFunction/1", "collectFunction/1"]),
], [
  ["union"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWxldCBhbnN3ZXIgPSBzZWxmLmNvcHk7CgkJYW5zd2VyLmluY2x1ZGVBbGwhKGFDb2xsZWN0aW9uKTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    let _answer = _copy_1(_self);
    _includeAllInPlace_2(_answer, _aCollection);
    return _answer;
  }, ["self", "aCollection"]),
]]);
