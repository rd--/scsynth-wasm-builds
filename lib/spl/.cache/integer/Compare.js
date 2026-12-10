_declareTrait_2("@Compare", "Compare");
_declareMethodList_3(["@Compare"], "Compare", [[
  ["isLess", "lessThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BDb21wYXJlPj48JykKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Compare>><");
  }, ["self", "operand"]),
]]);
_declareMethodList_3(["@Compare"], "Compare", [[
  ["compare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5zdHJpY3RDb21wYXJlKG9wZXJhbmQpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _strictCompare_2(_self, _operand);
  }, ["self", "operand"]),
], [
  ["compareOn"],
  ["self", "operand", "f/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6Zi8xIHwKCQljb21wYXJlKGYoc2VsZiksIGYob3BlcmFuZCkpCgl9",
  sl.annotateFunction(function (_self, _operand, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _operand, _f_1",
    ); /* Statements */
    return _compare_2(_f_1(_self), _f_1(_operand));
  }, ["self", "operand", "f/1"]),
], [
  ["isGreater", "greaterThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJaXNMZXNzKG9wZXJhbmQsIHNlbGYpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _isLess_2(_operand, _self);
  }, ["self", "operand"]),
], [
  ["isGreaterOn"],
  ["self", "operand", "f/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6Zi8xIHwKCQlpc0dyZWF0ZXIoZihzZWxmKSwgZihvcGVyYW5kKSkKCX0=",
  sl.annotateFunction(function (_self, _operand, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _operand, _f_1",
    ); /* Statements */
    return _isGreater_2(_f_1(_self), _f_1(_operand));
  }, ["self", "operand", "f/1"]),
], [
  ["isGreaterOrEqual", "greaterThanSignEqualsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJaXNMZXNzT3JFcXVhbChvcGVyYW5kLCBzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _isLessOrEqual_2(_operand, _self);
  }, ["self", "operand"]),
], [
  ["isLess", "lessThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJLyogc2VsZi5jb21wYXJlKG9wZXJhbmQpID0gLTEgKi8KCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQENvbXBhcmU+PjwnKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Compare>><");
  }, ["self", "operand"]),
], [
  ["isLessOn"],
  ["self", "operand", "f/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6Zi8xIHwKCQlpc0xlc3MoZihzZWxmKSwgZihvcGVyYW5kKSkKCX0=",
  sl.annotateFunction(function (_self, _operand, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _operand, _f_1",
    ); /* Statements */
    return _isLess_2(_f_1(_self), _f_1(_operand));
  }, ["self", "operand", "f/1"]),
], [
  ["isLessOrEqual", "lessThanSignEqualsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZiA8IG9wZXJhbmQgfCB7CgkJCXNlbGYgPSBvcGVyYW5kCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _verticalLine_2(
      _lessThanSign_2(_self, _operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_self, _operand);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["maxOn"],
  ["self", "operand", "f/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6Zi8xIHwKCQltaW5CeShzZWxmLCBvcGVyYW5kKSB7IDphIDpiIHwKCQkJaXNHcmVhdGVyT24oc2VsZiwgb3BlcmFuZCwgZi8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _operand, _f_1",
    ); /* Statements */
    return _minBy_3(
      _self,
      _operand,
      sl.annotateFunction(function (_a, _b) {
        /* Statements */
        return _isGreaterOn_3(_self, _operand, _f_1);
      }, ["a", "b"]),
    );
  }, ["self", "operand", "f/1"]),
], [
  ["maximum", "max"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbWluQnkoc2VsZiwgb3BlcmFuZCwgaXNHcmVhdGVyLzIpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _minBy_3(_self, _operand, _isGreater_2);
  }, ["self", "operand"]),
], [
  ["minBy"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihzZWxmLCBvcGVyYW5kKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJb3BlcmFuZAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _aFunction_2(_self, _operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _operand;
      }, []),
    );
  }, ["self", "operand", "aFunction/2"]),
], [
  ["minOn"],
  ["self", "operand", "f/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6Zi8xIHwKCQltaW5CeShzZWxmLCBvcGVyYW5kKSB7IDphIDpiIHwKCQkJaXNMZXNzT24oc2VsZiwgb3BlcmFuZCwgZi8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _operand, _f_1",
    ); /* Statements */
    return _minBy_3(
      _self,
      _operand,
      sl.annotateFunction(function (_a, _b) {
        /* Statements */
        return _isLessOn_3(_self, _operand, _f_1);
      }, ["a", "b"]),
    );
  }, ["self", "operand", "f/1"]),
], [
  ["minThenMax"],
  ["self", "aMin", "aMax"],
  "eyA6c2VsZiA6YU1pbiA6YU1heCB8CgkJc2VsZi5taW4oYU1pbikubWF4KGFNYXgpCgl9",
  sl.annotateFunction(function (_self, _aMin, _aMax) {
    /* Statements */
    return _max_2(_min_2(_self, _aMin), _aMax);
  }, ["self", "aMin", "aMax"]),
], [
  ["minimum", "min"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbWluQnkoc2VsZiwgb3BlcmFuZCwgaXNMZXNzLzIpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _minBy_3(_self, _operand, _isLess_2);
  }, ["self", "operand"]),
], [
  ["precedes", "lessThanSignVerticalLine"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuY29tcGFyZShhbk9iamVjdCkgPSAtMQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _equalsSign_2(_compare_2(_self, _anObject), -1n);
  }, ["self", "anObject"]),
], [
  ["precedesOrEqual", "lessThanSignEqualsSignVerticalLine"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuY29tcGFyZShhbk9iamVjdCkgIT0gMQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _exclamationMarkEqualsSign_2(_compare_2(_self, _anObject), 1n);
  }, ["self", "anObject"]),
], [
  ["strictCompare", "lessThanSignEqualsSignGreaterThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJLyogc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BDb21wYXJlPj5zdHJpY3RDb21wYXJlJykgKi8KCQkoc2VsZiA9IG9wZXJhbmQpLmlmIHsKCQkJMAoJCX0gewoJCQkoc2VsZiA8IG9wZXJhbmQpLmlmIHsKCQkJCS0xCgkJCX0gewoJCQkJMQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_self, _operand),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_self, _operand),
          sl.annotateFunction(function () {
            /* Statements */
            return -1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["succeeds", "verticalLineGreaterThanSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuY29tcGFyZShhbk9iamVjdCkgPSAxCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _equalsSign_2(_compare_2(_self, _anObject), 1n);
  }, ["self", "anObject"]),
], [
  ["succeedsOrEqual", "verticalLineGreaterThanSignEqualsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuY29tcGFyZShhbk9iamVjdCkgIT0gLTEKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _exclamationMarkEqualsSign_2(_compare_2(_self, _anObject), -1n);
  }, ["self", "anObject"]),
]]);
_declareMethodList_3(["@Object"], "Compare", [[
  ["maxOn"],
  ["self", "operand", "aFunction/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzEgfAoJCShhRnVuY3Rpb24oc2VsZikgPiBhRnVuY3Rpb24ob3BlcmFuZCkpLmlmIHsKCQkJc2VsZgoJCX0gewoJCQlvcGVyYW5kCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _operand, _aFunction_1",
    ); /* Statements */
    return _if_3(
      _greaterThanSign_2(_aFunction_1(_self), _aFunction_1(_operand)),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _operand;
      }, []),
    );
  }, ["self", "operand", "aFunction/1"]),
], [
  ["minOn"],
  ["self", "operand", "aFunction/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzEgfAoJCShzZWxmLmFGdW5jdGlvbiA8IG9wZXJhbmQuYUZ1bmN0aW9uKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJb3BlcmFuZAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _operand, _aFunction_1",
    ); /* Statements */
    return _if_3(
      _lessThanSign_2(_aFunction_1(_self), _aFunction_1(_operand)),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _operand;
      }, []),
    );
  }, ["self", "operand", "aFunction/1"]),
]]);
