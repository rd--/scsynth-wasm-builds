_declareTrait_2("@At", "At");
_declareMethodList_3(["@At"], "At", [[
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuYXRJZkFic2VudChpbmRleCkgewoJCQlzZWxmLmVycm9ySW52YWxpZEluZGV4KCdhdCcsIGluZGV4KQoJCX0KCX0=",
  function (_self, _index) {
    return _atIfAbsent_3(_self, _index, function () {
      return _errorInvalidIndex_3(_self, "at", _index);
    });
  },
], [
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCXNlbGYudHlwZVJlc3BvbnNpYmlsaXR5KCdAQXQ+PmF0SWZBYnNlbnQnKQoJfQ==",
  function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    );

    return _typeResponsibility_2(_self, "@At>>atIfAbsent");
  },
], [
  ["atIfPresent"],
  ["self", "index", "ifPresent/1"],
  "eyA6c2VsZiA6aW5kZXggOmlmUHJlc2VudC8xIHwKCQlzZWxmLmF0SWZQcmVzZW50SWZBYnNlbnQoCgkJCWluZGV4LAoJCQlpZlByZXNlbnQvMSwKCQkJeyBuaWwgfQoJCSkKCX0=",
  function (_self, _index, _ifPresent_1) {
    sl.splArityCheck(
      _ifPresent_1,
      1,
      "Function definition: _self, _index, _ifPresent_1",
    );

    return _atIfPresentIfAbsent_4(_self, _index, _ifPresent_1, function () {
      return null;
    });
  },
], [
  ["atIfPresentIfAbsent"],
  ["self", "index", "ifPresent/1", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmUHJlc2VudC8xIDppZkFic2VudC8wIHwKCQlsZXQgaXNQcmVzZW50ID0gdHJ1ZTsKCQlsZXQgYW5zd2VyID0gc2VsZi5hdElmQWJzZW50KGluZGV4KSB7CgkJCWlzUHJlc2VudCA6PSBmYWxzZTsKCQkJaWZBYnNlbnQoKQoJCX07CgkJaXNQcmVzZW50LmlmIHsKCQkJaWZQcmVzZW50KGFuc3dlcikKCQl9IHsKCQkJYW5zd2VyCgkJfQoJfQ==",
  function (_self, _index, _ifPresent_1, _ifAbsent_0) {
    sl.splArityCheck(
      _ifPresent_1,
      1,
      "Function definition: _self, _index, _ifPresent_1, _ifAbsent_0",
    );
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifPresent_1, _ifAbsent_0",
    );

    let _isPresent = true;
    let _answer = _atIfAbsent_3(_self, _index, function () {
      _isPresent = false;
      return _ifAbsent_0();
    });
    return _if_3(_isPresent, function () {
      return _ifPresent_1(_answer);
    }, function () {
      return _answer;
    });
  },
], [
  ["atIncrementBy"],
  ["self", "index", "value"],
  "eyA6c2VsZiA6aW5kZXggOnZhbHVlIHwKCQlzZWxmW2luZGV4XSA6PSBzZWxmW2luZGV4XSArIHZhbHVlCgl9",
  function (_self, _index, _value) {
    return _putInPlace_3(
      _self,
      _index,
      _plusSign_2(_at_2(_self, _index), _value),
    );
  },
], [
  ["atLinear"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuYXRQYXRoKHNlbGYuc2hhcGUuY2FydGVzaWFuSW5kZXgoaW5kZXgpKQoJfQ==",
  function (_self, _index) {
    return _atPath_2(_self, _cartesianIndex_2(_shape_1(_self), _index));
  },
], [
  ["atOrMissing"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuYXRJZkFic2VudChpbmRleCkgewoJCQlNaXNzaW5nKCdOb3RBdmFpbGFibGUnLCBpbmRleCkKCQl9Cgl9",
  function (_self, _index) {
    return _atIfAbsent_3(_self, _index, function () {
      return _Missing_2("NotAvailable", _index);
    });
  },
], [
  ["atOrNil"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuYXRJZkFic2VudChpbmRleCkgewoJCQluaWwKCQl9Cgl9",
  function (_self, _index) {
    return _atIfAbsent_3(_self, _index, function () {
      return null;
    });
  },
], [
  ["atPath"],
  ["self", "path"],
  "eyA6c2VsZiA6cGF0aCB8CgkJc2VsZi5hdFBhdGhVc2luZyhwYXRoLCBhdC8yKQoJfQ==",
  function (_self, _path) {
    return _atPathUsing_3(_self, _path, _at_2);
  },
], [
  ["atPathIfAbsent"],
  ["self", "path", "ifAbsent/0"],
  "eyA6c2VsZiA6cGF0aCA6aWZBYnNlbnQvMCB8CgkJc2VsZi5hdFBhdGhVc2luZyhwYXRoKSB7IDpjIDppIHwKCQkJYy5hdElmQWJzZW50KGksIGlmQWJzZW50LzApCgkJfQoJfQ==",
  function (_self, _path, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _path, _ifAbsent_0",
    );

    return _atPathUsing_3(_self, _path, function (_c, _i) {
      return _atIfAbsent_3(_c, _i, _ifAbsent_0);
    });
  },
], [
  ["atPathOrNil"],
  ["self", "path"],
  "eyA6c2VsZiA6cGF0aCB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCWxldCByID0gc2VsZjsKCQkJcGF0aC5kbyB7IDppIHwKCQkJCXIgOj0gci5hdE9yTmlsKGkpOwoJCQkJci5pZk5pbCB7CgkJCQkJbmlsLnJldHVybgoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self, _path) {
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      let _r = _self;
      return _do_2(_path, function (_i) {
        _r = _atOrNil_2(_r, _i);
        return _ifNil_2(_r, function () {
          return _return_1(null);
        });
      });
    });
  },
], [
  ["atPathUsing"],
  ["self", "path", "aFunction/2"],
  "eyA6c2VsZiA6cGF0aCA6YUZ1bmN0aW9uLzIgfAoJCWxldCBpdGVtID0gc2VsZjsKCQlwYXRoLmlmRW1wdHkgewoJCQlzZWxmLmVycm9ySW52YWxpZEluZGV4KCdhdFBhdGhVc2luZycsIHBhdGgpCgkJfSB7CgkJCXBhdGguZG8geyA6aW5kZXggfAoJCQkJaXRlbSA6PSBhRnVuY3Rpb24oaXRlbSwgaW5kZXgpCgkJCX07CgkJCWl0ZW0KCQl9Cgl9",
  function (_self, _path, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _path, _aFunction_2",
    );

    let _item = _self;
    return _ifEmpty_3(_path, function () {
      return _errorInvalidIndex_3(_self, "atPathUsing", _path);
    }, function () {
      _do_2(_path, function (_index) {
        return _item = _aFunction_2(_item, _index);
      });
      return _item;
    });
  },
], [
  ["atPathWrap"],
  ["self", "path"],
  "eyA6c2VsZiA6cGF0aCB8CgkJc2VsZi5hdFBhdGhVc2luZyhwYXRoLCBhdFdyYXAvMikKCX0=",
  function (_self, _path) {
    return _atPathUsing_3(_self, _path, _atWrap_2);
  },
]]);
