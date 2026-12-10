/*  Requires: Float List  */

_declareType_6(
  "ComplexInterval",
  false,
  "ComplexInterval",
  ["@Object", "@Store", "@Equal"],
  ["lowerLeft", "upperRight"],
  "Complex",
);
_declareMethodList_3(["ComplexInterval"], "ComplexInterval", [[
  ["between"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6eiB8CgkJCXouaXNCZXR3ZWVuVXNpbmcoCgkJCQlzZWxmLmxvd2VyTGVmdCwKCQkJCXNlbGYudXBwZXJSaWdodCwKCQkJCXByZWNlZGVzT3JFcXVhbC8yCgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_z) {
      /* Statements */
      return _isBetweenUsing_4(
        _z,
        _lowerLeft_1(_self),
        _upperRight_1(_self),
        _precedesOrEqual_2,
      );
    }, ["z"]);
  }, ["self"]),
], [
  ["center", "midpoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYubG93ZXJMZWZ0LnJlYWxJbWFnaW5hcnk7CgkJbGV0IFtjLCBkXSA9IHNlbGYudXBwZXJSaWdodC5yZWFsSW1hZ2luYXJ5OwoJCUNvbXBsZXgoCgkJCShhICsgYykgLyAyLjAsCgkJCShiICsgZCkgLyAyLjAKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(
      _realImaginary_1(_lowerLeft_1(_self)),
      2n,
    );
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let __SplVar2 = _assertIsOfSize_2(
      _realImaginary_1(_upperRight_1(_self)),
      2n,
    );
    let _c = _at_2(__SplVar2, 1n);
    let _d = _at_2(__SplVar2, 2n);
    return _Complex_2(
      _solidus_2(_plusSign_2(_a, _c), 2.0),
      _solidus_2(_plusSign_2(_b, _d), 2.0),
    );
  }, ["self"]),
], [
  ["checkComplexInterval"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb3dlckxlZnQucHJlY2VkZXNPckVxdWFsKAoJCQlzZWxmLnVwcGVyUmlnaHQKCQkpLmlmRmFsc2UgewoJCQlzZWxmLmVycm9yKCdjaGVja0NvbXBsZXhJbnRlcnZhbCcpCgkJfTsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifFalse_2(
      _precedesOrEqual_2(_lowerLeft_1(_self), _upperRight_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "checkComplexInterval");
      }, []),
    );
    return _self;
  }, ["self"]),
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saXRlcmFsUHJpbnRTdHJpbmdVc2luZyhjb25jaXNlUHJpbnRTdHJpbmcvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _literalPrintStringUsing_2(_self, _concisePrintString_1);
  }, ["self"]),
], [
  ["discretize"],
  ["self", "size", "aFunction/1"],
  "eyA6c2VsZiA6c2l6ZSA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZGlzY3JldGl6ZShzaXplKS5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmNvbGxlY3QoYUZ1bmN0aW9uLzEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _size, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _size, _aFunction_1",
    ); /* Statements */
    return _collect_2(
      _discretize_2(_self, _size),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _collect_2(_each, _aFunction_1);
      }, ["each"]),
    );
  }, ["self", "size", "aFunction/1"]),
], [
  ["discretize"],
  ["self", "size"],
  "eyA6c2VsZiA6c2l6ZSB8CgkJbGV0IFthLCBiXSA9IHNlbGYubG93ZXJMZWZ0LnJlYWxJbWFnaW5hcnk7CgkJbGV0IFtjLCBkXSA9IHNlbGYudXBwZXJSaWdodC5yZWFsSW1hZ2luYXJ5OwoJCWxldCBbeSwgeF0gPSBzaXplOwoJCShiIC0tIGQpLmRpc2NyZXRpemUoeSkuY29sbGVjdCB7IDpwIHwKCQkJKGEgLS0gYykuZGlzY3JldGl6ZSh4KS5jb2xsZWN0IHsgOnEgfAoJCQkJQ29tcGxleChxLCBwKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(
      _realImaginary_1(_lowerLeft_1(_self)),
      2n,
    );
    let _a = _at_2(__SplVar3, 1n);
    let _b = _at_2(__SplVar3, 2n);
    let __SplVar4 = _assertIsOfSize_2(
      _realImaginary_1(_upperRight_1(_self)),
      2n,
    );
    let _c = _at_2(__SplVar4, 1n);
    let _d = _at_2(__SplVar4, 2n);
    let __SplVar5 = _assertIsOfSize_2(_size, 2n);
    let _y = _at_2(__SplVar5, 1n);
    let _x = _at_2(__SplVar5, 2n);
    return _collect_2(
      _discretize_2(_hyphenMinusHyphenMinus_2(_b, _d), _y),
      sl.annotateFunction(function (_p) {
        /* Statements */
        return _collect_2(
          _discretize_2(_hyphenMinusHyphenMinus_2(_a, _c), _x),
          sl.annotateFunction(function (_q) {
            /* Statements */
            return _Complex_2(_q, _p);
          }, ["q"]),
        );
      }, ["p"]),
    );
  }, ["self", "size"]),
], [
  ["endPoints"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYubG93ZXJMZWZ0LCBzZWxmLnVwcGVyUmlnaHRdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_lowerLeft_1(_self), _upperRight_1(_self)];
  }, ["self"]),
], [
  ["includes"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0JldHdlZW5Vc2luZyhzZWxmLmxvd2VyTGVmdCwgc2VsZi51cHBlclJpZ2h0LCBwcmVjZWRlc09yRXF1YWwvMikKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _isBetweenUsing_4(
      _operand,
      _lowerLeft_1(_self),
      _upperRight_1(_self),
      _precedesOrEqual_2,
    );
  }, ["self", "operand"]),
], [
  ["isEqualBy"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCW9wZXJhbmQuaXNDb21wbGV4SW50ZXJ2YWwgJiB7CgkJCWFGdW5jdGlvbihzZWxmLmxvd2VyTGVmdCwgb3BlcmFuZC5sb3dlckxlZnQpICYgewoJCQkJYUZ1bmN0aW9uKHNlbGYudXBwZXJSaWdodCwgb3BlcmFuZC51cHBlclJpZ2h0KQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isComplexInterval_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _aFunction_2(_lowerLeft_1(_self), _lowerLeft_1(_operand)),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_2(_upperRight_1(_self), _upperRight_1(_operand));
          }, []),
        );
      }, []),
    );
  }, ["self", "operand", "aFunction/2"]),
], [
  ["isIntersecting"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi51cHBlclJpZ2h0ID4gb3BlcmFuZC5sb3dlckxlZnQgfCB7CgkJCW9wZXJhbmQudXBwZXJSaWdodCA+IHNlbGYubG93ZXJMZWZ0CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _verticalLine_2(
      _greaterThanSign_2(_upperRight_1(_self), _lowerLeft_1(_operand)),
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_upperRight_1(_operand), _lowerLeft_1(_self));
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["literalPrintStringUsing"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCScoJSAtLSAlKScuZm9ybWF0KAoJCQlbCgkJCQlhRnVuY3Rpb24oc2VsZi5sb3dlckxlZnQpLAoJCQkJYUZ1bmN0aW9uKHNlbGYudXBwZXJSaWdodCkKCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _format_2("(% -- %)", [
      _aFunction_1(_lowerLeft_1(_self)),
      _aFunction_1(_upperRight_1(_self)),
    ]);
  }, ["self", "aFunction/1"]),
], [
  ["lowerBound", "infimum"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb3dlckxlZnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lowerLeft_1(_self);
  }, ["self"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saXRlcmFsUHJpbnRTdHJpbmdVc2luZyhwcmludFN0cmluZy8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _literalPrintStringUsing_2(_self, _printString_1);
  }, ["self"]),
], [
  ["randomElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnJhbmRvbUNvbXBsZXgoW3NlbGYubG93ZXJMZWZ0LCBzZWxmLnVwcGVyUmlnaHRdLCBbXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _randomComplex_3(_system, [
      _lowerLeft_1(_self),
      _upperRight_1(_self),
    ], []);
  }, ["self"]),
], [
  ["subdivide"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5kaXNjcmV0aXplKG4gKyAxTCkKCX0=",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _discretize_2(_self, _plusSign_2(_n, 1n));
  }, ["self", "n"]),
], [
  ["upperBound", "supremum"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51cHBlckxlZnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _upperLeft_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Complex"], "ComplexInterval", [[
  ["ComplexInterval", "hyphenMinusHyphenMinus"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJYi5pc0NvbXBsZXguaWYgewoJCQl1bmNoZWNrZWRDb21wbGV4SW50ZXJ2YWwoYSwgYikuY2hlY2tDb21wbGV4SW50ZXJ2YWwKCQl9IHsKCQkJYi5hZGFwdFRvQ29tcGxleEFuZEFwcGx5KGEsIENvbXBsZXhJbnRlcnZhbC8yKQoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _if_3(
      _isComplex_1(_b),
      sl.annotateFunction(function () {
        /* Statements */
        return _checkComplexInterval_1(_uncheckedComplexInterval_2(_a, _b));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToComplexAndApply_3(_b, _a, _ComplexInterval_2);
      }, []),
    );
  }, ["a", "b"]),
], [
  ["adaptToComplexIntervalAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihvcGVyYW5kLCBDb21wbGV4SW50ZXJ2YWwoc2VsZiwgc2VsZikpCgl9",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_operand, _ComplexInterval_2(_self, _self));
  }, ["self", "operand", "aFunction/2"]),
], [
  ["centeredComplexInterval"],
  ["center", "range"],
  "eyA6Y2VudGVyIDpyYW5nZSB8CgkJQ29tcGxleEludGVydmFsKGNlbnRlciAtIHJhbmdlLCBjZW50ZXIgKyByYW5nZSkKCX0=",
  sl.annotateFunction(function (_center, _range) {
    /* Statements */
    return _ComplexInterval_2(
      _hyphenMinus_2(_center, _range),
      _plusSign_2(_center, _range),
    );
  }, ["center", "range"]),
]]);
_declareMethodList_3(["List"], "ComplexInterval", [[
  ["ComplexInterval"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5hZGFwdFRvQ29sbGVjdGlvbkFuZEFwcGx5KHNlbGYsIENvbXBsZXhJbnRlcnZhbC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_operand, _self, _ComplexInterval_2);
  }, ["self", "operand"]),
], [
  ["centeredComplexInterval"],
  ["center", "range"],
  "eyA6Y2VudGVyIDpyYW5nZSB8CgkJcmFuZ2UuYWRhcHRUb0NvbGxlY3Rpb25BbmRBcHBseShjZW50ZXIsIGNlbnRlcmVkQ29tcGxleEludGVydmFsLzIpCgl9",
  sl.annotateFunction(function (_center, _range) {
    /* Statements */
    return _adaptToCollectionAndApply_3(
      _range,
      _center,
      _centeredComplexInterval_2,
    );
  }, ["center", "range"]),
]]);
