_declareMethodList_3(["@Number"], "SymbolicExpression", [[
  ["isNumericConstant"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZiA9IG9wZXJhbmQKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _equalsSign_2(_self, _operand);
  }, ["self", "operand"]),
]]);
_declareMethodList_3(["@Collection"], "SymbolicExpression", [[
  ["isNumericConstant"],
  ["unused", "unusedOperand"],
  "eyA6dW51c2VkIDp1bnVzZWRPcGVyYW5kIHwKCQlmYWxzZQoJfQ==",
  sl.annotateFunction(function (_unused, _unusedOperand) {
    /* Statements */
    return false;
  }, ["unused", "unusedOperand"]),
]]);
_declareTrait_2("@SymbolicObject", "SymbolicExpression");
_declareMethodList_3(["@SymbolicObject"], "SymbolicExpression", [[
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCSdlcXVhbCcuc3ltYm9saWNQcmltaXRpdmUoW3NlbGYsIGFuT2JqZWN0XSkKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _symbolicPrimitive_2("equal", [_self, _anObject]);
  }, ["self", "anObject"]),
], [
  ["isSimilar", "tilde"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCSdzaW1pbGFyJy5zeW1ib2xpY1ByaW1pdGl2ZShbc2VsZiwgYW5PYmplY3RdKQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _symbolicPrimitive_2("similar", [_self, _anObject]);
  }, ["self", "anObject"]),
]]);
_declareTrait_2("@SymbolicBoolean", "SymbolicExpression");
_declareMethodList_3(["@SymbolicBoolean"], "SymbolicExpression", [[
  ["ampersand"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCSdhbmQnLnN5bWJvbGljUHJpbWl0aXZlKFtzZWxmLCBhRnVuY3Rpb24oKV0pCgl9",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    return _symbolicPrimitive_2("and", [_self, _aFunction_0()]);
  }, ["self", "aFunction/0"]),
], [
  ["if"],
  ["self", "whenTrue/0", "whenFalse/0"],
  "eyA6c2VsZiA6d2hlblRydWUvMCA6d2hlbkZhbHNlLzAgfAoJCSdpZicuc3ltYm9saWNQcmltaXRpdmUoW3NlbGYsIHdoZW5UcnVlKCksIHdoZW5GYWxzZSgpXSkKCX0=",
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
    ); /* Statements */
    return _symbolicPrimitive_2("if", [_self, _whenTrue_0(), _whenFalse_0()]);
  }, ["self", "whenTrue/0", "whenFalse/0"]),
], [
  ["not"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ25vdCcuc3ltYm9saWNQcmltaXRpdmUoW3NlbGZdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("not", [_self]);
  }, ["self"]),
], [
  ["or", "verticalLine"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCSdvcicuc3ltYm9saWNQcmltaXRpdmUoW3NlbGYsIGFGdW5jdGlvbigpXSkKCX0=",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    return _symbolicPrimitive_2("or", [_self, _aFunction_0()]);
  }, ["self", "aFunction/0"]),
]]);
_declareTrait_2("@SymbolicCompare", "SymbolicExpression");
_declareMethodList_3(["@SymbolicCompare"], "SymbolicExpression", [[
  ["isGreater", "greaterThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJJ2dyZWF0ZXInLnN5bWJvbGljUHJpbWl0aXZlKFtzZWxmLCBvcGVyYW5kXSkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _symbolicPrimitive_2("greater", [_self, _operand]);
  }, ["self", "operand"]),
], [
  ["isGreaterOrEqual", "greaterThanSignEqualsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJJ2dyZWF0ZXJFcXVhbCcuc3ltYm9saWNQcmltaXRpdmUoW3NlbGYsIG9wZXJhbmRdKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _symbolicPrimitive_2("greaterEqual", [_self, _operand]);
  }, ["self", "operand"]),
], [
  ["isLess", "lessThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJJ2xlc3MnLnN5bWJvbGljUHJpbWl0aXZlKFtzZWxmLCBvcGVyYW5kXSkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _symbolicPrimitive_2("less", [_self, _operand]);
  }, ["self", "operand"]),
], [
  ["isLessOrEqual", "lessThanSignEqualsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJJ2xlc3NFcXVhbCcuc3ltYm9saWNQcmltaXRpdmUoW3NlbGYsIG9wZXJhbmRdKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _symbolicPrimitive_2("lessEqual", [_self, _operand]);
  }, ["self", "operand"]),
], [
  ["maximum", "max"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJJ21heCcuc3ltYm9saWNQcmltaXRpdmUoW3NlbGYsIG9wZXJhbmRdKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _symbolicPrimitive_2("max", [_self, _operand]);
  }, ["self", "operand"]),
], [
  ["minimum", "min"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJJ21pbicuc3ltYm9saWNQcmltaXRpdmUoW3NlbGYsIG9wZXJhbmRdKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _symbolicPrimitive_2("min", [_self, _operand]);
  }, ["self", "operand"]),
]]);
_declareTrait_2("@SymbolicNumber", "SymbolicExpression");
_declareMethodList_3(["@SymbolicNumber"], "SymbolicExpression", [[
  ["absoluteValue", "abs"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ2Ficycuc3ltYm9saWNQcmltaXRpdmUoW3NlbGZdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("abs", [_self]);
  }, ["self"]),
], [
  ["adaptToIntegerAndApply", "adaptToNumberAndApply"],
  ["self", "receiver", "aFunction/2"],
  "eyA6c2VsZiA6cmVjZWl2ZXIgOmFGdW5jdGlvbi8yIHwKCQlTeW1ib2xpY0V4cHJlc3Npb24oCgkJCWFGdW5jdGlvbi8yLnVucXVhbGlmaWVkTmFtZSwKCQkJW3JlY2VpdmVyLCBzZWxmXQoJCSkuc2ltcGxpZnlDb25zdGFudE1hdGgKCX0=",
  sl.annotateFunction(function (_self, _receiver, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _receiver, _aFunction_2",
    ); /* Statements */
    return _simplifyConstantMath_1(
      _SymbolicExpression_2(_unqualifiedName_1(_aFunction_2), [
        _receiver,
        _self,
      ]),
    );
  }, ["self", "receiver", "aFunction/2"]),
], [
  ["atan2"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJJ2F0YW4yJy5zeW1ib2xpY1ByaW1pdGl2ZShbc2VsZiwgb3BlcmFuZF0pCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _symbolicPrimitive_2("atan2", [_self, _operand]);
  }, ["self", "operand"]),
], [
  ["conjugate"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ2Nvbmp1Z2F0ZScuc3ltYm9saWNQcmltaXRpdmUoW3NlbGZdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("conjugate", [_self]);
  }, ["self"]),
], [
  ["cos"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ2Nvcycuc3ltYm9saWNQcmltaXRpdmUoW3NlbGZdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("cos", [_self]);
  }, ["self"]),
], [
  ["cot", "cotangent"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ2NvdCcuc3ltYm9saWNQcmltaXRpdmUoW3NlbGZdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("cot", [_self]);
  }, ["self"]),
], [
  ["csc", "cosecant"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ2NzYycuc3ltYm9saWNQcmltaXRpdmUoW3NlbGZdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("csc", [_self]);
  }, ["self"]),
], [
  ["divide", "solidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc051bWVyaWNDb25zdGFudCgxKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJJ2RpdmlkZScuc3ltYm9saWNQcmltaXRpdmUoW3NlbGYsIG9wZXJhbmRdKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isNumericConstant_2(_operand, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _symbolicPrimitive_2("divide", [_self, _operand]);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["exp"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ2V4cCcuc3ltYm9saWNQcmltaXRpdmUoW3NlbGZdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("exp", [_self]);
  }, ["self"]),
], [
  ["gamma"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ2dhbW1hJy5zeW1ib2xpY1ByaW1pdGl2ZShbc2VsZl0pCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("gamma", [_self]);
  }, ["self"]),
], [
  ["isIntegerValuedNumber"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
], [
  ["isNumericConstant"],
  ["unused", "unusedOperand"],
  "eyA6dW51c2VkIDp1bnVzZWRPcGVyYW5kIHwKCQlmYWxzZQoJfQ==",
  sl.annotateFunction(function (_unused, _unusedOperand) {
    /* Statements */
    return false;
  }, ["unused", "unusedOperand"]),
], [
  ["log"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJJ2xvZycuc3ltYm9saWNQcmltaXRpdmUoW3NlbGYsIGJhc2VdKQoJfQ==",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _symbolicPrimitive_2("log", [_self, _base]);
  }, ["self", "base"]),
], [
  ["log"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ2xvZycuc3ltYm9saWNQcmltaXRpdmUoW3NlbGZdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("log", [_self]);
  }, ["self"]),
], [
  ["log10"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ2xvZycuc3ltYm9saWNQcmltaXRpdmUoW3NlbGYsIDEwXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("log", [_self, 10n]);
  }, ["self"]),
], [
  ["log2"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ2xvZycuc3ltYm9saWNQcmltaXRpdmUoW3NlbGYsIDJdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("log", [_self, 2n]);
  }, ["self"]),
], [
  ["mod", "percentSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJJ21vZCcuc3ltYm9saWNQcmltaXRpdmUoW3NlbGYsIG9wZXJhbmRdKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _symbolicPrimitive_2("mod", [_self, _operand]);
  }, ["self", "operand"]),
], [
  ["one"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkxCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 1n;
  }, ["unused"]),
], [
  ["plus", "plusSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc051bWVyaWNDb25zdGFudCgwKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJJ3BsdXMnLnN5bWJvbGljUHJpbWl0aXZlKFtzZWxmLCBvcGVyYW5kXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isNumericConstant_2(_operand, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _symbolicPrimitive_2("plus", [_self, _operand]);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["power", "circumflexAccent"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJJ3Bvd2VyJy5zeW1ib2xpY1ByaW1pdGl2ZShbc2VsZiwgb3BlcmFuZF0pCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _symbolicPrimitive_2("power", [_self, _operand]);
  }, ["self", "operand"]),
], [
  ["quotient", "solidusSolidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJJ3F1b3RpZW50Jy5zeW1ib2xpY1ByaW1pdGl2ZShbc2VsZiwgb3BlcmFuZF0pCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _symbolicPrimitive_2("quotient", [_self, _operand]);
  }, ["self", "operand"]),
], [
  ["remainder", "reverseSolidusReverseSolidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJJ3JlbWFpbmRlcicuc3ltYm9saWNQcmltaXRpdmUoW3NlbGYsIG9wZXJhbmRdKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _symbolicPrimitive_2("remainder", [_self, _operand]);
  }, ["self", "operand"]),
], [
  ["sec", "secant"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ3NlYycuc3ltYm9saWNQcmltaXRpdmUoW3NlbGZdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("sec", [_self]);
  }, ["self"]),
], [
  ["sech"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ3NlY2gnLnN5bWJvbGljUHJpbWl0aXZlKFtzZWxmXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("sech", [_self]);
  }, ["self"]),
], [
  ["sin"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ3Npbicuc3ltYm9saWNQcmltaXRpdmUoW3NlbGZdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("sin", [_self]);
  }, ["self"]),
], [
  ["sqrt", "squareRoot"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ3NxcnQnLnN5bWJvbGljUHJpbWl0aXZlKFtzZWxmXSkgLyog4oiaICovCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("sqrt", [_self]);
  }, ["self"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc051bWVyaWNDb25zdGFudCgwKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJJ3N1YnRyYWN0Jy5zeW1ib2xpY1ByaW1pdGl2ZShbc2VsZiwgb3BlcmFuZF0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isNumericConstant_2(_operand, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _symbolicPrimitive_2("subtract", [_self, _operand]);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["tan"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ3Rhbicuc3ltYm9saWNQcmltaXRpdmUoW3NlbGZdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("tan", [_self]);
  }, ["self"]),
], [
  ["times", "asterisk"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc051bWVyaWNDb25zdGFudCgxKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJJ3RpbWVzJy5zeW1ib2xpY1ByaW1pdGl2ZShbc2VsZiwgb3BlcmFuZF0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isNumericConstant_2(_operand, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _symbolicPrimitive_2("times", [_self, _operand]);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["truncate"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ3RydW5jYXRlJy5zeW1ib2xpY1ByaW1pdGl2ZShbc2VsZl0pCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _symbolicPrimitive_2("truncate", [_self]);
  }, ["self"]),
]]);
_declareType_6(
  "Symbol",
  false,
  "SymbolicExpression",
  [
    "@Object",
    "@Store",
    "@Number",
    "@SymbolicObject",
    "@SymbolicBoolean",
    "@SymbolicCompare",
    "@SymbolicNumber",
  ],
  ["name"],
  "String",
);
_declareMethodList_3(["Symbol"], "SymbolicExpression", [[
  ["isEqualSymbolicExpression"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgPT0gYW5PYmplY3QKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _equalsSignEqualsSign_2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["operatorName"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG5hbWUgPSBzZWxmLm5hbWU7CgkJbmFtZS5zcGxPcGVyYXRvclN5bWJvbFRva2VuLmlmTmlsIHsKCQkJbmFtZQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _name = _name_1(_self);
    return _ifNil_2(
      _splOperatorSymbolToken_1(_name),
      sl.annotateFunction(function () {
        /* Statements */
        return _name;
      }, []),
    );
  }, ["self"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vcGVyYXRvck5hbWUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _operatorName_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "SymbolicExpression", [[
  ["symbolDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3N5bWJvbERpY3Rpb25hcnknKSB7CgkJCVJlY29yZCgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "symbolDictionary",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_0();
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "SymbolicExpression", [[
  ["Symbol"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnN5bWJvbERpY3Rpb25hcnkuYXRJZkFic2VudFB1dCEoc2VsZikgewoJCQl1bmNoZWNrZWRTeW1ib2woc2VsZikKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atIfAbsentPutInPlace_3(
      _symbolDictionary_1(_system),
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedSymbol_1(_self);
      }, []),
    );
  }, ["self"]),
]]);
_declareType_6(
  "SymbolicExpression",
  false,
  "SymbolicExpression",
  [
    "@Object",
    "@Store",
    "@Number",
    "@SymbolicObject",
    "@SymbolicBoolean",
    "@SymbolicCompare",
    "@SymbolicNumber",
    "@Do",
  ],
  ["operator", "operands"],
  null,
);
_declareMethodList_3(["SymbolicExpression"], "SymbolicExpression", [[
  ["Tree"],
  ["self"],
  "eyA6c2VsZiB8CgkJVHJlZSgKCQkJc2VsZi5vcGVyYXRvciwKCQkJc2VsZi5vcGVyYW5kcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJZWFjaC5pc1N5bWJvbGljRXhwcmVzc2lvbi5pZiB7CgkJCQkJZWFjaC5UcmVlCgkJCQl9IHsKCQkJCQlUcmVlKGVhY2gsIFtdKQoJCQkJfQoJCQl9CgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Tree_2(
      _operator_1(_self),
      _collect_2(
        _operands_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _if_3(
            _isSymbolicExpression_1(_each),
            sl.annotateFunction(function () {
              /* Statements */
              return _Tree_1(_each);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _Tree_2(_each, []);
            }, []),
          );
        }, ["each"]),
      ),
    );
  }, ["self"]),
], [
  ["commonSubexpressions"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBhbGwgPSBVbnNvcnRlZFNldCgpOwoJCWxldCBjb21tb24gPSBVbnNvcnRlZFNldCgpOwoJCWFsbC5jb21wYXJhdG9yIDo9IGFGdW5jdGlvbi8yOwoJCWNvbW1vbi5jb21wYXJhdG9yIDo9IGFGdW5jdGlvbi8yOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWVhY2guaXNTeW1ib2xpY0V4cHJlc3Npb24uaWZUcnVlIHsKCQkJCWFsbC5pbmNsdWRlcyhlYWNoKS5pZiB7CgkJCQkJY29tbW9uLnVuY2hlY2tlZEluY2x1ZGUhKGVhY2gpCgkJCQl9IHsKCQkJCQlhbGwudW5jaGVja2VkSW5jbHVkZSEoZWFjaCkKCQkJCX0KCQkJfQoJCX07CgkJY29tbW9uLkxpc3QKCX0=",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    let _all = _UnsortedSet_0();
    let _common = _UnsortedSet_0();
    _comparatorMutateInPlace_2(_all, _aFunction_2);
    _comparatorMutateInPlace_2(_common, _aFunction_2);
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _isSymbolicExpression_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _includes_2(_all, _each),
              sl.annotateFunction(function () {
                /* Statements */
                return _uncheckedIncludeInPlace_2(_common, _each);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _uncheckedIncludeInPlace_2(_all, _each);
              }, []),
            );
          }, []),
        );
      }, ["each"]),
    );
    return _List_1(_common);
  }, ["self", "aFunction/2"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWFGdW5jdGlvbihzZWxmKTsKCQlzZWxmLm9wZXJhdG9yLmlzU3ltYm9saWNFeHByZXNzaW9uLmlmIHsKCQkJc2VsZi5vcGVyYXRvci5kbyhhRnVuY3Rpb24vMSkKCQl9IHsKCQkJYUZ1bmN0aW9uKHNlbGYub3BlcmF0b3IpCgkJfTsKCQlzZWxmLm9wZXJhbmRzLmRvIHsgOmVhY2ggfAoJCQllYWNoLmlzU3ltYm9saWNFeHByZXNzaW9uLmlmIHsKCQkJCWVhY2guZG8oYUZ1bmN0aW9uLzEpCgkJCX0gewoJCQkJYUZ1bmN0aW9uKGVhY2gpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    _aFunction_1(_self);
    _if_3(
      _isSymbolicExpression_1(_operator_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _do_2(_operator_1(_self), _aFunction_1);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_1(_operator_1(_self));
      }, []),
    );
    return _do_2(
      _operands_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _isSymbolicExpression_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _do_2(_each, _aFunction_1);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_1(_each);
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["isEqualSymbolicExpression"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzU3ltYm9saWNFeHByZXNzaW9uICYgewoJCQlzZWxmLm9wZXJhdG9yLmlzRXF1YWxTeW1ib2xpY0V4cHJlc3Npb24oYW5PYmplY3Qub3BlcmF0b3IpICYgewoJCQkJbGV0IG0gPSBzZWxmLm9wZXJhbmRzLnNpemU7CgkJCQlsZXQgbiA9IGFuT2JqZWN0Lm9wZXJhbmRzLnNpemU7CgkJCQltID0gbiAmIHsKCQkJCQkxLnRvKG0pLmFsbFNhdGlzZnkgeyA6aSB8CgkJCQkJCWxldCBwID0gc2VsZi5vcGVyYW5kc1tpXTsKCQkJCQkJbGV0IHEgPSBhbk9iamVjdC5vcGVyYW5kc1tpXTsKCQkJCQkJcC5pc0VxdWFsU3ltYm9saWNFeHByZXNzaW9uKHEpCgkJCQkJfQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _ampersand_2(
      _isSymbolicExpression_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isEqualSymbolicExpression_2(
            _operator_1(_self),
            _operator_1(_anObject),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = _size_1(_operands_1(_self));
            let _n = _size_1(_operands_1(_anObject));
            return _ampersand_2(
              _equalsSign_2(_m, _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _allSatisfy_2(
                  _to_2(1n, _m),
                  sl.annotateFunction(function (_i) {
                    /* Statements */
                    let _p = _at_2(_operands_1(_self), _i);
                    let _q = _at_2(_operands_1(_anObject), _i);
                    return _isEqualSymbolicExpression_2(_p, _q);
                  }, ["i"]),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG9wZXJhdG9yID0gc2VsZi5vcGVyYXRvcjsKCQlsZXQgbGhzID0gb3BlcmF0b3IuaXNTeW1ib2wuaWYgewoJCQlvcGVyYXRvci5vcGVyYXRvck5hbWUKCQl9IHsKCQkJb3BlcmF0b3IucHJpbnRTdHJpbmcKCQl9OwoJCXNlbGYub3BlcmFuZHMuaXNFbXB0eS5pZiB7CgkJCScoJSknLmZvcm1hdChbbGhzXSkKCQl9IHsKCQkJJyglICUpJy5mb3JtYXQoCgkJCQlbCgkJCQkJbGhzLAoJCQkJCXNlbGYub3BlcmFuZHMuY29sbGVjdCB7IDplYWNoIHwKCQkJCQkJZWFjaC5pc0Zsb2F0LmlmIHsKCQkJCQkJCWVhY2gucmVjb2duaXNlU3ltYm9saWNFeHByZXNzaW9uCgkJCQkJCX0gewoJCQkJCQkJZWFjaAoJCQkJCQl9LmNvbmNpc2VQcmludFN0cmluZwoJCQkJCX0udW53b3JkcwoJCQkJXQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _operator = _operator_1(_self);
    let _lhs = _if_3(
      _isSymbol_1(_operator),
      sl.annotateFunction(function () {
        /* Statements */
        return _operatorName_1(_operator);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _printString_1(_operator);
      }, []),
    );
    return _if_3(
      _isEmpty_1(_operands_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _format_2("(%)", [_lhs]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _format_2("(% %)", [
          _lhs,
          _unwords_1(
            _collect_2(
              _operands_1(_self),
              sl.annotateFunction(function (_each) {
                /* Statements */
                return _concisePrintString_1(
                  _if_3(
                    _isFloat_1(_each),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _recogniseSymbolicExpression_1(_each);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _each;
                    }, []),
                  ),
                );
              }, ["each"]),
            ),
          ),
        ]);
      }, []),
    );
  }, ["self"]),
], [
  ["simplifyConstantMath"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYub3BlcmFuZHMuc2l6ZSA9IDIpLmlmIHsKCQkJbGV0IFtwLCBxXSA9IHNlbGYub3BlcmFuZHM7CgkJCWxldCBzaW1wbGlmeSA9IHsgOmsgfAoJCQkJcC5pc051bWVyaWNDb25zdGFudChrKS5pZiB7CgkJCQkJcQoJCQkJfSB7CgkJCQkJcS5pc051bWVyaWNDb25zdGFudChrKS5pZiB7CgkJCQkJCXAKCQkJCQl9IHsKCQkJCQkJc2VsZgoJCQkJCX0KCQkJCX0KCQkJfTsKCQkJc2VsZi5vcGVyYXRvci5uYW1lLmNhc2VPZigKCQkJCVsKCQkJCQkncGx1cycgLT4geyBzaW1wbGlmeSgwKSB9LAoJCQkJCSd0aW1lcycgLT4geyBzaW1wbGlmeSgxKSB9CgkJCQldCgkJCSkgewoJCQkJc2VsZgoJCQl9CgkJfSB7CgkJCXNlbGYKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_operands_1(_self)), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_operands_1(_self), 2n);
        let _p = _at_2(__SplVar1, 1n);
        let _q = _at_2(__SplVar1, 2n);
        let _simplify_1 = sl.annotateFunction(function (_k) {
          /* Statements */
          return _if_3(
            _isNumericConstant_2(_p, _k),
            sl.annotateFunction(function () {
              /* Statements */
              return _q;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _isNumericConstant_2(_q, _k),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _p;
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _self;
                }, []),
              );
            }, []),
          );
        }, ["k"]);
        sl.splArityCheck(_simplify_1, 1, "Initializer: _simplify_1");
        return _caseOf_3(
          _name_1(_operator_1(_self)),
          [
            _hyphenMinusGreaterThanSign_2(
              "plus",
              sl.annotateFunction(function () {
                /* Statements */
                return _simplify_1(0n);
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              "times",
              sl.annotateFunction(function () {
                /* Statements */
                return _simplify_1(1n);
              }, []),
            ),
          ],
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["SymbolicExpression", "Symbol"], "SymbolicExpression", [[
  ["SymbolicExpression"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCW5ld1N5bWJvbGljRXhwcmVzc2lvbigpLmluaXRpYWxpemVTbG90cyhzZWxmLCBhTGlzdCkKCX0=",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _initializeSlots_3(_newSymbolicExpression_0(), _self, _aList);
  }, ["self", "aList"]),
]]);
_declareMethodList_3(["String"], "SymbolicExpression", [[
  ["SymbolicExpression"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCVN5bWJvbGljRXhwcmVzc2lvbihTeW1ib2woc2VsZiksIGFMaXN0KQoJfQ==",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _SymbolicExpression_2(_Symbol_1(_self), _aList);
  }, ["self", "aList"]),
], [
  ["symbolicBinaryPrimitive"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6aSA6aiB8CgkJCXNlbGYuc3ltYm9saWNQcmltaXRpdmUoW2ksIGpdKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_i, _j) {
      /* Statements */
      return _symbolicPrimitive_2(_self, [_i, _j]);
    }, ["i", "j"]);
  }, ["self"]),
], [
  ["symbolicPrimitive"],
  ["self", "operands"],
  "eyA6c2VsZiA6b3BlcmFuZHMgfAoJCW9wZXJhbmRzLmFueVNhdGlzZnkoaXNMaXN0LzEpLmlmIHsKCQkJb3BlcmFuZHMubXVsdGlwbGVDaGFubmVsRXhwYW5kLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQlTeW1ib2xpY0V4cHJlc3Npb24oc2VsZiwgZWFjaCkKCQkJfQoJCX0gewoJCQlTeW1ib2xpY0V4cHJlc3Npb24oc2VsZiwgb3BlcmFuZHMpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operands) {
    /* Statements */
    return _if_3(
      _anySatisfy_2(_operands, _isList_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _multipleChannelExpand_1(_operands),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _SymbolicExpression_2(_self, _each);
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _SymbolicExpression_2(_self, _operands);
      }, []),
    );
  }, ["self", "operands"]),
], [
  ["symbolicUnaryPrimitive"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6aSB8CgkJCXNlbGYuc3ltYm9saWNQcmltaXRpdmUoW2ldKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_i) {
      /* Statements */
      return _symbolicPrimitive_2(_self, [_i]);
    }, ["i"]);
  }, ["self"]),
]]);
_declareMethodList_3(["Function"], "SymbolicExpression", [[
  ["SymbolicExpression"],
  ["self", "parameterNames"],
  "eyA6c2VsZiA6cGFyYW1ldGVyTmFtZXMgfAoJCShzZWxmLmFyZ3VtZW50Q291bnQgPSBwYXJhbWV0ZXJOYW1lcy5zaXplKS5pZiB7CgkJCXNlbGYuYXBwbHlMaXN0KHBhcmFtZXRlck5hbWVzLmNvbGxlY3QoU3ltYm9sLzEpKQoJCX0gewoJCQlzZWxmLmVycm9yKCdTeW1ib2xpY0V4cHJlc3Npb246IGFyaXR5IGVycm9yJywgW3BhcmFtZXRlck5hbWVzXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _parameterNames) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_argumentCount_1(_self), _size_1(_parameterNames)),
      sl.annotateFunction(function () {
        /* Statements */
        return _applyList_2(_self, _collect_2(_parameterNames, _Symbol_1));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "SymbolicExpression: arity error", [
          _parameterNames,
        ]);
      }, []),
    );
  }, ["self", "parameterNames"]),
], [
  ["SymbolicExpression"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5TeW1ib2xpY0V4cHJlc3Npb24oCgkJCSdncmVlaycubmFtZWRBbHBoYWJldC50YWtlKHNlbGYuYXJndW1lbnRDb3VudCkKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _SymbolicExpression_2(
      _self,
      _take_2(_namedAlphabet_1("greek"), _argumentCount_1(_self)),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "SymbolicExpression", [[
  ["isEqualSymbolicExpression"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgPT0gYW5PYmplY3QKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _equalsSignEqualsSign_2(_self, _anObject);
  }, ["self", "anObject"]),
]]);
_declareMethodList_3(["Float"], "SymbolicExpression", [[
  ["recogniseSymbolicExpression"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXNlT2YoCgkJCVsKCQkJCTEucGkgLT4geyBTeW1ib2woJ8+AJykgfSwKCQkJCTIucGkgLT4geyAyICogU3ltYm9sKCfPgCcpIH0KCQkJXQoJCSkgewoJCQlzZWxmCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _self,
      [
        _hyphenMinusGreaterThanSign_2(
          _pi_1(1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _Symbol_1("π");
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          _pi_1(2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(2n, _Symbol_1("π"));
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self"]),
]]);
