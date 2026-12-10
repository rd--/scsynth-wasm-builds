_declareType_6(
  "EisensteinInteger",
  false,
  "EisensteinInteger",
  ["@Object", "@Store", "@Equal"],
  ["a", "b"],
  "Integer",
);
_declareMethodList_3(["EisensteinInteger"], "EisensteinInteger", [[
  ["absoluteValue", "abs"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50b0NvbXBsZXguYWJzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _abs_1(_toComplex_1(_self));
  }, ["self"]),
], [
  ["adaptToComplexAndApply"],
  ["self", "aComplexNumber", "aFunction/2"],
  "eyA6c2VsZiA6YUNvbXBsZXhOdW1iZXIgOmFGdW5jdGlvbi8yIHwKCQlhRnVuY3Rpb24oCgkJCWFDb21wbGV4TnVtYmVyLAoJCQlzZWxmLmVpc2Vuc3RlaW5JbnRlZ2VyVG9Db21wbGV4CgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _aComplexNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aComplexNumber, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_aComplexNumber, _eisensteinIntegerToComplex_1(_self));
  }, ["self", "aComplexNumber", "aFunction/2"]),
], [
  ["components"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuYSwgc2VsZi5iXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_a_1(_self), _b_1(_self)];
  }, ["self"]),
], [
  ["conjugate"],
  ["self"],
  "eyA6c2VsZiB8CgkJRWlzZW5zdGVpbkludGVnZXIoCgkJCTAgLSBzZWxmLmEgLSAxLAoJCQkwIC0gc2VsZi5iCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _EisensteinInteger_2(
      _hyphenMinus_2(_hyphenMinus_2(0n, _a_1(_self)), 1n),
      _hyphenMinus_2(0n, _b_1(_self)),
    );
  }, ["self"]),
], [
  ["imaginary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iICogMy5zcXJ0IC8gMgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_asterisk_2(_b_1(_self), _sqrt_1(3n)), 2n);
  }, ["self"]),
], [
  ["isPrime"],
  ["self"],
  "eyA6c2VsZiB8CgkJaXNFaXNlbnN0ZWluUHJpbWUoc2VsZi5hLCBzZWxmLmIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isEisensteinPrime_2(_a_1(_self), _b_1(_self));
  }, ["self"]),
], [
  ["norm"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmE7CgkJbGV0IGIgPSBzZWxmLmI7CgkJKGEgKiBhKSAtIChhICogYikgKyAoYiAqIGIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _a_1(_self);
    let _b = _b_1(_self);
    return _plusSign_2(
      _hyphenMinus_2(_asterisk_2(_a, _a), _asterisk_2(_a, _b)),
      _asterisk_2(_b, _b),
    );
  }, ["self"]),
], [
  ["real"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hIC0gKHNlbGYuYiAvIDIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_a_1(_self), _solidus_2(_b_1(_self), 2n));
  }, ["self"]),
], [
  ["realImaginary"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYucmVhbCwgc2VsZi5pbWFnaW5hcnldCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_real_1(_self), _imaginary_1(_self)];
  }, ["self"]),
], [
  ["times", "asterisk"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0Vpc2Vuc3RlaW5JbnRlZ2VyLmlmIHsKCQkJbGV0IFthLCBiXSA9IHNlbGYuY29tcG9uZW50czsKCQkJbGV0IFtjLCBkXSA9IG9wZXJhbmQuY29tcG9uZW50czsKCQkJRWlzZW5zdGVpbkludGVnZXIoCgkJCQkoYSAqIGMpIC0gKGIgKiBkKSwKCQkJCShiICogYykgKyAoYSAqIGQpIC0gKGIgKiBkKQoJCQkpCgkJfSB7CgkJCXNlbGYuZWlzZW5zdGVpbkludGVnZXJUb0NvbXBsZXggKiBvcGVyYW5kCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isEisensteinInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_components_1(_self), 2n);
        let _a = _at_2(__SplVar1, 1n);
        let _b = _at_2(__SplVar1, 2n);
        let __SplVar2 = _assertIsOfSize_2(_components_1(_operand), 2n);
        let _c = _at_2(__SplVar2, 1n);
        let _d = _at_2(__SplVar2, 2n);
        return _EisensteinInteger_2(
          _hyphenMinus_2(_asterisk_2(_a, _c), _asterisk_2(_b, _d)),
          _hyphenMinus_2(
            _plusSign_2(_asterisk_2(_b, _c), _asterisk_2(_a, _d)),
            _asterisk_2(_b, _d),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_eisensteinIntegerToComplex_1(_self), _operand);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["toComplex", "eisensteinIntegerToComplex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hICsgc2VsZi5iLmVpc2Vuc3RlaW5PbWVnYQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_a_1(_self), _eisensteinOmega_1(_b_1(_self)));
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "EisensteinInteger", [[
  ["EisensteinInteger"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJYi5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWYgewoJCQl1bmNoZWNrZWRFaXNlbnN0ZWluSW50ZWdlcigKCQkJCUludGVnZXIoYSksCgkJCQlJbnRlZ2VyKGIpCgkJCSkKCQl9IHsKCQkJYi5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KGEsIEVpc2Vuc3RlaW5JbnRlZ2VyLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_b),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedEisensteinInteger_2(_Integer_1(_a), _Integer_1(_b));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_b, _a, _EisensteinInteger_2);
      }, []),
    );
  }, ["a", "b"]),
], [
  ["eisensteinOmega"],
  ["n"],
  "eyA6biBJbnRlZ2VyIHwKCQkvKiBsZXQgb21lZ2EgPSAoLTEgKyAoMEoxICogMy5zcXJ0KSkgLyAyOyAqLwoJCWxldCBvbWVnYSA9IC0wLjVKMC44NjYwMjU0MDM3ODQ0Mzg2OwoJCW4gKiBvbWVnYQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    _n = _Integer_1(_n);
    let _omega = _Complex_2(-0.5, 0.8660254037844386);
    return _asterisk_2(_n, _omega);
  }, ["n"]),
], [
  ["isEisensteinPrime"],
  ["a", "b"],
  "eyA6YSBJbnRlZ2VyIDpiIEludGVnZXIgfAoJCSgKCQkJYSA9IDAgfCB7CgkJCQliID0gMCB8IHsKCQkJCQlhID0gYgoJCQkJfQoJCQl9CgkJKS5pZiB7CgkJCWxldCBjID0gYS5hYnMubWF4KGIuYWJzKTsKCQkJYy5pc1ByaW1lICYgewoJCQkJYyAlIDNMID0gMkwKCQkJfQoJCX0gewoJCQlsZXQgbiA9IChhICogYSkgKyAoYiAqIGIpIC0gKGEgKiBiKTsKCQkJbi5pc1ByaW1lCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    _a = _Integer_1(_a);
    _b = _Integer_1(_b);
    return _if_3(
      _verticalLine_2(
        _equalsSign_2(_a, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _verticalLine_2(
            _equalsSign_2(_b, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_a, _b);
            }, []),
          );
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _max_2(_abs_1(_a), _abs_1(_b));
        return _ampersand_2(
          _isPrime_1(_c),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_percentSign_2(_c, 3n), 2n);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _hyphenMinus_2(
          _plusSign_2(_asterisk_2(_a, _a), _asterisk_2(_b, _b)),
          _asterisk_2(_a, _b),
        );
        return _isPrime_1(_n);
      }, []),
    );
  }, ["a", "b"]),
]]);
_declareMethodList_3(["@Sequence"], "EisensteinInteger", [[
  ["EisensteinInteger"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJYi5hZGFwdFRvQ29sbGVjdGlvbkFuZEFwcGx5KGEsIEVpc2Vuc3RlaW5JbnRlZ2VyLzIpCgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_b, _a, _EisensteinInteger_2);
  }, ["a", "b"]),
]]);
_declareMethodList_3(["List"], "EisensteinInteger", [[
  ["EisensteinInteger", "arrayToEisensteinInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCWxldCBbYSwgYl0gPSBlYWNoOwoJCQlFaXNlbnN0ZWluSW50ZWdlcihhLCBiKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar3 = _assertIsOfSize_2(_each, 2n);
        let _a = _at_2(__SplVar3, 1n);
        let _b = _at_2(__SplVar3, 2n);
        return _EisensteinInteger_2(_a, _b);
      }, ["each"]),
    );
  }, ["self"]),
]]);
