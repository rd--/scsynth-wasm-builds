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
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    return _if_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return true;
      }, []),
    );
  }, ["self", "aFunction/0"]),
], [
  ["Boolean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["always"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCWFGdW5jdGlvbigpCgl9",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    return _aFunction_0();
  }, ["self", "aFunction/0"]),
], [
  ["and", "ampersand"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZiAmJiBfYUZ1bmN0aW9uXzAoKTs+Cgl9",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Primitive */
    return _self && _aFunction_0();
  }, ["self", "aFunction/0"]),
], [
  ["assertIsBoolean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["boole"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pZiB7IDFMIH0geyAwTCB9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self"]),
], [
  ["compare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJY29tcGFyZU9uKHNlbGYsIG9wZXJhbmQsIGJvb2xlLzEpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _compareOn_3(_self, _operand, _boole_1);
  }, ["self", "operand"]),
], [
  ["encodeJson", "booleanToJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmNoZWNrZWRFbmNvZGVKc29uCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedEncodeJson_1(_self);
  }, ["self"]),
], [
  ["evaluatingAnd", "ampersandAmpersand"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgJiB7CgkJCWFuT2JqZWN0LmFzc2VydElzQm9vbGVhbgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _ampersand_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _assertIsBoolean_1(_anObject);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["evaluatingOr", "verticalLineVerticalLine"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgfCB7CgkJCWFuT2JqZWN0LmFzc2VydElzQm9vbGVhbgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _verticalLine_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _assertIsBoolean_1(_anObject);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["if"],
  ["self", "whenTrue/0", "whenFalse/0"],
  "eyA6c2VsZiA6d2hlblRydWUvMCA6d2hlbkZhbHNlLzAgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZiA/IF93aGVuVHJ1ZV8wKCkgOiBfd2hlbkZhbHNlXzAoKTs+Cgl9",
  sl.annotateFunction(function (_self, _whenTrue_0, _whenFalse_0) {
    sl.splArityCheck(
      _whenTrue_0,
      0,
      "Function definition: _self, _whenTrue_0, _whenFalse_0",
    );
    sl.splArityCheck(
      _whenFalse_0,
      0,
      "Function definition: _self, _whenTrue_0, _whenFalse_0",
    ); /* Primitive */
    return _self ? _whenTrue_0() : _whenFalse_0();
  }, ["self", "whenTrue/0", "whenFalse/0"]),
], [
  ["ifFalse"],
  ["self", "whenFalse/0"],
  "eyA6c2VsZiA6d2hlbkZhbHNlLzAgfAoJCXNlbGYuaWYgewoJCQluaWwKCQl9IHsKCQkJd2hlbkZhbHNlKCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _whenFalse_0) {
    sl.splArityCheck(
      _whenFalse_0,
      0,
      "Function definition: _self, _whenFalse_0",
    ); /* Statements */
    return _if_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _whenFalse_0();
      }, []),
    );
  }, ["self", "whenFalse/0"]),
], [
  ["ifFalseIfTrue"],
  ["self", "whenFalse/0", "whenTrue/0"],
  "eyA6c2VsZiA6d2hlbkZhbHNlLzAgOndoZW5UcnVlLzAgfAoJCXNlbGYuaWYod2hlblRydWUvMCwgd2hlbkZhbHNlLzApCgl9",
  sl.annotateFunction(function (_self, _whenFalse_0, _whenTrue_0) {
    sl.splArityCheck(
      _whenFalse_0,
      0,
      "Function definition: _self, _whenFalse_0, _whenTrue_0",
    );
    sl.splArityCheck(
      _whenTrue_0,
      0,
      "Function definition: _self, _whenFalse_0, _whenTrue_0",
    ); /* Statements */
    return _if_3(_self, _whenTrue_0, _whenFalse_0);
  }, ["self", "whenFalse/0", "whenTrue/0"]),
], [
  ["ifTrue"],
  ["self", "whenTrue/0"],
  "eyA6c2VsZiA6d2hlblRydWUvMCB8CgkJc2VsZi5pZiB7CgkJCXdoZW5UcnVlKCkKCQl9IHsKCQkJbmlsCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _whenTrue_0) {
    sl.splArityCheck(
      _whenTrue_0,
      0,
      "Function definition: _self, _whenTrue_0",
    ); /* Statements */
    return _if_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _whenTrue_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
  }, ["self", "whenTrue/0"]),
], [
  ["implies"],
  ["p", "q/0"],
  "eyA6cCA6cS8wIHwKCQlwLm5vdCB8IHsgcSgpIH0KCX0=",
  sl.annotateFunction(function (_p, _q_0) {
    sl.splArityCheck(_q_0, 0, "Function definition: _p, _q_0"); /* Statements */
    return _verticalLine_2(
      _not_1(_p),
      sl.annotateFunction(function () {
        /* Statements */
        return _q_0();
      }, []),
    );
  }, ["p", "q/0"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlzZWxmID09IGFuT2JqZWN0Cgl9",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _equalsSignEqualsSign_2(_self, _anObject);
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["isImmediate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["not"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmID8gZmFsc2UgOiB0cnVlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self ? false : true;
  }, ["self"]),
], [
  ["notAnd", "nand"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCS8qIChzZWxmICYgeyBhRnVuY3Rpb24oKSB9ICkubm90ICovCgkJc2VsZi5ub3QgfCB7CgkJCWFGdW5jdGlvbigpLm5vdAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    return _verticalLine_2(
      _not_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_aFunction_0());
      }, []),
    );
  }, ["self", "aFunction/0"]),
], [
  ["notOr", "nor"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYubm90ICYgewoJCQlhRnVuY3Rpb24oKS5ub3QKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    return _ampersand_2(
      _not_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_aFunction_0());
      }, []),
    );
  }, ["self", "aFunction/0"]),
], [
  ["or", "verticalLine"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZiB8fCBfYUZ1bmN0aW9uXzAoKTs+Cgl9",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Primitive */
    return _self || _aFunction_0();
  }, ["self", "aFunction/0"]),
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pZiB7CgkJCSd0cnVlJwoJCX0gewoJCQknZmFsc2UnCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return "true";
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return "false";
      }, []),
    );
  }, ["self"]),
], [
  ["xor"],
  ["self", "aBoolean"],
  "eyA6c2VsZiA6YUJvb2xlYW4gfAoJCWFCb29sZWFuLmlmIHsgc2VsZiA9IGZhbHNlIH0geyBzZWxmID0gdHJ1ZSB9Cgl9",
  sl.annotateFunction(function (_self, _aBoolean) {
    /* Statements */
    return _if_3(
      _aBoolean,
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_self, false);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_self, true);
      }, []),
    );
  }, ["self", "aBoolean"]),
]]);
_declareMethodList_3(["@Object"], "Boolean", [[
  ["assertIsBoolean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lcnJvcignYXNzZXJ0SXNCb29sZWFuJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(_self, "assertIsBoolean");
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Boolean", [[
  ["Boolean"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPSAwTCkuaWYgewoJCQlmYWxzZQoJCX0gewoJCQkoc2VsZiA9IDFMKS5pZiB7CgkJCQl0cnVlCgkJCX0gewoJCQkJc2VsZi5lcnJvcignQm9vbGVhbjogbm90IDAgb3IgMScpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_self, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return true;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "Boolean: not 0 or 1");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["assertIsBoole"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPSAwIHwgeyBzZWxmID0gMSB9KS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJc2VsZi5lcnJvcignYXNzZXJ0SXNCb29sZTogbm90IDAgb3IgMScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _equalsSign_2(_self, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_self, 1n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "assertIsBoole: not 0 or 1");
      }, []),
    );
  }, ["self"]),
], [
  ["evaluatingAnd", "ampersandAmpersand"],
  ["self", "aBoole"],
  "eyA6c2VsZiA6YUJvb2xlIHwKCQlzZWxmLmFzc2VydElzQm9vbGUuYml0QW5kKGFCb29sZS5hc3NlcnRJc0Jvb2xlKQoJfQ==",
  sl.annotateFunction(function (_self, _aBoole) {
    /* Statements */
    return _bitAnd_2(_assertIsBoole_1(_self), _assertIsBoole_1(_aBoole));
  }, ["self", "aBoole"]),
], [
  ["evaluatingOr", "verticalLineVerticalLine"],
  ["self", "aBoole"],
  "eyA6c2VsZiA6YUJvb2xlIHwKCQlzZWxmLmFzc2VydElzQm9vbGUuYml0T3IoYUJvb2xlLmFzc2VydElzQm9vbGUpCgl9",
  sl.annotateFunction(function (_self, _aBoole) {
    /* Statements */
    return _bitOr_2(_assertIsBoole_1(_self), _assertIsBoole_1(_aBoole));
  }, ["self", "aBoole"]),
]]);
_declareMethodList_3(["String"], "Boolean", [[
  ["isBooleanString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA9ICd0cnVlJyB8IHsKCQkJc2VsZiA9ICdmYWxzZScKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _equalsSign_2(_self, "true"),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_self, "false");
      }, []),
    );
  }, ["self"]),
], [
  ["parseBoolean"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQkoc2VsZiA9ICd0cnVlJykuaWYgewoJCQl0cnVlCgkJfSB7CgkJCShzZWxmID0gJ2ZhbHNlJykuaWYgewoJCQkJZmFsc2UKCQkJfSB7CgkJCQllbHNlQ2xhdXNlKCkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _equalsSign_2(_self, "true"),
      sl.annotateFunction(function () {
        /* Statements */
        return true;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_self, "false"),
          sl.annotateFunction(function () {
            /* Statements */
            return false;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _elseClause_0();
          }, []),
        );
      }, []),
    );
  }, ["self", "elseClause/0"]),
], [
  ["parseBoolean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZUJvb2xlYW4gewoJCQlzZWxmLmVycm9yKCdwYXJzZUJvb2xlYW4nKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseBoolean_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseBoolean");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Boolean", [[
  ["isBooleanVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzQm9vbGVhbi8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_self, _isBoolean_1);
  }, ["self"]),
]]);
