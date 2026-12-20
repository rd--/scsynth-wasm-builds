_declareTrait_2("@Compare", "Compare");
_declareMethodList_3(["@Compare"], "Compare", [[
  ["compare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5zdHJpY3RDb21wYXJlKG9wZXJhbmQpCgl9",
  function (_self, _operand) {
    return _strictCompare_2(_self, _operand);
  },
], [
  ["compareOn"],
  ["self", "operand", "f/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6Zi8xIHwKCQljb21wYXJlKGYoc2VsZiksIGYob3BlcmFuZCkpCgl9",
  function (_self, _operand, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _operand, _f_1",
    );

    return _compare_2(_f_1(_self), _f_1(_operand));
  },
], [
  ["isGreater", "greaterThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJaXNMZXNzKG9wZXJhbmQsIHNlbGYpCgl9",
  function (_self, _operand) {
    return _isLess_2(_operand, _self);
  },
], [
  ["isGreaterOn"],
  ["self", "operand", "f/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6Zi8xIHwKCQlpc0dyZWF0ZXIoZihzZWxmKSwgZihvcGVyYW5kKSkKCX0=",
  function (_self, _operand, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _operand, _f_1",
    );

    return _isGreater_2(_f_1(_self), _f_1(_operand));
  },
], [
  ["isGreaterOrEqual", "greaterThanSignEqualsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJaXNMZXNzT3JFcXVhbChvcGVyYW5kLCBzZWxmKQoJfQ==",
  function (_self, _operand) {
    return _isLessOrEqual_2(_operand, _self);
  },
], [
  ["isLess", "lessThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BDb21wYXJlPj48JykKCX0=",
  function (_self, _operand) {
    return _typeResponsibility_2(_self, "@Compare>><");
  },
], [
  ["isLessOn"],
  ["self", "operand", "f/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6Zi8xIHwKCQlpc0xlc3MoZihzZWxmKSwgZihvcGVyYW5kKSkKCX0=",
  function (_self, _operand, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _operand, _f_1",
    );

    return _isLess_2(_f_1(_self), _f_1(_operand));
  },
], [
  ["isLessOrEqual", "lessThanSignEqualsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZiA8IG9wZXJhbmQgfCB7CgkJCXNlbGYgPSBvcGVyYW5kCgkJfQoJfQ==",
  function (_self, _operand) {
    return _verticalLine_2(_lessThanSign_2(_self, _operand), function () {
      return _equalsSign_2(_self, _operand);
    });
  },
], [
  ["maxOn"],
  ["self", "operand", "f/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6Zi8xIHwKCQltaW5CeShzZWxmLCBvcGVyYW5kKSB7IDphIDpiIHwKCQkJaXNHcmVhdGVyT24oc2VsZiwgb3BlcmFuZCwgZi8xKQoJCX0KCX0=",
  function (_self, _operand, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _operand, _f_1",
    );

    return _minBy_3(_self, _operand, function (_a, _b) {
      return _isGreaterOn_3(_self, _operand, _f_1);
    });
  },
], [
  ["maximum", "max"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbWluQnkoc2VsZiwgb3BlcmFuZCwgaXNHcmVhdGVyLzIpCgl9",
  function (_self, _operand) {
    return _minBy_3(_self, _operand, _isGreater_2);
  },
], [
  ["minBy"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihzZWxmLCBvcGVyYW5kKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJb3BlcmFuZAoJCX0KCX0=",
  function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    );

    return _if_3(_aFunction_2(_self, _operand), function () {
      return _self;
    }, function () {
      return _operand;
    });
  },
], [
  ["minOn"],
  ["self", "operand", "f/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6Zi8xIHwKCQltaW5CeShzZWxmLCBvcGVyYW5kKSB7IDphIDpiIHwKCQkJaXNMZXNzT24oc2VsZiwgb3BlcmFuZCwgZi8xKQoJCX0KCX0=",
  function (_self, _operand, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _operand, _f_1",
    );

    return _minBy_3(_self, _operand, function (_a, _b) {
      return _isLessOn_3(_self, _operand, _f_1);
    });
  },
], [
  ["minThenMax"],
  ["self", "aMin", "aMax"],
  "eyA6c2VsZiA6YU1pbiA6YU1heCB8CgkJc2VsZi5taW4oYU1pbikubWF4KGFNYXgpCgl9",
  function (_self, _aMin, _aMax) {
    return _max_2(_min_2(_self, _aMin), _aMax);
  },
], [
  ["minimum", "min"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbWluQnkoc2VsZiwgb3BlcmFuZCwgaXNMZXNzLzIpCgl9",
  function (_self, _operand) {
    return _minBy_3(_self, _operand, _isLess_2);
  },
], [
  ["precedes", "lessThanSignVerticalLine"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuY29tcGFyZShhbk9iamVjdCkgPSAtMQoJfQ==",
  function (_self, _anObject) {
    return _equalsSign_2(_compare_2(_self, _anObject), -1n);
  },
], [
  ["precedesOrEqual", "lessThanSignEqualsSignVerticalLine"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuY29tcGFyZShhbk9iamVjdCkgIT0gMQoJfQ==",
  function (_self, _anObject) {
    return _exclamationMarkEqualsSign_2(_compare_2(_self, _anObject), 1n);
  },
], [
  ["strictCompare", "lessThanSignEqualsSignGreaterThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJLyogc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BDb21wYXJlPj5zdHJpY3RDb21wYXJlJykgKi8KCQkoc2VsZiA9IG9wZXJhbmQpLmlmIHsKCQkJMAoJCX0gewoJCQkoc2VsZiA8IG9wZXJhbmQpLmlmIHsKCQkJCS0xCgkJCX0gewoJCQkJMQoJCQl9CgkJfQoJfQ==",
  function (_self, _operand) {
    return _if_3(_equalsSign_2(_self, _operand), function () {
      return 0n;
    }, function () {
      return _if_3(_lessThanSign_2(_self, _operand), function () {
        return -1n;
      }, function () {
        return 1n;
      });
    });
  },
], [
  ["succeeds", "verticalLineGreaterThanSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuY29tcGFyZShhbk9iamVjdCkgPSAxCgl9",
  function (_self, _anObject) {
    return _equalsSign_2(_compare_2(_self, _anObject), 1n);
  },
], [
  ["succeedsOrEqual", "verticalLineGreaterThanSignEqualsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuY29tcGFyZShhbk9iamVjdCkgIT0gLTEKCX0=",
  function (_self, _anObject) {
    return _exclamationMarkEqualsSign_2(_compare_2(_self, _anObject), -1n);
  },
]]);
_declareMethodList_3(["@Object"], "Compare", [[
  ["maxOn"],
  ["self", "operand", "aFunction/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzEgfAoJCShhRnVuY3Rpb24oc2VsZikgPiBhRnVuY3Rpb24ob3BlcmFuZCkpLmlmIHsKCQkJc2VsZgoJCX0gewoJCQlvcGVyYW5kCgkJfQoJfQ==",
  function (_self, _operand, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _operand, _aFunction_1",
    );

    return _if_3(
      _greaterThanSign_2(_aFunction_1(_self), _aFunction_1(_operand)),
      function () {
        return _self;
      },
      function () {
        return _operand;
      },
    );
  },
], [
  ["minOn"],
  ["self", "operand", "aFunction/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzEgfAoJCShzZWxmLmFGdW5jdGlvbiA8IG9wZXJhbmQuYUZ1bmN0aW9uKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJb3BlcmFuZAoJCX0KCX0=",
  function (_self, _operand, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _operand, _aFunction_1",
    );

    return _if_3(
      _lessThanSign_2(_aFunction_1(_self), _aFunction_1(_operand)),
      function () {
        return _self;
      },
      function () {
        return _operand;
      },
    );
  },
]]);
