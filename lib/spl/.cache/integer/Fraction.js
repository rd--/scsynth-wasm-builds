_declareType_6(
  "Fraction",
  false,
  "Fraction",
  [
    "@Object",
    "@Store",
    "@Copy",
    "@Equal",
    "@Compare",
    "@Number",
    "@ImplicitFloat",
    "@ImplicitInteger",
  ],
  ["numerator", "denominator"],
  "Integer",
);
_declareMethodList_3(["Fraction"], "Fraction", [[
  ["Float", "F", "fractionToFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZi5udW1lcmF0b3IpCgkJLwoJCUZsb2F0KHNlbGYuZGVub21pbmF0b3IpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(
      _Float_1(_numerator_1(_self)),
      _Float_1(_denominator_1(_self)),
    );
  }, ["self"]),
], [
  ["I"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQ29tcGxleCgKCQkJMC4wLAoJCQlGbG9hdChzZWxmKQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedComplex_2(0.0, _Float_1(_self));
  }, ["self"]),
], [
  ["Integer", "L", "fractionToInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZW5vbWluYXRvci5pc09uZS5pZiB7CgkJCXNlbGYubnVtZXJhdG9yCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0ZyYWN0aW9uPj5JbnRlZ2VyOiBub3QgaW50ZWdlcicpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_denominator_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _numerator_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Fraction>>Integer: not integer");
      }, []),
    );
  }, ["self"]),
], [
  ["Record", "fractionToRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJKAoJCQludW1lcmF0b3I6IHNlbGYubnVtZXJhdG9yLkludGVnZXIsCgkJCWRlbm9taW5hdG9yOiBzZWxmLmRlbm9taW5hdG9yLkludGVnZXIKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([["numerator", _Integer_1(_numerator_1(_self))], [
      "denominator",
      _Integer_1(_denominator_1(_self)),
    ]]);
  }, ["self"]),
], [
  ["SmallInteger", "fractionToSmallInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJU21hbGxJbnRlZ2VyKEludGVnZXIoc2VsZikpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _SmallInteger_1(_Integer_1(_self));
  }, ["self"]),
], [
  ["adaptToIntegerAndApply"],
  ["self", "anInteger", "aFunction/2"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphRnVuY3Rpb24vMiB8CgkJYUZ1bmN0aW9uKAoJCQl1bmNoZWNrZWRGcmFjdGlvbigKCQkJCUludGVnZXIoYW5JbnRlZ2VyKSwKCQkJCTFMCgkJCSksCgkJCXNlbGYKCQkpCgl9",
  sl.annotateFunction(function (_self, _anInteger, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anInteger, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(
      _uncheckedFraction_2(_Integer_1(_anInteger), 1n),
      _self,
    );
  }, ["self", "anInteger", "aFunction/2"]),
], [
  ["adaptToNumberAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCS8qIE1vZGVsOiBTbWFsbEludGVnZXIgfCBJbnRlZ2VyICovCgkJYUZ1bmN0aW9uKAoJCQlvcGVyYW5kLAoJCQlGbG9hdChzZWxmKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_operand, _Float_1(_self));
  }, ["self", "operand", "aFunction/2"]),
], [
  ["arithmeticDerivative"],
  ["n"],
  "eyA6biB8CgkJbi5hYnMuaXNaZXJvT3JPbmUuaWYgewoJCQluLnplcm8KCQl9IHsKCQkJKG4gPCAwKS5pZiB7CgkJCQluLm5lZ2F0ZS5hcml0aG1ldGljRGVyaXZhdGl2ZS5uZWdhdGUKCQkJfSB7CgkJCQlsZXQgZiA9IG4uZmFjdG9ySW50ZWdlcjsKCQkJCWxldCBhID0gZi5jb2xsZWN0IHsgOnggfAoJCQkJCUZyYWN0aW9uKHhbMl0sIHhbMV0pCgkJCQl9LnN1bTsKCQkJCWEgKiBuCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isZeroOrOne_1(_abs_1(_n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _zero_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_n, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _negate_1(_arithmeticDerivative_1(_negate_1(_n)));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _f = _factorInteger_1(_n);
            let _a = _sum_1(_collect_2(
              _f,
              sl.annotateFunction(function (_x) {
                /* Statements */
                return _Fraction_2(_at_2(_x, 2n), _at_2(_x, 1n));
              }, ["x"]),
            ));
            return _asterisk_2(_a, _n);
          }, []),
        );
      }, []),
    );
  }, ["n"]),
], [
  ["ceiling"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5udW1lcmF0b3IuY2VpbGluZ1F1b3RpZW50KAoJCQlzZWxmLmRlbm9taW5hdG9yCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ceilingQuotient_2(_numerator_1(_self), _denominator_1(_self));
  }, ["self"]),
], [
  ["continuedFraction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGkgPSBzZWxmLmludGVnZXJQYXJ0OwoJCWxldCBmID0gc2VsZiAtIGk7CgkJc2VsZi5pc05lZ2F0aXZlLmlmIHsKCQkJbGV0IGFuc3dlciA9ICgxTCArIGYpLmNvbnRpbnVlZEZyYWN0aW9uOwoJCQlhbnN3ZXJbMV0gOj0gYW5zd2VyWzFdICsgaSAtIDFMOwoJCQlhbnN3ZXIKCQl9IHsKCQkJbGV0IGFuc3dlciA9IFtdOwoJCQl7CgkJCQlmLmlzWmVyby5ub3QKCQkJfS53aGlsZVRydWUgewoJCQkJYW5zd2VyLmFkZCEoaSk7CgkJCQlmIDo9IDFMIC8gZjsKCQkJCWkgOj0gZi5pbnRlZ2VyUGFydDsKCQkJCWYgOj0gZiAtIGkKCQkJfTsKCQkJYW5zd2VyLmFkZCEoaSk7CgkJCWFuc3dlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _i = _integerPart_1(_self);
    let _f = _hyphenMinus_2(_self, _i);
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _continuedFraction_1(_plusSign_2(1n, _f));
        _putInPlace_3(
          _answer,
          1n,
          _hyphenMinus_2(_plusSign_2(_at_2(_answer, 1n), _i), 1n),
        );
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _not_1(_isZero_1(_f));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _i);
            _f = _solidus_2(1n, _f);
            _i = _integerPart_1(_f);
            return _f = _hyphenMinus_2(_f, _i);
          }, []),
        );
        _addInPlace_2(_answer, _i);
        return _answer;
      }, []),
    );
  }, ["self"]),
], [
  ["decimalExpansion"],
  ["self", "places"],
  "eyA6c2VsZiA6cGxhY2VzIHwKCQlEZWNpbWFsKHNlbGYsIHBsYWNlcyArIDEpCgkJLmRlY2ltYWxFeHBhbnNpb24KCQkuYWxsQnV0TGFzdAoJfQ==",
  sl.annotateFunction(function (_self, _places) {
    /* Statements */
    return _allButLast_1(
      _decimalExpansion_1(_Decimal_2(_self, _plusSign_2(_places, 1n))),
    );
  }, ["self", "places"]),
], [
  ["decimalPeriod"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLmRlbm9taW5hdG9yOwoJCXBvd2VyTW9kKDEwTCwgbiwgbikuaXNaZXJvLmlmIHsKCQkJMEwKCQl9IHsKCQkJbGV0IGEgPSAyTCBeIGludGVnZXJFeHBvbmVudChuLCAyTCk7CgkJCWxldCBiID0gNUwgXiBpbnRlZ2VyRXhwb25lbnQobiwgNUwpOwoJCQlsZXQgYyA9IG4gLyBhIC8gYjsKCQkJbXVsdGlwbGljYXRpdmVPcmRlcigxMEwsIGMpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _denominator_1(_self);
    return _if_3(
      _isZero_1(_powerMod_3(10n, _n, _n)),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _circumflexAccent_2(2n, _integerExponent_2(_n, 2n));
        let _b = _circumflexAccent_2(5n, _integerExponent_2(_n, 5n));
        let _c = _solidus_2(_solidus_2(_n, _a), _b);
        return _multiplicativeOrder_2(10n, _c);
      }, []),
    );
  }, ["self"]),
], [
  ["divide", "Fraction", "solidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ZyYWN0aW9uLmlmIHsKCQkJc2VsZiAqIG9wZXJhbmQucmVjaXByb2NhbAoJCX0gewoJCQlvcGVyYW5kLmFkYXB0VG9GcmFjdGlvbkFuZEFwcGx5KHNlbGYsIGRpdmlkZS8yKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFraction_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_self, _reciprocal_1(_operand));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToFractionAndApply_3(_operand, _self, _divide_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["dividesImmediately"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKHNlbGYgLyBvcGVyYW5kKS5pc1ByaW1lCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _isPrime_1(_solidus_2(_self, _operand));
  }, ["self", "operand"]),
], [
  ["engelExpansion"],
  ["x"],
  "eyA6eCB8CgkJbGV0IGEgPSBbXTsKCQl7CgkJCXguaXNaZXJvLm5vdAoJCX0ud2hpbGVUcnVlIHsKCQkJbGV0IHkgPSAoMUwgLyB4KS5jZWlsaW5nOwoJCQlhLmFkZCEoeSk7CgkJCXggOj0geCAqIHkgLSAxTAoJCX07CgkJYQoJfQ==",
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _a = [];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isZero_1(_x));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _y = _ceiling_1(_solidus_2(1n, _x));
        _addInPlace_2(_a, _y);
        return _x = _hyphenMinus_2(_asterisk_2(_x, _y), 1n);
      }, []),
    );
    return _a;
  }, ["x"]),
], [
  ["floor"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5udW1lcmF0b3IuZmxvb3JRdW90aWVudCgKCQkJc2VsZi5kZW5vbWluYXRvcgoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floorQuotient_2(_numerator_1(_self), _denominator_1(_self));
  }, ["self"]),
], [
  ["fullSimplify"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYuc2ltcGxpZnk7CgkJYW5zd2VyLmRlbm9taW5hdG9yLmlzT25lLmlmIHsKCQkJYW5zd2VyLm51bWVyYXRvcgoJCX0gewoJCQlhbnN3ZXIKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _simplify_1(_self);
    return _if_3(
      _isOne_1(_denominator_1(_answer)),
      sl.annotateFunction(function () {
        /* Statements */
        return _numerator_1(_answer);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer;
      }, []),
    );
  }, ["self"]),
], [
  ["gcd"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ZyYWN0aW9uLmlmIHsKCQkJbGV0IGQgPSBzZWxmLmRlbm9taW5hdG9yLmdjZChvcGVyYW5kLmRlbm9taW5hdG9yKTsKCQkJbGV0IGEgPSBzZWxmLm51bWVyYXRvciAqIChvcGVyYW5kLmRlbm9taW5hdG9yIC8vIGQpOwoJCQlsZXQgYiA9IG9wZXJhbmQubnVtZXJhdG9yICogKHNlbGYuZGVub21pbmF0b3IgLy8gZCk7CgkJCWxldCBjID0gc2VsZi5kZW5vbWluYXRvciAvLyBkICogb3BlcmFuZC5kZW5vbWluYXRvcjsKCQkJdW5jaGVja2VkRnJhY3Rpb24oCgkJCQlnY2QoYSwgYiksCgkJCQljCgkJCSkKCQl9IHsKCQkJb3BlcmFuZC5hZGFwdFRvRnJhY3Rpb25BbmRBcHBseShzZWxmLCBnY2QvMikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFraction_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        let _d = _gcd_2(_denominator_1(_self), _denominator_1(_operand));
        let _a = _asterisk_2(
          _numerator_1(_self),
          _solidusSolidus_2(_denominator_1(_operand), _d),
        );
        let _b = _asterisk_2(
          _numerator_1(_operand),
          _solidusSolidus_2(_denominator_1(_self), _d),
        );
        let _c = _asterisk_2(
          _solidusSolidus_2(_denominator_1(_self), _d),
          _denominator_1(_operand),
        );
        return _uncheckedFraction_2(_gcd_2(_a, _b), _c);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToFractionAndApply_3(_operand, _self, _gcd_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["integerPart", "truncate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5udW1lcmF0b3IucXVvdGllbnQoCgkJCXNlbGYuZGVub21pbmF0b3IKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _quotient_2(_numerator_1(_self), _denominator_1(_self));
  }, ["self"]),
], [
  ["integerSquareRoot", "isqrt"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zcXJ0LmZsb29yCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floor_1(_sqrt_1(_self));
  }, ["self"]),
], [
  ["isAdjacentFraction"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKG9wZXJhbmQgLSBzZWxmKS5udW1lcmF0b3IuYWJzLmlzT25lCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _isOne_1(_abs_1(_numerator_1(_hyphenMinus_2(_operand, _self))));
  }, ["self", "operand"]),
], [
  ["isDyadicRational"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZW5vbWluYXRvci5pc1Bvd2VyT2ZUd28KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isPowerOfTwo_1(_denominator_1(_self));
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc051bWJlci5pZiB7CgkJCWFuT2JqZWN0LmlzRnJhY3Rpb24uaWYgewoJCQkJc2VsZi5udW1lcmF0b3IgPSBhbk9iamVjdC5udW1lcmF0b3IgJiB7CgkJCQkJc2VsZi5kZW5vbWluYXRvciA9IGFuT2JqZWN0LmRlbm9taW5hdG9yCgkJCQl9CgkJCX0gewoJCQkJYW5PYmplY3QuYWRhcHRUb0ZyYWN0aW9uQW5kQXBwbHkoc2VsZiwgYUZ1bmN0aW9uLzIpCgkJCX0KCQl9IHsKCQkJZmFsc2UKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _isNumber_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFraction_1(_anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _equalsSign_2(_numerator_1(_self), _numerator_1(_anObject)),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(
                  _denominator_1(_self),
                  _denominator_1(_anObject),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_anObject, _self, _aFunction_2);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["isEven"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXJBbmQoaXNFdmVuLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumberAnd_2(_self, _isEven_1);
  }, ["self"]),
], [
  ["isExact"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isFareyPair"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IFthLCBiXSA9IHNlbGYubnVtZXJhdG9yRGVub21pbmF0b3I7CgkJbGV0IFtjLCBkXSA9IG9wZXJhbmQubnVtZXJhdG9yRGVub21pbmF0b3I7CgkJbGV0IGUgPSAoYiAqIGMpIC0gKGEgKiBkKTsKCQllLmlzT25lCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_numeratorDenominator_1(_self), 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let __SplVar2 = _assertIsOfSize_2(_numeratorDenominator_1(_operand), 2n);
    let _c = _at_2(__SplVar2, 1n);
    let _d = _at_2(__SplVar2, 2n);
    let _e = _hyphenMinus_2(_asterisk_2(_b, _c), _asterisk_2(_a, _d));
    return _isOne_1(_e);
  }, ["self", "operand"]),
], [
  ["isFinite"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isIntegerValuedNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZW5vbWluYXRvci5pc09uZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isOne_1(_denominator_1(_self));
  }, ["self"]),
], [
  ["isIntegerValuedNumberAnd"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZGVub21pbmF0b3IuaXNPbmUgJiB7CgkJCWFGdW5jdGlvbihzZWxmLm51bWVyYXRvcikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _ampersand_2(
      _isOne_1(_denominator_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_1(_numerator_1(_self));
      }, []),
    );
  }, ["self", "aFunction/1"]),
], [
  ["isLess", "lessThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ZyYWN0aW9uLmlmIHsKCQkJbGV0IGEgPSBzZWxmLm51bWVyYXRvciAqIG9wZXJhbmQuZGVub21pbmF0b3I7CgkJCWxldCBiID0gb3BlcmFuZC5udW1lcmF0b3IgKiBzZWxmLmRlbm9taW5hdG9yOwoJCQlhIDwgYgoKCQl9IHsKCQkJb3BlcmFuZC5hZGFwdFRvRnJhY3Rpb25BbmRBcHBseShzZWxmLCBpc0xlc3MvMikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFraction_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _asterisk_2(_numerator_1(_self), _denominator_1(_operand));
        let _b = _asterisk_2(_numerator_1(_operand), _denominator_1(_self));
        return _lessThanSign_2(_a, _b);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToFractionAndApply_3(_operand, _self, _isLess_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["isLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["isNaN"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
], [
  ["isNegative"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5udW1lcmF0b3IuaXNOZWdhdGl2ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNegative_1(_numerator_1(_self));
  }, ["self"]),
], [
  ["isOdd"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXJBbmQoaXNPZGQvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumberAnd_2(_self, _isOdd_1);
  }, ["self"]),
], [
  ["isPhiWeightedMediantNoble"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKAoJCQkoc2VsZi5udW1lcmF0b3IgKiBvcGVyYW5kLmRlbm9taW5hdG9yKQoJCQktCgkJCShzZWxmLmRlbm9taW5hdG9yICogb3BlcmFuZC5udW1lcmF0b3IpCgkJKS5hYnMuaXNPbmUKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _isOne_1(
      _abs_1(
        _hyphenMinus_2(
          _asterisk_2(_numerator_1(_self), _denominator_1(_operand)),
          _asterisk_2(_denominator_1(_self), _numerator_1(_operand)),
        ),
      ),
    );
  }, ["self", "operand"]),
], [
  ["isPowerOfTwo"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXJBbmQoaXNQb3dlck9mVHdvLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumberAnd_2(_self, _isPowerOfTwo_1);
  }, ["self"]),
], [
  ["isPrime"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXJBbmQoaXNQcmltZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumberAnd_2(_self, _isPrime_1);
  }, ["self"]),
], [
  ["isRational"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isRealValuedNumber"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isRepeatingDecimal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNpbWFsUGVyaW9kID4gMEwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _greaterThanSign_2(_decimalPeriod_1(_self), 0n);
  }, ["self"]),
], [
  ["isSmallIntegerValuedNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCXNlbGYubnVtZXJhdG9yLmlzU21hbGxJbnRlZ2VyVmFsdWVkTnVtYmVyCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isSmallIntegerValuedNumber_1(_numerator_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["isSquareSuperparticular"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1N1cGVycGFydGljdWxhciAmIHsKCQkJc2VsZi5udW1lcmF0b3IuaXNTcXVhcmVGcmVlLm5vdAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isSuperparticular_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isSquareFree_1(_numerator_1(_self)));
      }, []),
    );
  }, ["self"]),
], [
  ["isSuperparticular"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5udW1lcmF0b3IgLSAxTCA9IHNlbGYuZGVub21pbmF0b3IKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(
      _hyphenMinus_2(_numerator_1(_self), 1n),
      _denominator_1(_self),
    );
  }, ["self"]),
], [
  ["isSuperpartient"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA+IDFMICYgewoJCQlzZWxmLmlzU3VwZXJwYXJ0aWN1bGFyLm5vdAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _greaterThanSign_2(_self, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isSuperparticular_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["isTerminatingDecimal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNpbWFsUGVyaW9kLmlzWmVybwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isZero_1(_decimalPeriod_1(_self));
  }, ["self"]),
], [
  ["isUnitFraction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5udW1lcmF0b3IuaXNPbmUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isOne_1(_numerator_1(_self));
  }, ["self"]),
], [
  ["isVeryClose"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZiA9IG9wZXJhbmQKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _equalsSign_2(_self, _operand);
  }, ["self", "operand"]),
], [
  ["isZero"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5udW1lcmF0b3IuaXNaZXJvCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isZero_1(_numerator_1(_self));
  }, ["self"]),
], [
  ["lcm"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ZyYWN0aW9uLmlmIHsKCQkJc2VsZiAvLyBzZWxmLmdjZChvcGVyYW5kKSAqIG9wZXJhbmQKCQl9IHsKCQkJb3BlcmFuZC5hZGFwdFRvRnJhY3Rpb25BbmRBcHBseShzZWxmLCBsY20vMikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFraction_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(
          _solidusSolidus_2(_self, _gcd_2(_self, _operand)),
          _operand,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToFractionAndApply_3(_operand, _self, _lcm_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["limitDenominator"],
  ["self", "maxDenominator"],
  "eyA6c2VsZiA6bWF4RGVub21pbmF0b3IgfAoJCShtYXhEZW5vbWluYXRvciA8IDFMKS5pZiB7CgkJCXNlbGYuZXJyb3IoJ2xpbWl0RGVub21pbmF0b3I6IGlsbGVnYWwgbWF4RGVub21pbmF0b3InKQoJCX0gewoJCQkoc2VsZi5kZW5vbWluYXRvciA8PSBtYXhEZW5vbWluYXRvcikuaWYgewoJCQkJc2VsZgoJCQl9IHsKCQkJCWxldCBwMCA9IDBMOwoJCQkJbGV0IHEwID0gMUw7CgkJCQlsZXQgcDEgPSAxTDsKCQkJCWxldCBxMSA9IDBMOwoJCQkJbGV0IG4gPSBzZWxmLm51bWVyYXRvcjsKCQkJCWxldCBkID0gc2VsZi5kZW5vbWluYXRvcjsKCQkJCWxldCBjb250aW51ZSA9IHRydWU7CgkJCQl7CgkJCQkJY29udGludWUKCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQlsZXQgYSA9IG4gLy8gZDsKCQkJCQlsZXQgcTIgPSBxMCArIChhICogcTEpOwoJCQkJCShxMiA+IG1heERlbm9taW5hdG9yKS5pZiB7CgkJCQkJCWNvbnRpbnVlIDo9IGZhbHNlCgkJCQkJfSB7CgkJCQkJCVtwMCwgcTAsIHAxLCBxMSwgbiwgZF0gOj0gW3AxLCBxMSwgcDAgKyAoYSAqIHAxKSwgcTIsIGQsIG4gLSAoYSAqIGQpXQoJCQkJCX0KCQkJCX07CgkJCQlsZXQgayA9IChtYXhEZW5vbWluYXRvciAtIHEwKSAvLyBxMTsKCQkJCWxldCBib3VuZDEgPSB1bmNoZWNrZWRGcmFjdGlvbigKCQkJCQlwMCArIChrICogcDEpLAoJCQkJCXEwICsgKGsgKiBxMSkKCQkJCSk7CgkJCQlsZXQgYm91bmQyID0gdW5jaGVja2VkRnJhY3Rpb24oCgkJCQkJcDEsCgkJCQkJcTEKCQkJCSk7CgkJCQkoKGJvdW5kMiAtIHNlbGYpLmFicyA8PSAoYm91bmQxIC0gc2VsZikuYWJzKS5pZiB7CgkJCQkJYm91bmQyCgkJCQl9IHsKCQkJCQlib3VuZDEKCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _maxDenominator) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_maxDenominator, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "limitDenominator: illegal maxDenominator");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_denominator_1(_self), _maxDenominator),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _p0 = 0n;
            let _q0 = 1n;
            let _p1 = 1n;
            let _q1 = 0n;
            let _n = _numerator_1(_self);
            let _d = _denominator_1(_self);
            let _continue = true;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _continue;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _a = _solidusSolidus_2(_n, _d);
                let _q2 = _plusSign_2(_q0, _asterisk_2(_a, _q1));
                return _if_3(
                  _greaterThanSign_2(_q2, _maxDenominator),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _continue = false;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _nullaryApply_1(sl.annotateFunction(function () {
                      /* Statements */
                      let __SplVar3 = [
                        _p1,
                        _q1,
                        _plusSign_2(_p0, _asterisk_2(_a, _p1)),
                        _q2,
                        _d,
                        _hyphenMinus_2(_n, _asterisk_2(_a, _d)),
                      ];
                      _p0 = _at_2(__SplVar3, 1n);
                      _q0 = _at_2(__SplVar3, 2n);
                      _p1 = _at_2(__SplVar3, 3n);
                      _q1 = _at_2(__SplVar3, 4n);
                      _n = _at_2(__SplVar3, 5n);
                      return _d = _at_2(__SplVar3, 6n);
                    }, []));
                  }, []),
                );
              }, []),
            );
            let _k = _solidusSolidus_2(
              _hyphenMinus_2(_maxDenominator, _q0),
              _q1,
            );
            let _bound1 = _uncheckedFraction_2(
              _plusSign_2(_p0, _asterisk_2(_k, _p1)),
              _plusSign_2(_q0, _asterisk_2(_k, _q1)),
            );
            let _bound2 = _uncheckedFraction_2(_p1, _q1);
            return _if_3(
              _lessThanSignEqualsSign_2(
                _abs_1(_hyphenMinus_2(_bound2, _self)),
                _abs_1(_hyphenMinus_2(_bound1, _self)),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _bound2;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _bound1;
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "maxDenominator"]),
], [
  ["mediant"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJRnJhY3Rpb24oCgkJCXNlbGYubnVtZXJhdG9yICsgb3BlcmFuZC5udW1lcmF0b3IsCgkJCXNlbGYuZGVub21pbmF0b3IgKyBvcGVyYW5kLmRlbm9taW5hdG9yCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _Fraction_2(
      _plusSign_2(_numerator_1(_self), _numerator_1(_operand)),
      _plusSign_2(_denominator_1(_self), _denominator_1(_operand)),
    );
  }, ["self", "operand"]),
], [
  ["minkowskiQuestionMark"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmNvbnRpbnVlZEZyYWN0aW9uOwoJCWxldCBhMCA9IGEucmVtb3ZlRmlyc3QhOwoJCWxldCBtID0gYS5zaXplOwoJCWEwICsgKAoJCQkyTCAqIFsxTCAuLiBtXS5zdW0geyA6biB8CgkJCQkoLTFMIF4gKG4gKyAxTCkpIC8gKDJMIF4gYS50YWtlKG4pLnN1bSkKCQkJfQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _continuedFraction_1(_self);
    let _a0 = _removeFirstInPlace_1(_a);
    let _m = _size_1(_a);
    return _plusSign_2(
      _a0,
      _asterisk_2(
        2n,
        _sum_2(
          _listRange_2(1n, _m),
          sl.annotateFunction(function (_n) {
            /* Statements */
            return _solidus_2(
              _circumflexAccent_2(-1n, _plusSign_2(_n, 1n)),
              _circumflexAccent_2(2n, _sum_1(_take_2(_a, _n))),
            );
          }, ["n"]),
        ),
      ),
    );
  }, ["self"]),
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkRnJhY3Rpb24oCgkJCXNlbGYubnVtZXJhdG9yLm5lZ2F0ZSwKCQkJc2VsZi5kZW5vbWluYXRvcgoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedFraction_2(
      _negate_1(_numerator_1(_self)),
      _denominator_1(_self),
    );
  }, ["self"]),
], [
  ["normalFraction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5Lm5vcm1hbGl6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _normalize_1(_copy_1(_self));
  }, ["self"]),
], [
  ["normalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZW5vbWluYXRvci5pc1plcm8uaWYgewoJCQlzZWxmLmVycm9yKCdGcmFjdGlvbj4+bm9ybWFsaXplOiB6ZXJvRGVub21pbmF0b3JFcnJvcicpCgkJfSB7CgkJCWxldCB4ID0gc2VsZi5udW1lcmF0b3IgKiBzZWxmLmRlbm9taW5hdG9yLnNpZ247CgkJCWxldCB5ID0gc2VsZi5kZW5vbWluYXRvci5hYnM7CgkJCWxldCBkID0geC5nY2QoeSk7CgkJCXNlbGYubnVtZXJhdG9yIDo9IHggLy8gZDsKCQkJc2VsZi5kZW5vbWluYXRvciA6PSB5IC8vIGQ7CgkJCXNlbGYKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_denominator_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Fraction>>normalize: zeroDenominatorError");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _asterisk_2(
          _numerator_1(_self),
          _sign_1(_denominator_1(_self)),
        );
        let _y = _abs_1(_denominator_1(_self));
        let _d = _gcd_2(_x, _y);
        _numeratorMutateInPlace_2(_self, _solidusSolidus_2(_x, _d));
        _denominatorMutateInPlace_2(_self, _solidusSolidus_2(_y, _d));
        return _self;
      }, []),
    );
  }, ["self"]),
], [
  ["numeratorDenominator", "components"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYubnVtZXJhdG9yLCBzZWxmLmRlbm9taW5hdG9yXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_numerator_1(_self), _denominator_1(_self)];
  }, ["self"]),
], [
  ["one"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS8xCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Fraction_2(1n, 1n);
  }, ["self"]),
], [
  ["phiWeightedMediant"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi53ZWlnaHRlZE1lZGlhbnQob3BlcmFuZCwgMSwgMS5nb2xkZW5SYXRpbykKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _weightedMediant_4(_self, _operand, 1n, _goldenRatio_1(1n));
  }, ["self", "operand"]),
], [
  ["plus", "plusSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXIuaWYgewoJCQl1bmNoZWNrZWRGcmFjdGlvbigKCQkJCXNlbGYubnVtZXJhdG9yICsgKHNlbGYuZGVub21pbmF0b3IgKiBvcGVyYW5kKSwKCQkJCXNlbGYuZGVub21pbmF0b3IKCQkJKQoJCX0gewoJCQlvcGVyYW5kLmlzRnJhY3Rpb24uaWYgewoJCQkJbGV0IGQgPSBzZWxmLmRlbm9taW5hdG9yLmdjZChvcGVyYW5kLmRlbm9taW5hdG9yKTsKCQkJCWxldCBkMSA9IG9wZXJhbmQuZGVub21pbmF0b3IgLy8gZDsKCQkJCWxldCBkMiA9IHNlbGYuZGVub21pbmF0b3IgLy8gZDsKCQkJCWxldCBuID0gKHNlbGYubnVtZXJhdG9yICogZDEpICsgKG9wZXJhbmQubnVtZXJhdG9yICogZDIpOwoJCQkJZDEgOj0gZDEgKiBkMjsKCQkJCWQyIDo9IG4uZ2NkKGQpOwoJCQkJbiA6PSBuIC8vIGQyOwoJCQkJZCA6PSBkMSAqIChkIC8vIGQyKTsKCQkJCWQuaXNPbmUuaWYgewoJCQkJCS8qIHByZWZlcmVuY2U6IGFuc3dlciBwcm9wZXIgaW50ZWdlciAqLwoJCQkJCXVuY2hlY2tlZEZyYWN0aW9uKG4sIDFMKQoJCQkJfSB7CgkJCQkJdW5jaGVja2VkRnJhY3Rpb24obiwgZCkKCQkJCX0KCQkJfSB7CgkJCQlvcGVyYW5kLmFkYXB0VG9GcmFjdGlvbkFuZEFwcGx5KHNlbGYsIHBsdXMvMikKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(
          _plusSign_2(
            _numerator_1(_self),
            _asterisk_2(_denominator_1(_self), _operand),
          ),
          _denominator_1(_self),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFraction_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            let _d = _gcd_2(_denominator_1(_self), _denominator_1(_operand));
            let _d1 = _solidusSolidus_2(_denominator_1(_operand), _d);
            let _d2 = _solidusSolidus_2(_denominator_1(_self), _d);
            let _n = _plusSign_2(
              _asterisk_2(_numerator_1(_self), _d1),
              _asterisk_2(_numerator_1(_operand), _d2),
            );
            _d1 = _asterisk_2(_d1, _d2);
            _d2 = _gcd_2(_n, _d);
            _n = _solidusSolidus_2(_n, _d2);
            _d = _asterisk_2(_d1, _solidusSolidus_2(_d, _d2));
            return _if_3(
              _isOne_1(_d),
              sl.annotateFunction(function () {
                /* Statements */
                return _uncheckedFraction_2(_n, 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _uncheckedFraction_2(_n, _d);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_operand, _self, _plus_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["power", "circumflexAccent"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXIuaWYgewoJCQlzZWxmLnJhaXNlZFRvSW50ZWdlcigKCQkJCW9wZXJhbmQKCQkJKQoJCX0gewoJCQlvcGVyYW5kLmlzRnJhY3Rpb24uaWYgewoJCQkJc2VsZi5pc05lZ2F0aXZlLmlmIHsKCQkJCQl1bmNoZWNrZWRDb21wbGV4KEZsb2F0KHNlbGYpLCAwLjApIF4gb3BlcmFuZAoJCQkJfSB7CgkJCQkJc2VsZi5yYWlzZWRUb0ZyYWN0aW9uKG9wZXJhbmQpCgkJCQl9CgkJCX0gewoJCQkJb3BlcmFuZC5hZGFwdFRvRnJhY3Rpb25BbmRBcHBseShzZWxmLCBwb3dlci8yKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _raisedToInteger_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFraction_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isNegative_1(_self),
              sl.annotateFunction(function () {
                /* Statements */
                return _circumflexAccent_2(
                  _uncheckedComplex_2(_Float_1(_self), 0.0),
                  _operand,
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _raisedToFraction_2(_self, _operand);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_operand, _self, _power_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["raisedToFraction"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IHJvb3ROdW1lcmF0b3IgPSBzZWxmLm51bWVyYXRvci5udGhSb290KG9wZXJhbmQuZGVub21pbmF0b3IpLnRydW5jYXRlOwoJCWxldCByb290RGVub21pbmF0b3IgPSBzZWxmLmRlbm9taW5hdG9yLm50aFJvb3Qob3BlcmFuZC5kZW5vbWluYXRvcikudHJ1bmNhdGU7CgkJbGV0IHJvb3QgPSBGcmFjdGlvbihyb290TnVtZXJhdG9yLCByb290RGVub21pbmF0b3IpOwoJCShyb290LnJhaXNlZFRvSW50ZWdlcihvcGVyYW5kLmRlbm9taW5hdG9yKSA9IHNlbGYpLmlmIHsKCQkJcm9vdC5yYWlzZWRUb0ludGVnZXIob3BlcmFuZC5udW1lcmF0b3IpCgkJfSB7CgkJCUZsb2F0KHNlbGYpIF4gRmxvYXQob3BlcmFuZCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let _rootNumerator = _truncate_1(
      _nthRoot_2(_numerator_1(_self), _denominator_1(_operand)),
    );
    let _rootDenominator = _truncate_1(
      _nthRoot_2(_denominator_1(_self), _denominator_1(_operand)),
    );
    let _root = _Fraction_2(_rootNumerator, _rootDenominator);
    return _if_3(
      _equalsSign_2(_raisedToInteger_2(_root, _denominator_1(_operand)), _self),
      sl.annotateFunction(function () {
        /* Statements */
        return _raisedToInteger_2(_root, _numerator_1(_operand));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _circumflexAccent_2(_Float_1(_self), _Float_1(_operand));
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["raisedToInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc1plcm8uaWYgewoJCQkxLzEKCQl9IHsKCQkJKG9wZXJhbmQgPCAwKS5pZiB7CgkJCQlzZWxmLnJlY2lwcm9jYWwucmFpc2VkVG9JbnRlZ2VyKG9wZXJhbmQubmVnYXRlKQoJCQl9IHsKCQkJCXVuY2hlY2tlZEZyYWN0aW9uKAoJCQkJCXNlbGYubnVtZXJhdG9yLnJhaXNlZFRvSW50ZWdlcihvcGVyYW5kKSwKCQkJCQlzZWxmLmRlbm9taW5hdG9yLnJhaXNlZFRvSW50ZWdlcihvcGVyYW5kKQoJCQkJKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isZero_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(1n, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_operand, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _raisedToInteger_2(
              _reciprocal_1(_self),
              _negate_1(_operand),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedFraction_2(
              _raisedToInteger_2(_numerator_1(_self), _operand),
              _raisedToInteger_2(_denominator_1(_self), _operand),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["rationalize"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJRmxvYXQoc2VsZikucmF0aW9uYWxpemUoCgkJCUZsb2F0KGVwc2lsb24pCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    return _rationalize_2(_Float_1(_self), _Float_1(_epsilon));
  }, ["self", "epsilon"]),
], [
  ["rationalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["realDigits"],
  ["self", "base", "size"],
  "eyA6c2VsZiA6YmFzZSA6c2l6ZSB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlbTGlzdChzaXplLCAwTCksIDFMXQoJCX0gewoJCQlsZXQgeCA9IHNlbGYuYWJzOwoJCQlsZXQgbCA9IHgubG9nKGJhc2UpLmZsb29yOwoJCQlsZXQgYSA9IHguZmxvb3I7CgkJCWxldCBiID0gKGEgPSAwTCkuaWYgeyBbXSB9IHsgYS5pbnRlZ2VyRGlnaXRzKGJhc2UpIH07CgkJCWxldCBjID0gKHggLSBhKSAqIGJhc2U7CgkJCWxldCBkID0geyA6eCB8CgkJCQlsZXQgZCA9IHguZmxvb3I7CgkJCQkoeCAtIGQpICogYmFzZQoJCQl9Lm5lc3RMaXN0KAoJCQkJYywKCQkJCXNpemUgLSBiLnNpemUgLSAxTAoJCQkpLmZsb29yOwoJCQlbYiArKyBkLCBsICsgMUxdCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _base, _size) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return [_List_2(_size, 0n), 1n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _abs_1(_self);
        let _l = _floor_1(_log_2(_x, _base));
        let _a = _floor_1(_x);
        let _b = _if_3(
          _equalsSign_2(_a, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return [];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _integerDigits_2(_a, _base);
          }, []),
        );
        let _c = _asterisk_2(_hyphenMinus_2(_x, _a), _base);
        let _d = _floor_1(_nestList_3(
          sl.annotateFunction(function (_x) {
            /* Statements */
            let _d = _floor_1(_x);
            return _asterisk_2(_hyphenMinus_2(_x, _d), _base);
          }, ["x"]),
          _c,
          _hyphenMinus_2(_hyphenMinus_2(_size, _size_1(_b)), 1n),
        ));
        return [_plusSignPlusSign_2(_b, _d), _plusSign_2(_l, 1n)];
      }, []),
    );
  }, ["self", "base", "size"]),
], [
  ["reciprocal", "solidus"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYubnVtZXJhdG9yRGVub21pbmF0b3I7CgkJKGEuYWJzID0gMUwpLmlmIHsKCQkJdW5jaGVja2VkRnJhY3Rpb24oYSAqIGIsIDFMKQoJCX0gewoJCQkoYSA9IDBMKS5pZiB7CgkJCQlJbmZpbml0eQoJCQl9IHsKCQkJCUZyYWN0aW9uKGIsIGEpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_numeratorDenominator_1(_self), 2n);
    let _a = _at_2(__SplVar4, 1n);
    let _b = _at_2(__SplVar4, 2n);
    return _if_3(
      _equalsSign_2(_abs_1(_a), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(_asterisk_2(_a, _b), 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_a, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return Infinity;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Fraction_2(_b, _a);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["round"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtuLCBkXSA9IHNlbGYubnVtZXJhdG9yRGVub21pbmF0b3I7CgkJKGQgPCAwTCkuaWZUcnVlIHsKCQkJbiA6PSAtbjsKCQkJZCA6PSAtZAoJCX07CgkJKG4gPj0gMEwpLmlmIHsKCQkJKG4gKyAoZCAvLyAyTCkpIC8vIGQKCQl9IHsKCQkJKCgtbiArIChkIC8vIDJMKSkgLy8gZCkubmVnYXRlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_numeratorDenominator_1(_self), 2n);
    let _n = _at_2(__SplVar5, 1n);
    let _d = _at_2(__SplVar5, 2n);
    _ifTrue_2(
      _lessThanSign_2(_d, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        _n = _negate_1(_n);
        return _d = _negate_1(_d);
      }, []),
    );
    return _if_3(
      _greaterThanSignEqualsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(
          _plusSign_2(_n, _solidusSolidus_2(_d, 2n)),
          _d,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(
          _solidusSolidus_2(
            _plusSign_2(_negate_1(_n), _solidusSolidus_2(_d, 2n)),
            _d,
          ),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["simplify"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5LnNpbXBsaWZ5IQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _simplifyInPlace_1(_copy_1(_self));
  }, ["self"]),
], [
  ["simplifyInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZW5vbWluYXRvci5pc1plcm8uaWYgewoJCQkvKiBzZWxmLmVycm9yKCdGcmFjdGlvbj4+c2ltcGxpZnk6IHplcm9EZW5vbWluYXRvckVycm9yJykgKi8KCQkJc2VsZi5udW1lcmF0b3IuY29weVNpZ24oSW5maW5pdHkpCgkJfSB7CgkJCWxldCB4ID0gc2VsZi5udW1lcmF0b3IgKiBzZWxmLmRlbm9taW5hdG9yLnNpZ247CgkJCWxldCB5ID0gc2VsZi5kZW5vbWluYXRvci5hYnM7CgkJCWxldCBkID0geC5nY2QoeSk7CgkJCXNlbGYubnVtZXJhdG9yIDo9IHggLy8gZDsKCQkJc2VsZi5kZW5vbWluYXRvciA6PSB5IC8vIGQ7CgkJCXNlbGYuZGVub21pbmF0b3IuaXNPbmUuaWYgewoJCQkJLyogcHJlZmVyZW5jZTogYW5zd2VyIHByb3BlciBpbnRlZ2VyICovCgkJCQlzZWxmCgkJCX0gewoJCQkJc2VsZgoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_denominator_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _copySign_2(_numerator_1(_self), Infinity);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _asterisk_2(
          _numerator_1(_self),
          _sign_1(_denominator_1(_self)),
        );
        let _y = _abs_1(_denominator_1(_self));
        let _d = _gcd_2(_x, _y);
        _numeratorMutateInPlace_2(_self, _solidusSolidus_2(_x, _d));
        _denominatorMutateInPlace_2(_self, _solidusSolidus_2(_y, _d));
        return _if_3(
          _isOne_1(_denominator_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["sternBrocotChildren"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmNvbnRpbnVlZEZyYWN0aW9uOwoJCWxldCBiID0gYS5jb3B5OwoJCWFbYS5zaXplXSA6PSBhW2Euc2l6ZV0gKyAxTDsKCQliW2Euc2l6ZV0gOj0gYlthLnNpemVdIC0gMUw7CgkJYi5hZGQhKDJMKTsKCQlbCgkJCWEuZnJvbUNvbnRpbnVlZEZyYWN0aW9uLAoJCQliLmZyb21Db250aW51ZWRGcmFjdGlvbgoJCV0uc29ydAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _continuedFraction_1(_self);
    let _b = _copy_1(_a);
    _putInPlace_3(_a, _size_1(_a), _plusSign_2(_at_2(_a, _size_1(_a)), 1n));
    _putInPlace_3(_b, _size_1(_a), _hyphenMinus_2(_at_2(_b, _size_1(_a)), 1n));
    _addInPlace_2(_b, 2n);
    return _sort_1([
      _fromContinuedFraction_1(_a),
      _fromContinuedFraction_1(_b),
    ]);
  }, ["self"]),
], [
  ["sternBrocotLevel"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb250aW51ZWRGcmFjdGlvbi5zdW0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_1(_continuedFraction_1(_self));
  }, ["self"]),
], [
  ["sternBrocotParent"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc09uZS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJbGV0IGMgPSBzZWxmLmNvbnRpbnVlZEZyYWN0aW9uOwoJCQlsZXQgbiA9IGMuc2l6ZTsKCQkJY1tuXSA6PSBjW25dIC0gMUw7CgkJCWMuZnJvbUNvbnRpbnVlZEZyYWN0aW9uCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isOne_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _continuedFraction_1(_self);
        let _n = _size_1(_c);
        _putInPlace_3(_c, _n, _hyphenMinus_2(_at_2(_c, _n), 1n));
        return _fromContinuedFraction_1(_c);
      }, []),
    );
  }, ["self"]),
], [
  ["sternBrocotPath"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3Rlcm5Ccm9jb3RQYXJlbnQvMS5uZXN0V2hpbGVMaXN0KHNlbGYpIHsgOnggfAoJCQl4LmlzT25lLm5vdAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nestWhileList_3(
      _sternBrocotParent_1,
      _self,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _not_1(_isOne_1(_x));
      }, ["x"]),
    );
  }, ["self"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0xpdGVyYWwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringLiteral_1(_self);
  }, ["self"]),
], [
  ["storeString", "storeStringLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLm51bWVyYXRvci5pbnRlZ2VyU3RyaW5nKDEwKSwKCQkJc2VsZi5kZW5vbWluYXRvci5pbnRlZ2VyU3RyaW5nKDEwKQoJCV0uc3RyaW5nSW50ZXJjYWxhdGUoJy8nKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringIntercalate_2([
      _integerString_2(_numerator_1(_self), 10n),
      _integerString_2(_denominator_1(_self), 10n),
    ], "/");
  }, ["self"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXIuaWYgewoJCQl1bmNoZWNrZWRGcmFjdGlvbigKCQkJCXNlbGYubnVtZXJhdG9yIC0gKHNlbGYuZGVub21pbmF0b3IgKiBvcGVyYW5kKSwKCQkJCXNlbGYuZGVub21pbmF0b3IKCQkJKQoJCX0gewoJCQlvcGVyYW5kLmlzRnJhY3Rpb24uaWYgewoJCQkJc2VsZiArIG9wZXJhbmQubmVnYXRlCgkJCX0gewoJCQkJb3BlcmFuZC5hZGFwdFRvRnJhY3Rpb25BbmRBcHBseShzZWxmLCBzdWJ0cmFjdC8yKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(
          _hyphenMinus_2(
            _numerator_1(_self),
            _asterisk_2(_denominator_1(_self), _operand),
          ),
          _denominator_1(_self),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isFraction_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_self, _negate_1(_operand));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_operand, _self, _subtract_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["sylvesterExpansion"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBbXTsKCQlsZXQgW3gsIHldID0gc2VsZi5udW1lcmF0b3JEZW5vbWluYXRvcjsKCQkoCgkJCXguaXNaZXJvIHwgewoJCQkJeS5pc1plcm8KCQkJfQoJCSkuaWYgewoJCQlbXQoJCX0gewoJCQl7CgkJCQl4LmlzWmVyby5ub3QKCQkJfS53aGlsZVRydWUgewoJCQkJbGV0IHogPSAoeSAvIHgpLmNlaWxpbmc7CgkJCQlhLmFkZCEoRnJhY3Rpb24oMSwgeikpOwoJCQkJeCA6PSB4ICogeiAtIHk7CgkJCQl5IDo9IHkgKiB6CgkJCX07CgkJCWEKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = [];
    let __SplVar6 = _assertIsOfSize_2(_numeratorDenominator_1(_self), 2n);
    let _x = _at_2(__SplVar6, 1n);
    let _y = _at_2(__SplVar6, 2n);
    return _if_3(
      _verticalLine_2(
        _isZero_1(_x),
        sl.annotateFunction(function () {
          /* Statements */
          return _isZero_1(_y);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _not_1(_isZero_1(_x));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _z = _ceiling_1(_solidus_2(_y, _x));
            _addInPlace_2(_a, _Fraction_2(1n, _z));
            _x = _hyphenMinus_2(_asterisk_2(_x, _z), _y);
            return _y = _asterisk_2(_y, _z);
          }, []),
        );
        return _a;
      }, []),
    );
  }, ["self"]),
], [
  ["times", "asterisk"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ZyYWN0aW9uLmlmIHsKCQkJc2VsZi51bmNoZWNrZWRUaW1lcyhvcGVyYW5kKQoJCX0gewoJCQlvcGVyYW5kLmlzSW50ZWdlci5pZiB7CgkJCQlGcmFjdGlvbigKCQkJCQlzZWxmLm51bWVyYXRvciAqIG9wZXJhbmQsCgkJCQkJc2VsZi5kZW5vbWluYXRvcgoJCQkJKQoJCQl9IHsKCQkJCW9wZXJhbmQuYWRhcHRUb0ZyYWN0aW9uQW5kQXBwbHkoc2VsZiwgdGltZXMvMikKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFraction_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedTimes_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isInteger_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _Fraction_2(
              _asterisk_2(_numerator_1(_self), _operand),
              _denominator_1(_self),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToFractionAndApply_3(_operand, _self, _times_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["uncheckedTimes"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IFthLCBiXSA9IHNlbGYubnVtZXJhdG9yRGVub21pbmF0b3I7CgkJbGV0IFtjLCBkXSA9IG9wZXJhbmQubnVtZXJhdG9yRGVub21pbmF0b3I7CgkJbGV0IHAgPSBhLmdjZChkKTsKCQlsZXQgcSA9IGIuZ2NkKGMpOwoJCWxldCByID0gKGEgLy8gcCkgKiAoYyAvLyBxKTsKCQkoCgkJCXEgPSBiICYgewoJCQkJcCA9IGQKCQkJfQoJCSkuaWYgewoJCQl1bmNoZWNrZWRGcmFjdGlvbigKCQkJCXIsCgkJCQkxTAoJCQkpCgkJfSB7CgkJCXVuY2hlY2tlZEZyYWN0aW9uKAoJCQkJciwKCQkJCShiIC8vIHEpICogKGQgLy8gcCkKCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_numeratorDenominator_1(_self), 2n);
    let _a = _at_2(__SplVar7, 1n);
    let _b = _at_2(__SplVar7, 2n);
    let __SplVar8 = _assertIsOfSize_2(_numeratorDenominator_1(_operand), 2n);
    let _c = _at_2(__SplVar8, 1n);
    let _d = _at_2(__SplVar8, 2n);
    let _p = _gcd_2(_a, _d);
    let _q = _gcd_2(_b, _c);
    let _r = _asterisk_2(_solidusSolidus_2(_a, _p), _solidusSolidus_2(_c, _q));
    return _if_3(
      _ampersand_2(
        _equalsSign_2(_q, _b),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_p, _d);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(_r, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(
          _r,
          _asterisk_2(_solidusSolidus_2(_b, _q), _solidusSolidus_2(_d, _p)),
        );
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["unicodeFraction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnVuaWNvZGVGcmFjdGlvbnNUYWJsZS5pbmRleE9mKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _indexOf_2(_unicodeFractionsTable_1(_system), _self);
  }, ["self"]),
], [
  ["weightedMediant"],
  ["self", "operand", "m", "n"],
  "eyA6c2VsZiA6b3BlcmFuZCA6bSA6biB8CgkJbGV0IGEgPSBzZWxmLm51bWVyYXRvcjsKCQlsZXQgYiA9IHNlbGYuZGVub21pbmF0b3I7CgkJbGV0IGMgPSBvcGVyYW5kLm51bWVyYXRvcjsKCQlsZXQgZCA9IG9wZXJhbmQuZGVub21pbmF0b3I7CgkJKG0uaXNGcmFjdGlvbiAmJiBuLmlzRnJhY3Rpb24pLmlmIHsKCQkJKChtICogYSkgKyAobiAqIGMpKSAvICgobSAqIGIpICsgKG4gKiBkKSkKCQl9IHsKCQkJKAoJCQkJKG0gKiBGbG9hdChhKSkgKyAobiAqIEZsb2F0KGMpKQoJCQkpCgkJCS8KCQkJKAoJCQkJKG0gKiBGbG9hdChiKSkgKyAobiAqIEZsb2F0KGQpKQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand, _m, _n) {
    /* Statements */
    let _a = _numerator_1(_self);
    let _b = _denominator_1(_self);
    let _c = _numerator_1(_operand);
    let _d = _denominator_1(_operand);
    return _if_3(
      _ampersandAmpersand_2(_isFraction_1(_m), _isFraction_1(_n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _plusSign_2(_asterisk_2(_m, _a), _asterisk_2(_n, _c)),
          _plusSign_2(_asterisk_2(_m, _b), _asterisk_2(_n, _d)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _plusSign_2(
            _asterisk_2(_m, _Float_1(_a)),
            _asterisk_2(_n, _Float_1(_c)),
          ),
          _plusSign_2(
            _asterisk_2(_m, _Float_1(_b)),
            _asterisk_2(_n, _Float_1(_d)),
          ),
        );
      }, []),
    );
  }, ["self", "operand", "m", "n"]),
], [
  ["zero"],
  ["self"],
  "eyA6c2VsZiB8CgkJMC8xCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Fraction_2(0n, 1n);
  }, ["self"]),
]]);
_declareMethodList_3(["@Cache"], "Fraction", [[
  ["unicodeFractionsTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3VuaWNvZGVGcmFjdGlvbnNUYWJsZScpIHsKCQkJKAoJCQkJJ+KFkic6IDEvMTAsIC8qIDAuMSAqLwoJCQkJJ+KFkSc6IDEvOSwgLyogMS4xMTEgKi8KCQkJCSfihZsnOiAxLzgsIC8qIDAuMTI1ICovCgkJCQkn4oWQJzogMS83LCAvKiAwLjE0MiAqLwoJCQkJJ+KFmSc6IDEvNiwgLyogMC4xNjYgKi8KCQkJCSfihZUnOiAxLzUsIC8qIDAuMiAqLwoJCQkJJ8K8JzogMS80LCAvKiAwLjI1ICovCgkJCQkn4oWTJzogMS8zLCAvKiAwLjMzMyAqLwoJCQkJJ+KFnCc6IDMvOCwgLyogMC4zNzUgKi8KCQkJCSfihZYnOiAyLzUsIC8qIDAuNCAqLwoJCQkJJ8K9JzogMS8yLCAvKiAwLjUgKi8KCQkJCSfihZcnOiAzLzUsIC8qIDAuNiAqLwoJCQkJJ+KFnSc6IDUvOCwgLyogMC42MjUgKi8KCQkJCSfihZQnOiAyLzMsIC8qIDAuNjY2ICovCgkJCQknwr4nOiAzLzQsIC8qIDAuNzUgKi8KCQkJCSfihZgnOiA0LzUsIC8qIDAuOCAqLwoJCQkJJ+KFmic6IDUvNiwgLyogMC44MzMgKi8KCQkJCSfihZ4nOiA3LzggLyogMC44NzUgKi8KCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "unicodeFractionsTable",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_1([
          ["⅒", _Fraction_2(1n, 10n)],
          ["⅑", _Fraction_2(1n, 9n)],
          ["⅛", _Fraction_2(1n, 8n)],
          ["⅐", _Fraction_2(1n, 7n)],
          ["⅙", _Fraction_2(1n, 6n)],
          ["⅕", _Fraction_2(1n, 5n)],
          ["¼", _Fraction_2(1n, 4n)],
          ["⅓", _Fraction_2(1n, 3n)],
          ["⅜", _Fraction_2(3n, 8n)],
          ["⅖", _Fraction_2(2n, 5n)],
          ["½", _Fraction_2(1n, 2n)],
          ["⅗", _Fraction_2(3n, 5n)],
          ["⅝", _Fraction_2(5n, 8n)],
          ["⅔", _Fraction_2(2n, 3n)],
          ["¾", _Fraction_2(3n, 4n)],
          ["⅘", _Fraction_2(4n, 5n)],
          ["⅚", _Fraction_2(5n, 6n)],
          ["⅞", _Fraction_2(7n, 8n)],
        ]);
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Integer"], "Fraction", [[
  ["Fraction", "R"],
  ["numerator", "denominator"],
  "eyA6bnVtZXJhdG9yIDpkZW5vbWluYXRvciB8CgkJZGVub21pbmF0b3IuaXNJbnRlZ2VyVmFsdWVkTnVtYmVyLmlmIHsKCQkJdW5jaGVja2VkRnJhY3Rpb24oCgkJCQludW1lcmF0b3IsCgkJCQlJbnRlZ2VyKGRlbm9taW5hdG9yKQoJCQkpLnNpbXBsaWZ5IQoJCX0gewoJCQlkZW5vbWluYXRvci5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KAoJCQkJbnVtZXJhdG9yLAoJCQkJZGl2aWRlLzIKCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_numerator, _denominator) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_denominator),
      sl.annotateFunction(function () {
        /* Statements */
        return _simplifyInPlace_1(
          _uncheckedFraction_2(_numerator, _Integer_1(_denominator)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_denominator, _numerator, _divide_2);
      }, []),
    );
  }, ["numerator", "denominator"]),
], [
  ["adaptToFractionAndApply"],
  ["self", "aFraction", "aFunction/2"],
  "eyA6c2VsZiA6YUZyYWN0aW9uIDphRnVuY3Rpb24vMiB8CgkJYUZ1bmN0aW9uKAoJCQlhRnJhY3Rpb24sCgkJCXVuY2hlY2tlZEZyYWN0aW9uKHNlbGYsIDFMKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _aFraction, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFraction, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_aFraction, _uncheckedFraction_2(_self, 1n));
  }, ["self", "aFraction", "aFunction/2"]),
]]);
_declareMethodList_3(["Float"], "Fraction", [[
  ["Fraction", "R"],
  ["numerator", "denominator"],
  "eyA6bnVtZXJhdG9yIDpkZW5vbWluYXRvciB8CgkJbnVtZXJhdG9yLmlzTmFOLmlmIHsKCQkJTmFOCgkJfSB7CgkJCUZyYWN0aW9uKEludGVnZXIobnVtZXJhdG9yKSwgZGVub21pbmF0b3IpCgkJfQoJfQ==",
  sl.annotateFunction(function (_numerator, _denominator) {
    /* Statements */
    return _if_3(
      _isNaN_1(_numerator),
      sl.annotateFunction(function () {
        /* Statements */
        return NaN;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(_Integer_1(_numerator), _denominator);
      }, []),
    );
  }, ["numerator", "denominator"]),
], [
  ["adaptToFractionAndApply"],
  ["self", "aFraction", "aFunction/2"],
  "eyA6c2VsZiA6YUZyYWN0aW9uIDphRnVuY3Rpb24vMiB8CgkJYUZ1bmN0aW9uKAoJCQlGbG9hdChhRnJhY3Rpb24pLAoJCQlzZWxmCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _aFraction, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFraction, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_Float_1(_aFraction), _self);
  }, ["self", "aFraction", "aFunction/2"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Fraction", [[
  ["arithmeticDerivative"],
  ["self"],
  "eyA6c2VsZiBJbnRlZ2VyIHwKCQl1bmNoZWNrZWRGcmFjdGlvbihzZWxmLCAxTCkKCQkuYXJpdGhtZXRpY0Rlcml2YXRpdmUKCQkuSW50ZWdlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _self = _Integer_1(_self);
    return _Integer_1(_arithmeticDerivative_1(_uncheckedFraction_2(_self, 1n)));
  }, ["self"]),
], [
  ["integerToFraction"],
  ["self"],
  "eyA6c2VsZiBJbnRlZ2VyIHwKCQl1bmNoZWNrZWRGcmFjdGlvbigKCQkJc2VsZiwKCQkJMUwKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _self = _Integer_1(_self);
    return _uncheckedFraction_2(_self, 1n);
  }, ["self"]),
], [
  ["numeratorDenominator"],
  ["self"],
  "eyA6c2VsZiBJbnRlZ2VyIHwKCQlbCgkJCXNlbGYsCgkJCTFMCgkJXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _self = _Integer_1(_self);
    return [_self, 1n];
  }, ["self"]),
]]);
_declareMethodList_3(["@Sequence"], "Fraction", [[
  ["Fraction", "R"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9Db2xsZWN0aW9uQW5kQXBwbHkoc2VsZiwgRnJhY3Rpb24vMikKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_anObject, _self, _Fraction_2);
  }, ["self", "anObject"]),
]]);
_declareMethodList_3(["@Collection"], "Fraction", [[
  ["adaptToFractionAndApply"],
  ["self", "aFraction", "aFunction/2"],
  "eyA6c2VsZiA6YUZyYWN0aW9uIDphRnVuY3Rpb24vMiB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oYUZyYWN0aW9uLCBlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFraction, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFraction, _aFunction_2",
    ); /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_2(_aFraction, _each);
      }, ["each"]),
    );
  }, ["self", "aFraction", "aFunction/2"]),
]]);
_declareMethodList_3(["List"], "Fraction", [[
  ["Fraction", "listToFraction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCWxldCBbbiwgZF0gPSBlYWNoOwoJCQlGcmFjdGlvbihuLCBkKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar9 = _assertIsOfSize_2(_each, 2n);
        let _n = _at_2(__SplVar9, 1n);
        let _d = _at_2(__SplVar9, 2n);
        return _Fraction_2(_n, _d);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["lambdomaMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGY7CgkJRnJhY3Rpb24vMgoJCS5zd2FwCgkJLnRhYmxlKFsxIC4uIG1dLCBbMSAuLiBuXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar10 = _assertIsOfSize_2(_self, 2n);
    let _m = _at_2(__SplVar10, 1n);
    let _n = _at_2(__SplVar10, 2n);
    return _table_3(
      _swap_1(_Fraction_2),
      _listRange_2(1n, _m),
      _listRange_2(1n, _n),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "Fraction", [[
  ["adaptToFractionAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCS8qIE1vZGVsOiBTbWFsbEludGVnZXIgfCBJbnRlZ2VyICovCgkJYUZ1bmN0aW9uKAoJCQlGbG9hdChvcGVyYW5kKSwKCQkJc2VsZgoJCSkKCX0=",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_Float_1(_operand), _self);
  }, ["self", "operand", "aFunction/2"]),
]]);
_declareMethodList_3(["Float", "Integer"], "Fraction", [[
  ["rationalize", "approximateFraction"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWYgewoJCQl1bmNoZWNrZWRGcmFjdGlvbihJbnRlZ2VyKHNlbGYpLCAxTCkKCQl9IHsKCQkJbGV0IGMgPSBzZWxmLmFicy5jb250aW51ZWRGcmFjdGlvbigxNkwpOwoJCQlsZXQgbCA9IGMuc2VtaWNvbnZlcmdlbnRzKGVwc2lsb24pOwoJCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJCWwuZG8geyA6ciB8CgkJCQkJKChzZWxmIC0gcikuYWJzIDwgZXBzaWxvbikuaWZUcnVlIHsKCQkJCQkJc2VsZi5jb3B5U2lnbihyKS5yZXR1cm4KCQkJCQl9CgkJCQl9OwoJCQkJc2VsZi5jb3B5U2lnbihsLmxhc3QpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(_Integer_1(_self), 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _continuedFraction_2(_abs_1(_self), 16n);
        let _l = _semiconvergents_2(_c, _epsilon);
        return _withReturn_1(sl.annotateFunction(function (_return_1) {
          sl.splArityCheck(
            _return_1,
            1,
            "Function definition: _return_1",
          ); /* Statements */
          _do_2(
            _l,
            sl.annotateFunction(function (_r) {
              /* Statements */
              return _ifTrue_2(
                _lessThanSign_2(_abs_1(_hyphenMinus_2(_self, _r)), _epsilon),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(_copySign_2(_self, _r));
                }, []),
              );
            }, ["r"]),
          );
          return _copySign_2(_self, _last_1(_l));
        }, ["return/1"]));
      }, []),
    );
  }, ["self", "epsilon"]),
], [
  ["rationalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYXRpb25hbGl6ZSgxLjBFLTUpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rationalize_2(_self, _times_2(1.0, _power_2(10.0, -5.0)));
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Fraction", [[
  ["isFractionString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bLStdP1swLTldKy9bMC05XSskJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _matchesRegularExpression_2(_self, "^[-+]?[0-9]+/[0-9]+$");
  }, ["self"]),
], [
  ["parseFraction"],
  ["self", "elseClause/0", "separator"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIDpzZXBhcmF0b3IgfAoJCXNlbGYuaW5jbHVkZXNTdWJzdHJpbmcoc2VwYXJhdG9yKS5pZiB7CgkJCWxldCBwYXJ0cyA9IHNlbGYuc3BsaXRPbihzZXBhcmF0b3IpOwoJCQkocGFydHMuc2l6ZSA9IDIpLmlmIHsKCQkJCUZyYWN0aW9uKAoJCQkJCXBhcnRzWzFdLnBhcnNlRGVjaW1hbEludGVnZXIoZWxzZUNsYXVzZS8wKSwKCQkJCQlwYXJ0c1syXS5wYXJzZURlY2ltYWxJbnRlZ2VyKGVsc2VDbGF1c2UvMCkKCQkJCSkKCQkJfSB7CgkJCQllbHNlQ2xhdXNlKCkKCQkJfQoJCX0gewoJCQllbHNlQ2xhdXNlKCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _elseClause_0, _separator) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0, _separator",
    ); /* Statements */
    return _if_3(
      _includesSubstring_2(_self, _separator),
      sl.annotateFunction(function () {
        /* Statements */
        let _parts = _splitOn_2(_self, _separator);
        return _if_3(
          _equalsSign_2(_size_1(_parts), 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _Fraction_2(
              _parseDecimalInteger_2(_at_2(_parts, 1n), _elseClause_0),
              _parseDecimalInteger_2(_at_2(_parts, 2n), _elseClause_0),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _elseClause_0();
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0", "separator"]),
], [
  ["parseFraction"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlzZWxmLnBhcnNlRnJhY3Rpb24oZWxzZUNsYXVzZS8wLCAnLycpCgl9",
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    ); /* Statements */
    return _parseFraction_3(_self, _elseClause_0, "/");
  }, ["self", "elseClause/0"]),
], [
  ["parseFraction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZUZyYWN0aW9uIHsKCQkJc2VsZi5lcnJvcigncGFyc2VGcmFjdGlvbjogcGFyc2UgZmFpbGVkJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseFraction_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseFraction: parse failed");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Fraction", "Float"], "Fraction", [[
  ["deriveDecimalFraction"],
  ["self", "scale"],
  "eyA6c2VsZiA6c2NhbGUgfAoJCXNlbGYuZGVyaXZlRnJhY3Rpb25PdmVyKDEwTCBeIEludGVnZXIoc2NhbGUpKQoJfQ==",
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _deriveFractionOver_2(
      _self,
      _circumflexAccent_2(10n, _Integer_1(_scale)),
    );
  }, ["self", "scale"]),
], [
  ["deriveFractionOver"],
  ["self", "denominator"],
  "eyA6c2VsZiA6ZGVub21pbmF0b3IgfAoJCXNlbGYuaXNJbnRlZ2VyVmFsdWVkTnVtYmVyLmlmIHsKCQkJdW5jaGVja2VkRnJhY3Rpb24oCgkJCQlJbnRlZ2VyKHNlbGYpLAoJCQkJMUwKCQkJKQoJCX0gewoJCQlGcmFjdGlvbigKCQkJCShzZWxmICogSW50ZWdlcihkZW5vbWluYXRvcikpLnJvdW5kLAoJCQkJZGVub21pbmF0b3IKCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _denominator) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedFraction_2(_Integer_1(_self), 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(
          _round_1(_asterisk_2(_self, _Integer_1(_denominator))),
          _denominator,
        );
      }, []),
    );
  }, ["self", "denominator"]),
]]);
_declareMethodList_3(["Record"], "Fraction", [[
  ["recordToFraction"],
  ["self"],
  "eyA6c2VsZiB8CgkJRnJhY3Rpb24oCgkJCXNlbGZbJ251bWVyYXRvciddLAoJCQlzZWxmWydkZW5vbWluYXRvciddCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Fraction_2(_at_2(_self, "numerator"), _at_2(_self, "denominator"));
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "Fraction", [[
  ["fareyApproximants"],
  ["x", "n"],
  "eyA6eCA6biB8CgkJbGV0IHAgPSBGcmFjdGlvbih4LmZsb29yLCAxTCk7CgkJbGV0IHEgPSBwICsgMTsKCQlsZXQgYSA9IFtwLCBxXTsKCQkobiAtIDIpLnRpbWVzUmVwZWF0IHsKCQkJbGV0IHAgPSBhLmRldGVjdExhc3QgeyA6eSB8CgkJCQl5IDwgeAoJCQl9OwoJCQlsZXQgcSA9IGEuZGV0ZWN0TGFzdCB7IDp5IHwKCQkJCXkgPiB4CgkJCX07CgkJCWEuYWRkIShwLm1lZGlhbnQocSkpCgkJfTsKCQlhCgl9",
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _p = _Fraction_2(_floor_1(_x), 1n);
    let _q = _plusSign_2(_p, 1n);
    let _a = [_p, _q];
    _timesRepeat_2(
      _hyphenMinus_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let _p = _detectLast_2(
          _a,
          sl.annotateFunction(function (_y) {
            /* Statements */
            return _lessThanSign_2(_y, _x);
          }, ["y"]),
        );
        let _q = _detectLast_2(
          _a,
          sl.annotateFunction(function (_y) {
            /* Statements */
            return _greaterThanSign_2(_y, _x);
          }, ["y"]),
        );
        return _addInPlace_2(_a, _mediant_2(_p, _q));
      }, []),
    );
    return _a;
  }, ["x", "n"]),
], [
  ["fareyConvergence"],
  ["x", "n"],
  "eyA6eCA6biB8CgkJbGV0IG4xID0gMEw7CgkJbGV0IGQxID0gMUw7CgkJbGV0IG45ID0gMUw7CgkJbGV0IGQ5ID0gMUw7CgkJbGV0IGYgPSAwTDsKCQlsZXQgZnAgPSB4LmZyYWN0aW9uYWxQYXJ0OwoJCWxldCBhID0gWwoJCQlGcmFjdGlvbigKCQkJCSgyTCAqIGZwID4gMUwpLmlmIHsgeC5jZWlsaW5nIH0geyB4LmZsb29yIH0sCgkJCQkxTAoJCQkpCgkJXTsKCQl7CgkJCWQxICsgZDkgPCBuCgkJfS53aGlsZVRydWUgewoJCQlsZXQgYTEgPSBGcmFjdGlvbihuMSwgZDEpOwoJCQlsZXQgYTkgPSBGcmFjdGlvbihuOSwgZDkpOwoJCQlsZXQgbjAgPSBuMSArIG45OwoJCQlsZXQgZDAgPSBkMSArIGQ5OwoJCQlsZXQgYTAgPSBGcmFjdGlvbihuMCwgZDApOwoJCQkoYTAgPCBmcCkuaWYgewoJCQkJYTEgOj0gYTA7CgkJCQluMSA6PSBuMDsKCQkJCWQxIDo9IGQwCgkJCX0gewoJCQkJYTkgOj0gYTA7CgkJCQluOSA6PSBuMDsKCQkJCWQ5IDo9IGQwCgkJCX07CgkJCShhYnMoZnAgLSBmKSA+IGFicyhmcCAtIGEwKSkuaWZUcnVlIHsKCQkJCWYgOj0gYTA7CgkJCQlhLmFkZCEoYTAgKyB4LmludGVnZXJQYXJ0KQoJCQl9CgkJfTsKCQlhCgl9",
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _n1 = 0n;
    let _d1 = 1n;
    let _n9 = 1n;
    let _d9 = 1n;
    let _f = 0n;
    let _fp = _fractionalPart_1(_x);
    let _a = [
      _Fraction_2(
        _if_3(
          _greaterThanSign_2(_asterisk_2(2n, _fp), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _ceiling_1(_x);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _floor_1(_x);
          }, []),
        ),
        1n,
      ),
    ];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_plusSign_2(_d1, _d9), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a1 = _Fraction_2(_n1, _d1);
        let _a9 = _Fraction_2(_n9, _d9);
        let _n0 = _plusSign_2(_n1, _n9);
        let _d0 = _plusSign_2(_d1, _d9);
        let _a0 = _Fraction_2(_n0, _d0);
        _if_3(
          _lessThanSign_2(_a0, _fp),
          sl.annotateFunction(function () {
            /* Statements */
            _a1 = _a0;
            _n1 = _n0;
            return _d1 = _d0;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _a9 = _a0;
            _n9 = _n0;
            return _d9 = _d0;
          }, []),
        );
        return _ifTrue_2(
          _greaterThanSign_2(
            _abs_1(_hyphenMinus_2(_fp, _f)),
            _abs_1(_hyphenMinus_2(_fp, _a0)),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _f = _a0;
            return _addInPlace_2(_a, _plusSign_2(_a0, _integerPart_1(_x)));
          }, []),
        );
      }, []),
    );
    return _a;
  }, ["x", "n"]),
]]);
_declareMethodList_3(["Integer"], "Fraction", [[
  ["raisedToFraction"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJdW5jaGVja2VkRnJhY3Rpb24oc2VsZiwgMUwpCgkJLnJhaXNlZFRvRnJhY3Rpb24ob3BlcmFuZCkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _raisedToFraction_2(_uncheckedFraction_2(_self, 1n), _operand);
  }, ["self", "operand"]),
]]);
