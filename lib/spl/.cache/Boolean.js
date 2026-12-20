_declareType_6(
  "Boolean",
  true,
  "Boolean",
  ["@Object", "@Copy", "@Store", "@Equal", "@Compare", "@Json"],
  [],
  null,
);
_declareMethodList_3(["Boolean"], "Boolean", [[
  ["equalsSignEqualsSignGreaterThanSign"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYuaWYgewoJCQlhRnVuY3Rpb24oKQoJCX0gewoJCQl0cnVlCgkJfQoJfQ==",
  function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    );

    return _if_3(_self, function () {
      return _aFunction_0();
    }, function () {
      return true;
    });
  },
], [["Boolean"], ["self"], "eyA6c2VsZiB8CgkJc2VsZgoJfQ==", function (_self) {
  return _self;
}], [
  ["always"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCWFGdW5jdGlvbigpCgl9",
  function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    );

    return _aFunction_0();
  },
], [
  ["and", "ampersand"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCTxwcmltaXRpdmU6CS8qIChCb29sZWFuLCBGdW5jdGlvbikgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYUZ1bmN0aW9uXzA7CgkJcmV0dXJuIHAxICYmIHAyKCk7CgkJPgoJfQ==",
  function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    );
    const p1 = _self;
    const p2 = _aFunction_0;
    return p1 && p2();
  },
], [
  ["assertIsBoolean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["boole"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pZiB7IDFMIH0geyAwTCB9Cgl9",
  function (_self) {
    return _if_3(_self, function () {
      return 1n;
    }, function () {
      return 0n;
    });
  },
], [
  ["compare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJY29tcGFyZU9uKHNlbGYsIG9wZXJhbmQsIGJvb2xlLzEpCgl9",
  function (_self, _operand) {
    return _compareOn_3(_self, _operand, _boole_1);
  },
], [
  ["encodeJson", "booleanToJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmNoZWNrZWRFbmNvZGVKc29uCgl9",
  function (_self) {
    return _uncheckedEncodeJson_1(_self);
  },
], [
  ["evaluatingAnd", "ampersandAmpersand"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgJiB7CgkJCWFuT2JqZWN0LmFzc2VydElzQm9vbGVhbgoJCX0KCX0=",
  function (_self, _anObject) {
    return _ampersand_2(_self, function () {
      return _assertIsBoolean_1(_anObject);
    });
  },
], [
  ["evaluatingOr", "verticalLineVerticalLine"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgfCB7CgkJCWFuT2JqZWN0LmFzc2VydElzQm9vbGVhbgoJCX0KCX0=",
  function (_self, _anObject) {
    return _verticalLine_2(_self, function () {
      return _assertIsBoolean_1(_anObject);
    });
  },
], [
  ["if"],
  ["self", "whenTrue/0", "whenFalse/0"],
  "eyA6c2VsZiA6d2hlblRydWUvMCA6d2hlbkZhbHNlLzAgfAoJCTxwcmltaXRpdmU6CS8qIChCb29sZWFuLCBGdW5jdGlvbi0+VCwgRnVuY3Rpb24tPlQpIC0+IFQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX3doZW5UcnVlXzA7CgkJY29uc3QgcDMgPSBfd2hlbkZhbHNlXzA7CgkJcmV0dXJuIHAxID8gcDIoKSA6IHAzKCk7CgkJPgoJfQ==",
  function (_self, _whenTrue_0, _whenFalse_0) {
    sl.splArityCheck(
      _whenTrue_0,
      0,
      "Function definition: _self, _whenTrue_0, _whenFalse_0",
    );
    sl.splArityCheck(
      _whenFalse_0,
      0,
      "Function definition: _self, _whenTrue_0, _whenFalse_0",
    );
    const p1 = _self;
    const p2 = _whenTrue_0;
    const p3 = _whenFalse_0;
    return p1 ? p2() : p3();
  },
], [
  ["ifFalse"],
  ["self", "whenFalse/0"],
  "eyA6c2VsZiA6d2hlbkZhbHNlLzAgfAoJCXNlbGYuaWYgewoJCQluaWwKCQl9IHsKCQkJd2hlbkZhbHNlKCkKCQl9Cgl9",
  function (_self, _whenFalse_0) {
    sl.splArityCheck(
      _whenFalse_0,
      0,
      "Function definition: _self, _whenFalse_0",
    );

    return _if_3(_self, function () {
      return null;
    }, function () {
      return _whenFalse_0();
    });
  },
], [
  ["ifFalseIfTrue"],
  ["self", "whenFalse/0", "whenTrue/0"],
  "eyA6c2VsZiA6d2hlbkZhbHNlLzAgOndoZW5UcnVlLzAgfAoJCXNlbGYuaWYod2hlblRydWUvMCwgd2hlbkZhbHNlLzApCgl9",
  function (_self, _whenFalse_0, _whenTrue_0) {
    sl.splArityCheck(
      _whenFalse_0,
      0,
      "Function definition: _self, _whenFalse_0, _whenTrue_0",
    );
    sl.splArityCheck(
      _whenTrue_0,
      0,
      "Function definition: _self, _whenFalse_0, _whenTrue_0",
    );

    return _if_3(_self, _whenTrue_0, _whenFalse_0);
  },
], [
  ["ifTrue"],
  ["self", "whenTrue/0"],
  "eyA6c2VsZiA6d2hlblRydWUvMCB8CgkJc2VsZi5pZiB7CgkJCXdoZW5UcnVlKCkKCQl9IHsKCQkJbmlsCgkJfQoJfQ==",
  function (_self, _whenTrue_0) {
    sl.splArityCheck(
      _whenTrue_0,
      0,
      "Function definition: _self, _whenTrue_0",
    );

    return _if_3(_self, function () {
      return _whenTrue_0();
    }, function () {
      return null;
    });
  },
], [
  ["implies"],
  ["p", "q/0"],
  "eyA6cCA6cS8wIHwKCQlwLm5vdCB8IHsgcSgpIH0KCX0=",
  function (_p, _q_0) {
    sl.splArityCheck(
      _q_0,
      0,
      "Function definition: _p, _q_0",
    );

    return _verticalLine_2(_not_1(_p), function () {
      return _q_0();
    });
  },
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaXNJZGVudGljYWwoYW5PYmplY3QpCgl9",
  function (_self, _anObject) {
    return _isIdentical_2(_self, _anObject);
  },
], [
  ["isImmediate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [["isLiteral"], ["self"], "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==", function (_self) {
  return true;
}], [
  ["not"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEJvb2xlYW4pIC0+IEJvb2xlYW4gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMSA/IGZhbHNlIDogdHJ1ZTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1 ? false : true;
  },
], [
  ["notAnd", "nand"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCS8qIChzZWxmICYgeyBhRnVuY3Rpb24oKSB9ICkubm90ICovCgkJc2VsZi5ub3QgfCB7CgkJCWFGdW5jdGlvbigpLm5vdAoJCX0KCX0=",
  function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    );

    return _verticalLine_2(_not_1(_self), function () {
      return _not_1(_aFunction_0());
    });
  },
], [
  ["notOr", "nor"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYubm90ICYgewoJCQlhRnVuY3Rpb24oKS5ub3QKCQl9Cgl9",
  function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    );

    return _ampersand_2(_not_1(_self), function () {
      return _not_1(_aFunction_0());
    });
  },
], [
  ["or", "verticalLine"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCTxwcmltaXRpdmU6CS8qIChCb29sZWFuLCBGdW5jdGlvbikgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYUZ1bmN0aW9uXzA7CgkJcmV0dXJuIHAxIHx8IHAyKCk7CgkJPgoJfQ==",
  function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    );
    const p1 = _self;
    const p2 = _aFunction_0;
    return p1 || p2();
  },
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pZiB7CgkJCSd0cnVlJwoJCX0gewoJCQknZmFsc2UnCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_self, function () {
      return "true";
    }, function () {
      return "false";
    });
  },
], [
  ["xor"],
  ["self", "aBoolean"],
  "eyA6c2VsZiA6YUJvb2xlYW4gfAoJCWFCb29sZWFuLmlmIHsgc2VsZiA9IGZhbHNlIH0geyBzZWxmID0gdHJ1ZSB9Cgl9",
  function (_self, _aBoolean) {
    return _if_3(_aBoolean, function () {
      return _equalsSign_2(_self, false);
    }, function () {
      return _equalsSign_2(_self, true);
    });
  },
]]);
_declareMethodList_3(["@Object"], "Boolean", [[
  ["assertIsBoolean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lcnJvcignYXNzZXJ0SXNCb29sZWFuJykKCX0=",
  function (_self) {
    return _error_2(_self, "assertIsBoolean");
  },
]]);
_declareMethodList_3(["Integer"], "Boolean", [[
  ["Boolean"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPSAwTCkuaWYgewoJCQlmYWxzZQoJCX0gewoJCQkoc2VsZiA9IDFMKS5pZiB7CgkJCQl0cnVlCgkJCX0gewoJCQkJc2VsZi5lcnJvcignQm9vbGVhbjogbm90IDAgb3IgMScpCgkJCX0KCQl9Cgl9",
  function (_self) {
    return _if_3(_equalsSign_2(_self, 0n), function () {
      return false;
    }, function () {
      return _if_3(_equalsSign_2(_self, 1n), function () {
        return true;
      }, function () {
        return _error_2(_self, "Boolean: not 0 or 1");
      });
    });
  },
], [
  ["assertIsBoole"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPSAwIHwgeyBzZWxmID0gMSB9KS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJc2VsZi5lcnJvcignYXNzZXJ0SXNCb29sZTogbm90IDAgb3IgMScpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(
      _verticalLine_2(_equalsSign_2(_self, 0n), function () {
        return _equalsSign_2(_self, 1n);
      }),
      function () {
        return _self;
      },
      function () {
        return _error_2(_self, "assertIsBoole: not 0 or 1");
      },
    );
  },
], [
  ["evaluatingAnd", "ampersandAmpersand"],
  ["self", "aBoole"],
  "eyA6c2VsZiA6YUJvb2xlIHwKCQlzZWxmLmFzc2VydElzQm9vbGUuYml0QW5kKGFCb29sZS5hc3NlcnRJc0Jvb2xlKQoJfQ==",
  function (_self, _aBoole) {
    return _bitAnd_2(_assertIsBoole_1(_self), _assertIsBoole_1(_aBoole));
  },
], [
  ["evaluatingOr", "verticalLineVerticalLine"],
  ["self", "aBoole"],
  "eyA6c2VsZiA6YUJvb2xlIHwKCQlzZWxmLmFzc2VydElzQm9vbGUuYml0T3IoYUJvb2xlLmFzc2VydElzQm9vbGUpCgl9",
  function (_self, _aBoole) {
    return _bitOr_2(_assertIsBoole_1(_self), _assertIsBoole_1(_aBoole));
  },
]]);
_declareMethodList_3(["String"], "Boolean", [[
  ["isBooleanString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA9ICd0cnVlJyB8IHsKCQkJc2VsZiA9ICdmYWxzZScKCQl9Cgl9",
  function (_self) {
    return _verticalLine_2(_equalsSign_2(_self, "true"), function () {
      return _equalsSign_2(_self, "false");
    });
  },
], [
  ["parseBoolean"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQkoc2VsZiA9ICd0cnVlJykuaWYgewoJCQl0cnVlCgkJfSB7CgkJCShzZWxmID0gJ2ZhbHNlJykuaWYgewoJCQkJZmFsc2UKCQkJfSB7CgkJCQllbHNlQ2xhdXNlKCkKCQkJfQoJCX0KCX0=",
  function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    );

    return _if_3(_equalsSign_2(_self, "true"), function () {
      return true;
    }, function () {
      return _if_3(_equalsSign_2(_self, "false"), function () {
        return false;
      }, function () {
        return _elseClause_0();
      });
    });
  },
], [
  ["parseBoolean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZUJvb2xlYW4gewoJCQlzZWxmLmVycm9yKCdwYXJzZUJvb2xlYW4nKQoJCX0KCX0=",
  function (_self) {
    return _parseBoolean_2(_self, function () {
      return _error_2(_self, "parseBoolean");
    });
  },
]]);
_declareMethodList_3(["List"], "Boolean", [[
  ["isBooleanVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzQm9vbGVhbi8xKQoJfQ==",
  function (_self) {
    return _allSatisfy_2(_self, _isBoolean_1);
  },
]]);
