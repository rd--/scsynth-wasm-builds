_declareTrait_2("@At", "At");
_declareMethodList_3(["@At"], "At", [[
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuYXRJZkFic2VudChpbmRleCkgewoJCQlzZWxmLmVycm9ySW52YWxpZEluZGV4KCdhdCcsIGluZGV4KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _atIfAbsent_3(
      _self,
      _index,
      sl.annotateFunction(function () {
        /* Statements */
        return _errorInvalidIndex_3(_self, "at", _index);
      }, []),
    );
  }, ["self", "index"]),
], [
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCXNlbGYudHlwZVJlc3BvbnNpYmlsaXR5KCdAQXQ+PmF0SWZBYnNlbnQnKQoJfQ==",
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    ); /* Statements */
    return _typeResponsibility_2(_self, "@At>>atIfAbsent");
  }, ["self", "index", "ifAbsent/0"]),
], [
  ["atIfPresent"],
  ["self", "index", "ifPresent/1"],
  "eyA6c2VsZiA6aW5kZXggOmlmUHJlc2VudC8xIHwKCQlzZWxmLmF0SWZQcmVzZW50SWZBYnNlbnQoCgkJCWluZGV4LAoJCQlpZlByZXNlbnQvMSwKCQkJeyBuaWwgfQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _index, _ifPresent_1) {
    sl.splArityCheck(
      _ifPresent_1,
      1,
      "Function definition: _self, _index, _ifPresent_1",
    ); /* Statements */
    return _atIfPresentIfAbsent_4(
      _self,
      _index,
      _ifPresent_1,
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
  }, ["self", "index", "ifPresent/1"]),
], [
  ["atIfPresentIfAbsent"],
  ["self", "index", "ifPresent/1", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmUHJlc2VudC8xIDppZkFic2VudC8wIHwKCQlsZXQgaXNQcmVzZW50ID0gdHJ1ZTsKCQlsZXQgYW5zd2VyID0gc2VsZi5hdElmQWJzZW50KGluZGV4KSB7CgkJCWlzUHJlc2VudCA6PSBmYWxzZTsKCQkJaWZBYnNlbnQoKQoJCX07CgkJaXNQcmVzZW50LmlmIHsKCQkJaWZQcmVzZW50KGFuc3dlcikKCQl9IHsKCQkJYW5zd2VyCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _index, _ifPresent_1, _ifAbsent_0) {
    sl.splArityCheck(
      _ifPresent_1,
      1,
      "Function definition: _self, _index, _ifPresent_1, _ifAbsent_0",
    );
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifPresent_1, _ifAbsent_0",
    ); /* Statements */
    let _isPresent = true;
    let _answer = _atIfAbsent_3(
      _self,
      _index,
      sl.annotateFunction(function () {
        /* Statements */
        _isPresent = false;
        return _ifAbsent_0();
      }, []),
    );
    return _if_3(
      _isPresent,
      sl.annotateFunction(function () {
        /* Statements */
        return _ifPresent_1(_answer);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer;
      }, []),
    );
  }, ["self", "index", "ifPresent/1", "ifAbsent/0"]),
], [
  ["atIncrementBy"],
  ["self", "index", "value"],
  "eyA6c2VsZiA6aW5kZXggOnZhbHVlIHwKCQlzZWxmW2luZGV4XSA6PSBzZWxmW2luZGV4XSArIHZhbHVlCgl9",
  sl.annotateFunction(function (_self, _index, _value) {
    /* Statements */
    return _putInPlace_3(
      _self,
      _index,
      _plusSign_2(_at_2(_self, _index), _value),
    );
  }, ["self", "index", "value"]),
], [
  ["atLinear"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuYXRQYXRoKHNlbGYuc2hhcGUuY2FydGVzaWFuSW5kZXgoaW5kZXgpKQoJfQ==",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _atPath_2(_self, _cartesianIndex_2(_shape_1(_self), _index));
  }, ["self", "index"]),
], [
  ["atOrMissing"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuYXRJZkFic2VudChpbmRleCkgewoJCQlNaXNzaW5nKCdOb3RBdmFpbGFibGUnLCBpbmRleCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _atIfAbsent_3(
      _self,
      _index,
      sl.annotateFunction(function () {
        /* Statements */
        return _Missing_2("NotAvailable", _index);
      }, []),
    );
  }, ["self", "index"]),
], [
  ["atOrNil"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuYXRJZkFic2VudChpbmRleCkgewoJCQluaWwKCQl9Cgl9",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _atIfAbsent_3(
      _self,
      _index,
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
  }, ["self", "index"]),
], [
  ["atPath"],
  ["self", "path"],
  "eyA6c2VsZiA6cGF0aCB8CgkJc2VsZi5hdFBhdGhVc2luZyhwYXRoLCBhdC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _path) {
    /* Statements */
    return _atPathUsing_3(_self, _path, _at_2);
  }, ["self", "path"]),
], [
  ["atPathUsing"],
  ["self", "path", "aFunction/2"],
  "eyA6c2VsZiA6cGF0aCA6YUZ1bmN0aW9uLzIgfAoJCWxldCBpdGVtID0gc2VsZjsKCQlwYXRoLmlmRW1wdHkgewoJCQlzZWxmLmVycm9ySW52YWxpZEluZGV4KCdhdFBhdGhVc2luZycsIHBhdGgpCgkJfSB7CgkJCXBhdGguZG8geyA6aW5kZXggfAoJCQkJaXRlbSA6PSBhRnVuY3Rpb24oaXRlbSwgaW5kZXgpCgkJCX07CgkJCWl0ZW0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _path, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _path, _aFunction_2",
    ); /* Statements */
    let _item = _self;
    return _ifEmpty_3(
      _path,
      sl.annotateFunction(function () {
        /* Statements */
        return _errorInvalidIndex_3(_self, "atPathUsing", _path);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _do_2(
          _path,
          sl.annotateFunction(function (_index) {
            /* Statements */
            return _item = _aFunction_2(_item, _index);
          }, ["index"]),
        );
        return _item;
      }, []),
    );
  }, ["self", "path", "aFunction/2"]),
], [
  ["atPathWrap"],
  ["self", "path"],
  "eyA6c2VsZiA6cGF0aCB8CgkJc2VsZi5hdFBhdGhVc2luZyhwYXRoLCBhdFdyYXAvMikKCX0=",
  sl.annotateFunction(function (_self, _path) {
    /* Statements */
    return _atPathUsing_3(_self, _path, _atWrap_2);
  }, ["self", "path"]),
]]);
