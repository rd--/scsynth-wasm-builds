_declareType_6(
  "UnivariatePolynomial",
  false,
  "UnivariatePolynomial",
  ["@Object", "@Copy", "@Store", "@Equal"],
  ["coefficientList"],
  "List",
);
_declareMethodList_3(["UnivariatePolynomial"], "UnivariatePolynomial", [[
  ["assertIsNormal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc05vcm1hbC5pZkZhbHNlIHsKCQkJc2VsZi5lcnJvcignYXNzZXJ0SXNOb3JtYWw6IG5vdCBub3JtYWwnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifFalse_2(
      _isNormal_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "assertIsNormal: not normal");
      }, []),
    );
  }, ["self"]),
], [
  ["at"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJc2VsZi5jb2VmZmljaWVudExpc3QuZXZhbHVhdGVVbml2YXJpYXRlUG9seW5vbWlhbCh4KQoJfQ==",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    return _evaluateUnivariatePolynomial_2(_coefficientList_1(_self), _x);
  }, ["self", "x"]),
], [
  ["atAll"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXNlbGYuYXQoZWFjaCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _collect_2(
      _aCollection,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _at_2(_self, _each);
      }, ["each"]),
    );
  }, ["self", "aCollection"]),
], [
  ["atAllPath"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IFtpbmRpY2VzXSA9IG9wZXJhbmQ7CgkJaW5kaWNlcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQlzZWxmLmF0KGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_operand, 1n);
    let _indices = _at_2(__SplVar1, 1n);
    return _collect_2(
      _indices,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _at_2(_self, _each);
      }, ["each"]),
    );
  }, ["self", "operand"]),
], [
  ["degree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2VmZmljaWVudExpc3Quc2l6ZSAtIDFMCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_size_1(_coefficientList_1(_self)), 1n);
  }, ["self"]),
], [
  ["discriminant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2VmZmljaWVudExpc3QuZGlzY3JpbWluYW50Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _discriminant_1(_coefficientList_1(_self));
  }, ["self"]),
], [
  ["euclideanAlgorithm"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IGEgPSBzZWxmOwoJCWxldCBiID0gb3BlcmFuZDsKCQl7CgkJCWIuaXNaZXJvCgkJfS53aGlsZUZhbHNlIHsKCQkJbGV0IHIgPSBhLnJlbWFpbmRlcihiKTsKCQkJYSA6PSBiOwoJCQliIDo9IHIKCQl9OwoJCWEKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let _a = _self;
    let _b = _operand;
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isZero_1(_b);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = _remainder_2(_a, _b);
        _a = _b;
        return _b = _r;
      }, []),
    );
    return _a;
  }, ["self", "operand"]),
], [
  ["exponent"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWdyZWUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _degree_1(_self);
  }, ["self"]),
], [
  ["gcd"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5ldWNsaWRlYW5BbGdvcml0aG0ob3BlcmFuZCkubW9uaWNQb2x5bm9taWFsCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _monicPolynomial_1(_euclideanAlgorithm_2(_self, _operand));
  }, ["self", "operand"]),
], [
  ["isEqualBy"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCW9wZXJhbmQuaXNVbml2YXJpYXRlUG9seW5vbWlhbCAmIHsKCQkJYUZ1bmN0aW9uKHNlbGYuY29lZmZpY2llbnRMaXN0LCBvcGVyYW5kLmNvZWZmaWNpZW50TGlzdCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isUnivariatePolynomial_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_2(
          _coefficientList_1(_self),
          _coefficientList_1(_operand),
        );
      }, []),
    );
  }, ["self", "operand", "aFunction/2"]),
], [
  ["isNormal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1N5bWJvbGljIHwgewoJCQlsZXQgYyA9IHNlbGYuY29lZmZpY2llbnRMaXN0OwoJCQkoYy5zaXplID0gMEwpIHwgewoJCQkJYy5sYXN0ICE9IDBMCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _isSymbolic_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _coefficientList_1(_self);
        return _verticalLine_2(
          _equalsSign_2(_size_1(_c), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _exclamationMarkEqualsSign_2(_last_1(_c), 0n);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isSymbolic"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2VmZmljaWVudExpc3QuYWxsU2F0aXNmeShpc1N5bWJvbC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_coefficientList_1(_self), _isSymbol_1);
  }, ["self"]),
], [
  ["isUnimodal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2VmZmljaWVudExpc3QuaXNVbmltb2RhbAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isUnimodal_1(_coefficientList_1(_self));
  }, ["self"]),
], [
  ["isZero"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2VmZmljaWVudExpc3QuaXNFbXB0eQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isEmpty_1(_coefficientList_1(_self));
  }, ["self"]),
], [
  ["leadingCoefficient"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2VmZmljaWVudExpc3QubGFzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _last_1(_coefficientList_1(_self));
  }, ["self"]),
], [
  ["mod", "percentSign"],
  ["self", "modulus"],
  "eyA6c2VsZiA6bW9kdWx1cyB8CgkJVW5pdmFyaWF0ZVBvbHlub21pYWwoCgkJCXNlbGYuY29lZmZpY2llbnRMaXN0ICUgbW9kdWx1cwoJCSkKCX0=",
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    return _UnivariatePolynomial_1(
      _percentSign_2(_coefficientList_1(_self), _modulus),
    );
  }, ["self", "modulus"]),
], [
  ["monicPolynomial"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIHNlbGYubGVhZGluZ0NvZWZmaWNpZW50LnJlY2lwcm9jYWwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _reciprocal_1(_leadingCoefficient_1(_self)));
  }, ["self"]),
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIC0xTAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, -1n);
  }, ["self"]),
], [
  ["normalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1N5bWJvbGljLm5vdC5pZlRydWUgewoJCQlsZXQgYyA9IHNlbGYuY29lZmZpY2llbnRMaXN0OwoJCQl7CgkJCQljLnNpemUgPiAwTCAmIHsKCQkJCQljLmxhc3QgPSAwTAoJCQkJfQoJCQl9LndoaWxlVHJ1ZSB7CgkJCQljLnJlbW92ZUxhc3QhCgkJCX0KCQl9OwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifTrue_2(
      _not_1(_isSymbolic_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _coefficientList_1(_self);
        return _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _greaterThanSign_2(_size_1(_c), 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_last_1(_c), 0n);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _removeLastInPlace_1(_c);
          }, []),
        );
      }, []),
    );
    return _self;
  }, ["self"]),
], [
  ["plus", "plusSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IGMxID0gc2VsZi5jb2VmZmljaWVudExpc3Q7CgkJbGV0IGMyID0gb3BlcmFuZC5jb2VmZmljaWVudExpc3Q7CgkJbGV0IG4gPSBjMS5zaXplLm1heChjMi5zaXplKTsKCQlVbml2YXJpYXRlUG9seW5vbWlhbCgKCQkJYzEucGFkUmlnaHQoW25dLCAwTCkKCQkJKwoJCQljMi5wYWRSaWdodChbbl0sIDBMKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let _c1 = _coefficientList_1(_self);
    let _c2 = _coefficientList_1(_operand);
    let _n = _max_2(_size_1(_c1), _size_1(_c2));
    return _UnivariatePolynomial_1(
      _plusSign_2(_padRight_3(_c1, [_n], 0n), _padRight_3(_c2, [_n], 0n)),
    );
  }, ["self", "operand"]),
], [
  ["polynomialGcd"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5nY2Qob3BlcmFuZCkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _gcd_2(_self, _operand);
  }, ["self", "operand"]),
], [
  ["polynomialQuotient"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5xdW90aWVudChvcGVyYW5kKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _quotient_2(_self, _operand);
  }, ["self", "operand"]),
], [
  ["polynomialQuotientRemainder"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5xdW90aWVudFJlbWFpbmRlcihvcGVyYW5kKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _quotientRemainder_2(_self, _operand);
  }, ["self", "operand"]),
], [
  ["polynomialRemainder"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5yZW1haW5kZXIob3BlcmFuZCkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _remainder_2(_self, _operand);
  }, ["self", "operand"]),
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2VmZmljaWVudExpc3QgOj0gc2VsZi5jb2VmZmljaWVudExpc3QuY29weQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coefficientListMutateInPlace_2(
      _self,
      _copy_1(_coefficientList_1(_self)),
    );
  }, ["self"]),
], [
  ["power", "circumflexAccent"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKG9wZXJhbmQgPSAwTCkuaWYgewoJCQlQb2x5bm9taWFsKFsxTF0pCgkJfSB7CgkJCWxldCBhbnN3ZXIgPSBzZWxmOwoJCQkob3BlcmFuZCAtIDFMKS50aW1lc1JlcGVhdCB7CgkJCQlhbnN3ZXIgOj0gYW5zd2VyICogc2VsZgoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_operand, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _Polynomial_1([1n]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _self;
        _timesRepeat_2(
          _hyphenMinus_2(_operand, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _answer = _asterisk_2(_answer, _self);
          }, []),
        );
        return _answer;
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["quotient", "solidusSolidus"],
  ["numerator", "denominator"],
  "eyA6bnVtZXJhdG9yIDpkZW5vbWluYXRvciB8CgkJbGV0IFtxLCBfXSA9IG51bWVyYXRvci5xdW90aWVudFJlbWFpbmRlcihkZW5vbWluYXRvcik7CgkJcQoJfQ==",
  sl.annotateFunction(function (_numerator, _denominator) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(
      _quotientRemainder_2(_numerator, _denominator),
      2n,
    );
    let _q = _at_2(__SplVar2, 1n);
    let __SplUnused8 = _at_2(__SplVar2, 2n);
    return _q;
  }, ["numerator", "denominator"]),
], [
  ["quotientRemainder"],
  ["numerator", "denominator"],
  "eyA6bnVtZXJhdG9yIDpkZW5vbWluYXRvciB8CgkJbGV0IHF1b3RpZW50ID0gVW5pdmFyaWF0ZVBvbHlub21pYWwoW10pOwoJCWxldCByZW1haW5kZXIgPSBudW1lcmF0b3IuY29weTsKCQlsZXQgZGVub21pbmF0b3JEZWdyZWUgPSBkZW5vbWluYXRvci5kZWdyZWU7CgkJbGV0IGRlbm9taW5hdG9yTGVhZGluZ0NvZWZmaWNpZW50ID0gZGVub21pbmF0b3IubGVhZGluZ0NvZWZmaWNpZW50OwoJCXsKCQkJcmVtYWluZGVyLmRlZ3JlZSA+PSBkZW5vbWluYXRvckRlZ3JlZQoJCX0ud2hpbGVUcnVlIHsKCQkJbGV0IGV4cG9uZW50ID0gcmVtYWluZGVyLmRlZ3JlZSAtIGRlbm9taW5hdG9yRGVncmVlOwoJCQlsZXQgY29lZmZpY2llbnQgPSAoCgkJCQlyZW1haW5kZXIubGVhZGluZ0NvZWZmaWNpZW50CgkJCQkvCgkJCQlkZW5vbWluYXRvckxlYWRpbmdDb2VmZmljaWVudAoJCQkpOwoJCQlsZXQgdGVtcG9yYXJ5ID0gVW5pdmFyaWF0ZVBvbHlub21pYWwoCgkJCQlNYXAoW1tleHBvbmVudCwgY29lZmZpY2llbnRdXSkKCQkJKTsKCQkJcXVvdGllbnQgOj0gcXVvdGllbnQgKyB0ZW1wb3Jhcnk7CgkJCXJlbWFpbmRlciA6PSByZW1haW5kZXIgLSAodGVtcG9yYXJ5ICogZGVub21pbmF0b3IpCgkJfTsKCQlbcXVvdGllbnQsIHJlbWFpbmRlcl0KCX0=",
  sl.annotateFunction(function (_numerator, _denominator) {
    /* Statements */
    let _quotient = _UnivariatePolynomial_1([]);
    let _remainder = _copy_1(_numerator);
    let _denominatorDegree = _degree_1(_denominator);
    let _denominatorLeadingCoefficient = _leadingCoefficient_1(_denominator);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSignEqualsSign_2(
          _degree_1(_remainder),
          _denominatorDegree,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _exponent = _hyphenMinus_2(
          _degree_1(_remainder),
          _denominatorDegree,
        );
        let _coefficient = _solidus_2(
          _leadingCoefficient_1(_remainder),
          _denominatorLeadingCoefficient,
        );
        let _temporary = _UnivariatePolynomial_1(
          _Map_1([[_exponent, _coefficient]]),
        );
        _quotient = _plusSign_2(_quotient, _temporary);
        return _remainder = _hyphenMinus_2(
          _remainder,
          _asterisk_2(_temporary, _denominator),
        );
      }, []),
    );
    return [_quotient, _remainder];
  }, ["numerator", "denominator"]),
], [
  ["remainder", "reverseSolidusReverseSolidus"],
  ["numerator", "denominator"],
  "eyA6bnVtZXJhdG9yIDpkZW5vbWluYXRvciB8CgkJbGV0IFtfLCByXSA9IG51bWVyYXRvci5xdW90aWVudFJlbWFpbmRlcihkZW5vbWluYXRvcik7CgkJcgoJfQ==",
  sl.annotateFunction(function (_numerator, _denominator) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(
      _quotientRemainder_2(_numerator, _denominator),
      2n,
    );
    let __SplUnused9 = _at_2(__SplVar3, 1n);
    let _r = _at_2(__SplVar3, 2n);
    return _r;
  }, ["numerator", "denominator"]),
], [
  ["resultant"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5jb2VmZmljaWVudExpc3QucmVzdWx0YW50KAoJCQlvcGVyYW5kLmNvZWZmaWNpZW50TGlzdAoJCSkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _resultant_2(
      _coefficientList_1(_self),
      _coefficientList_1(_operand),
    );
  }, ["self", "operand"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZiArIG9wZXJhbmQubmVnYXRlCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _plusSign_2(_self, _negate_1(_operand));
  }, ["self", "operand"]),
], [
  ["terms"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IE1hcCgpOwoJCXNlbGYuY29lZmZpY2llbnRMaXN0LndpdGhJbmRleERvIHsgOmMgOmkgfAoJCQkoYyAhPSAwTCkuaWZUcnVlIHsKCQkJCWFuc3dlci5hZGQhKAoJCQkJCShpIC0gMUwpIC0+IGMKCQkJCSkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _Map_0();
    _withIndexDo_2(
      _coefficientList_1(_self),
      sl.annotateFunction(function (_c, _i) {
        /* Statements */
        return _ifTrue_2(
          _exclamationMarkEqualsSign_2(_c, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(
              _answer,
              _hyphenMinusGreaterThanSign_2(_hyphenMinus_2(_i, 1n), _c),
            );
          }, []),
        );
      }, ["c", "i"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["times", "asterisk"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IGEgPSBzZWxmLmNvZWZmaWNpZW50TGlzdDsKCQlvcGVyYW5kLmlzVW5pdmFyaWF0ZVBvbHlub21pYWwuaWYgewoJCQlsZXQgYiA9IG9wZXJhbmQuY29lZmZpY2llbnRMaXN0OwoJCQlsZXQgbSA9IGEuc2l6ZTsKCQkJbGV0IG4gPSBiLnNpemU7CgkJCWxldCBjID0gTGlzdChtICsgbiAtIDFMLCAwTCk7CgkJCTFMLnRvRG8obSkgeyA6aSB8CgkJCQkxTC50b0RvKG4pIHsgOmogfAoJCQkJCWNbaSArIGogLSAxTF0gOj0gY1tpICsgaiAtIDFMXSArIChhW2ldICogYltqXSkKCQkJCX0KCQkJfTsKCQkJVW5pdmFyaWF0ZVBvbHlub21pYWwoYykKCQl9IHsKCQkJVW5pdmFyaWF0ZVBvbHlub21pYWwoYSAqIG9wZXJhbmQpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let _a = _coefficientList_1(_self);
    return _if_3(
      _isUnivariatePolynomial_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        let _b = _coefficientList_1(_operand);
        let _m = _size_1(_a);
        let _n = _size_1(_b);
        let _c = _List_2(_hyphenMinus_2(_plusSign_2(_m, _n), 1n), 0n);
        _toDo_3(
          1n,
          _m,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _toDo_3(
              1n,
              _n,
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _putInPlace_3(
                  _c,
                  _hyphenMinus_2(_plusSign_2(_i, _j), 1n),
                  _plusSign_2(
                    _at_2(_c, _hyphenMinus_2(_plusSign_2(_i, _j), 1n)),
                    _asterisk_2(_at_2(_a, _i), _at_2(_b, _j)),
                  ),
                );
              }, ["j"]),
            );
          }, ["i"]),
        );
        return _UnivariatePolynomial_1(_c);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _UnivariatePolynomial_1(_asterisk_2(_a, _operand));
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["unaryFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmNvZWZmaWNpZW50TGlzdDsKCQl7IDp4IHwKCQkJYy5ldmFsdWF0ZVVuaXZhcmlhdGVQb2x5bm9taWFsKHgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _coefficientList_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _evaluateUnivariatePolynomial_2(_c, _x);
    }, ["x"]);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "UnivariatePolynomial", [[
  ["UnivariatePolynomial"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkVW5pdmFyaWF0ZVBvbHlub21pYWwoc2VsZikubm9ybWFsaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _normalize_1(_uncheckedUnivariatePolynomial_1(_self));
  }, ["self"]),
], [
  ["discriminant"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSAtIDFMKS5jYXNlT2YoCgkJCVsKCQkJCTFMIC0+IHsgMUwgfSwKCQkJCTJMIC0+IHsKCQkJCQlsZXQgW2MsIGIsIGFdID0gc2VsZjsKCQkJCQliLnNxdWFyZSAtICg0TCAqIGEgKiBjKQoJCQkJfSwKCQkJCTNMIC0+IHsKCQkJCQlsZXQgW2QsIGMsIGIsIGFdID0gc2VsZjsKCQkJCQkoYi5zcXVhcmUgKiBjLnNxdWFyZSkKCQkJCQktICg0TCAqIGEgKiBjLmN1YmUpCgkJCQkJLSAoNEwgKiBiLmN1YmUgKiBkKQoJCQkJCS0gKDI3TCAqIGEuc3F1YXJlICogZC5zcXVhcmUpCgkJCQkJKyAoMThMICogYSAqIGIgKiBjICogZCkKCQkJCX0sCgkJCQk0TCAtPiB7CgkJCQkJLyoKCQkJCQkyNTZhwrNlwrMKCQkJCQktMTkyYcKyYmRlwrIKCQkJCQktMTI4YcKyY8KyZcKyCgkJCQkJKzE0NGHCsmNkwrJlCgkJCQkJLTI3YcKyZOKBtAoJCQkJCSsxNDRhYsKyY2XCsgoJCQkJCS02YWLCsmTCsmUKCQkJCQktODBhYmPCsmRlCgkJCQkJKzE4YWJjZMKzCgkJCQkJKzE2YWPigbRlCgkJCQkJLTRhY8KzZMKyCgkJCQkJLTI3YuKBtGXCsgoJCQkJCSsxOGLCs2NkZQoJCQkJCS00YsKzZMKzCgkJCQkJLTRiwrJjwrNlCgkJCQkJK2LCsmPCsmTCsgoJCQkJCSovCgkJCQkJbGV0IFtlLCBkLCBjLCBiLCBhXSA9IHNlbGY7CgkJCQkJWwoJCQkJCQkyNTZMICogYS5jdWJlICogZS5jdWJlLAoJCQkJCQktMTkyTCAqIGEuc3F1YXJlICogYiAqIGQgKiBlLnNxdWFyZSwKCQkJCQkJLTEyOEwgKiBhLnNxdWFyZSAqIGMuc3F1YXJlICogZS5zcXVhcmUsCgkJCQkJCTE0NEwgKiBhLnNxdWFyZSAqIGMgKiBkLnNxdWFyZSAqIGUsCgkJCQkJCS0yN0wgKiBhLnNxdWFyZSAqIChkIF4gNCksCgkJCQkJCTE0NEwgKiBhICogYi5zcXVhcmUgKiBjICogZS5zcXVhcmUsCgkJCQkJCS02TCAqIGEgKiBiLnNxdWFyZSAqIGQuc3F1YXJlICogZSwKCQkJCQkJLTgwTCAqIGEgKiBiICogYy5zcXVhcmUgKiBkICogZSwKCQkJCQkJMThMICogYSAqIGIgKiBjICogZC5jdWJlLAoJCQkJCQkxNkwgKiBhICogKGMgXiA0KSAqIGUsCgkJCQkJCS00TCAqIGEgKiBjLmN1YmUgKiBkLnNxdWFyZSwKCQkJCQkJLTI3TCAqIChiIF4gNCkgKiBlLnNxdWFyZSwKCQkJCQkJMThMICogYi5jdWJlICogYyAqIGQgKiBlLAoJCQkJCQktNEwgKiBiLmN1YmUgKiBkLmN1YmUsCgkJCQkJCS00TCAqIGIuc3F1YXJlICogYy5jdWJlICogZSwKCQkJCQkJMUwgKiBiLnNxdWFyZSAqIGMuc3F1YXJlICogZC5zcXVhcmUKCQkJCQldLnN1bQoJCQkJfQoJCQldCgkJKSB7CgkJCXNlbGYuZXJyb3IoJ2Rpc2NyaW1pbmFudDogZGVncmVl4omgezEsMiwzLDR9JykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _hyphenMinus_2(_size_1(_self), 1n),
      [
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar4 = _assertIsOfSize_2(_self, 3n);
            let _c = _at_2(__SplVar4, 1n);
            let _b = _at_2(__SplVar4, 2n);
            let _a = _at_2(__SplVar4, 3n);
            return _hyphenMinus_2(
              _square_1(_b),
              _asterisk_2(_asterisk_2(4n, _a), _c),
            );
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          3n,
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar5 = _assertIsOfSize_2(_self, 4n);
            let _d = _at_2(__SplVar5, 1n);
            let _c = _at_2(__SplVar5, 2n);
            let _b = _at_2(__SplVar5, 3n);
            let _a = _at_2(__SplVar5, 4n);
            return _plusSign_2(
              _hyphenMinus_2(
                _hyphenMinus_2(
                  _hyphenMinus_2(
                    _asterisk_2(_square_1(_b), _square_1(_c)),
                    _asterisk_2(_asterisk_2(4n, _a), _cube_1(_c)),
                  ),
                  _asterisk_2(_asterisk_2(4n, _cube_1(_b)), _d),
                ),
                _asterisk_2(_asterisk_2(27n, _square_1(_a)), _square_1(_d)),
              ),
              _asterisk_2(
                _asterisk_2(_asterisk_2(_asterisk_2(18n, _a), _b), _c),
                _d,
              ),
            );
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          4n,
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar6 = _assertIsOfSize_2(_self, 5n);
            let _e = _at_2(__SplVar6, 1n);
            let _d = _at_2(__SplVar6, 2n);
            let _c = _at_2(__SplVar6, 3n);
            let _b = _at_2(__SplVar6, 4n);
            let _a = _at_2(__SplVar6, 5n);
            return _sum_1([
              _asterisk_2(_asterisk_2(256n, _cube_1(_a)), _cube_1(_e)),
              _asterisk_2(
                _asterisk_2(
                  _asterisk_2(_asterisk_2(-192n, _square_1(_a)), _b),
                  _d,
                ),
                _square_1(_e),
              ),
              _asterisk_2(
                _asterisk_2(_asterisk_2(-128n, _square_1(_a)), _square_1(_c)),
                _square_1(_e),
              ),
              _asterisk_2(
                _asterisk_2(
                  _asterisk_2(_asterisk_2(144n, _square_1(_a)), _c),
                  _square_1(_d),
                ),
                _e,
              ),
              _asterisk_2(
                _asterisk_2(-27n, _square_1(_a)),
                _circumflexAccent_2(_d, 4n),
              ),
              _asterisk_2(
                _asterisk_2(
                  _asterisk_2(_asterisk_2(144n, _a), _square_1(_b)),
                  _c,
                ),
                _square_1(_e),
              ),
              _asterisk_2(
                _asterisk_2(
                  _asterisk_2(_asterisk_2(-6n, _a), _square_1(_b)),
                  _square_1(_d),
                ),
                _e,
              ),
              _asterisk_2(
                _asterisk_2(
                  _asterisk_2(
                    _asterisk_2(_asterisk_2(-80n, _a), _b),
                    _square_1(_c),
                  ),
                  _d,
                ),
                _e,
              ),
              _asterisk_2(
                _asterisk_2(_asterisk_2(_asterisk_2(18n, _a), _b), _c),
                _cube_1(_d),
              ),
              _asterisk_2(
                _asterisk_2(_asterisk_2(16n, _a), _circumflexAccent_2(_c, 4n)),
                _e,
              ),
              _asterisk_2(
                _asterisk_2(_asterisk_2(-4n, _a), _cube_1(_c)),
                _square_1(_d),
              ),
              _asterisk_2(
                _asterisk_2(-27n, _circumflexAccent_2(_b, 4n)),
                _square_1(_e),
              ),
              _asterisk_2(
                _asterisk_2(_asterisk_2(_asterisk_2(18n, _cube_1(_b)), _c), _d),
                _e,
              ),
              _asterisk_2(_asterisk_2(-4n, _cube_1(_b)), _cube_1(_d)),
              _asterisk_2(
                _asterisk_2(_asterisk_2(-4n, _square_1(_b)), _cube_1(_c)),
                _e,
              ),
              _asterisk_2(
                _asterisk_2(_asterisk_2(1n, _square_1(_b)), _square_1(_c)),
                _square_1(_d),
              ),
            ]);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "discriminant: degree≠{1,2,3,4}");
      }, []),
    );
  }, ["self"]),
], [
  ["evaluateUnivariatePolynomial"],
  ["coefficientList", "x"],
  "eyA6Y29lZmZpY2llbnRMaXN0IDp4IHwKCQlsZXQgbiA9IGNvZWZmaWNpZW50TGlzdC5zaXplOwoJCShuID0gMEwpLmlmIHsKCQkJMEwKCQl9IHsKCQkJbGV0IGFuc3dlciA9IGNvZWZmaWNpZW50TGlzdFtuXTsKCQkJKG4gLSAxTCkuZG93blRvRG8oMUwpIHsgOmkgfAoJCQkJYW5zd2VyIDo9IHggKiBhbnN3ZXIgKyBjb2VmZmljaWVudExpc3RbaV0KCQkJfTsKCQkJYW5zd2VyCgkJfQoJfQ==",
  sl.annotateFunction(function (_coefficientList, _x) {
    /* Statements */
    let _n = _size_1(_coefficientList);
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _at_2(_coefficientList, _n);
        _downToDo_3(
          _hyphenMinus_2(_n, 1n),
          1n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _answer = _plusSign_2(
              _asterisk_2(_x, _answer),
              _at_2(_coefficientList, _i),
            );
          }, ["i"]),
        );
        return _answer;
      }, []),
    );
  }, ["coefficientList", "x"]),
], [
  ["evaluateUnivariatePolynomialDirectForm"],
  ["coefficientList", "x"],
  "eyA6Y29lZmZpY2llbnRMaXN0IDp4IHwKCQlsZXQgYyA9IGNvZWZmaWNpZW50TGlzdC5yZXZlcnNlOwoJCWxldCBuID0gY29lZmZpY2llbnRMaXN0LnNpemU7CgkJKG4gPSAwTCkuaWYgewoJCQkwTAoJCX0gewoJCQlsZXQgYW5zd2VyID0gY1sxTF0gKiAoeCBeIChuIC0gMUwpKTsKCQkJMkwudG9EbyhuKSB7IDppIHwKCQkJCWxldCBtID0gY1tpXTsKCQkJCWxldCBqID0gbiAtIGk7CgkJCQlsZXQgdCA9IChqID0gMEwpLmlmIHsKCQkJCQkxTAoJCQkJfSB7CgkJCQkJKGogPSAxTCkuaWYgewoJCQkJCQl4CgkJCQkJfSB7CgkJCQkJCXggXiAobiAtIGkpCgkJCQkJfQoJCQkJfTsKCQkJCWxldCBmLzIgPSAobSA8IDBMKS5pZiB7CgkJCQkJLQoJCQkJfSB7CgkJCQkJKwoJCQkJfTsKCQkJCShtICE9IDBMKS5pZlRydWUgewoJCQkJCWFuc3dlciA6PSBmKAoJCQkJCQlhbnN3ZXIsCgkJCQkJCShtID0gMUwpLmlmIHsKCQkJCQkJCXQKCQkJCQkJfSB7CgkJCQkJCQkodCA9IDFMKS5pZiB7CgkJCQkJCQkJbS5hYnMKCQkJCQkJCX0gewoJCQkJCQkJCW0uYWJzICogdAoJCQkJCQkJfQoJCQkJCQl9CgkJCQkJKQoJCQkJfQoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  sl.annotateFunction(function (_coefficientList, _x) {
    /* Statements */
    let _c = _reverse_1(_coefficientList);
    let _n = _size_1(_coefficientList);
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _asterisk_2(
          _at_2(_c, 1n),
          _circumflexAccent_2(_x, _hyphenMinus_2(_n, 1n)),
        );
        _toDo_3(
          2n,
          _n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _m = _at_2(_c, _i);
            let _j = _hyphenMinus_2(_n, _i);
            let _t = _if_3(
              _equalsSign_2(_j, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return 1n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _equalsSign_2(_j, 1n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _x;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _circumflexAccent_2(_x, _hyphenMinus_2(_n, _i));
                  }, []),
                );
              }, []),
            );
            let _f_2 = _if_3(
              _lessThanSign_2(_m, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinus_2;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _plusSign_2;
              }, []),
            );
            sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
            return _ifTrue_2(
              _exclamationMarkEqualsSign_2(_m, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _answer = _f_2(
                  _answer,
                  _if_3(
                    _equalsSign_2(_m, 1n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _t;
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _if_3(
                        _equalsSign_2(_t, 1n),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _abs_1(_m);
                        }, []),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _asterisk_2(_abs_1(_m), _t);
                        }, []),
                      );
                    }, []),
                  ),
                );
              }, []),
            );
          }, ["i"]),
        );
        return _answer;
      }, []),
    );
  }, ["coefficientList", "x"]),
], [
  ["lagrangeInterpolatingPolynomial"],
  ["c"],
  "eyA6YyB8CgkJbGV0IG4gPSBjLnNpemU7CgkJbGV0IFt4LCB5XSA9IGMudHJhbnNwb3NlOwoJCWxldCBwID0gTGlzdChuLCBVbml2YXJpYXRlUG9seW5vbWlhbChbMUxdKSk7CgkJMUwudG9EbyhuKSB7IDppIHwKCQkJMUwudG9EbyhuKSB7IDpqIHwKCQkJCShpID0gaikuaWZGYWxzZSB7CgkJCQkJbGV0IHEgPSBVbml2YXJpYXRlUG9seW5vbWlhbChbMEwgLSB4W2pdLCAxTF0pOwoJCQkJCXBbaV0gOj0gcFtpXSAqIHEKCQkJCX0KCQkJfTsKCQkJcFtpXSA6PSBwW2ldICogKDFMIC8gcFtpXS5hdCh4W2ldKSkKCQl9OwoJCShwICogeSkuc3VtCgl9",
  sl.annotateFunction(function (_c) {
    /* Statements */
    let _n = _size_1(_c);
    let __SplVar7 = _assertIsOfSize_2(_transpose_1(_c), 2n);
    let _x = _at_2(__SplVar7, 1n);
    let _y = _at_2(__SplVar7, 2n);
    let _p = _List_2(_n, _UnivariatePolynomial_1([1n]));
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        _toDo_3(
          1n,
          _n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _ifFalse_2(
              _equalsSign_2(_i, _j),
              sl.annotateFunction(function () {
                /* Statements */
                let _q = _UnivariatePolynomial_1([
                  _hyphenMinus_2(0n, _at_2(_x, _j)),
                  1n,
                ]);
                return _putInPlace_3(_p, _i, _asterisk_2(_at_2(_p, _i), _q));
              }, []),
            );
          }, ["j"]),
        );
        return _putInPlace_3(
          _p,
          _i,
          _asterisk_2(
            _at_2(_p, _i),
            _solidus_2(1n, _at_2(_at_2(_p, _i), _at_2(_x, _i))),
          ),
        );
      }, ["i"]),
    );
    return _sum_1(_asterisk_2(_p, _y));
  }, ["c"]),
], [
  ["resultant"],
  ["p", "q"],
  "eyA6cCA6cSB8CgkJcC5zeWx2ZXN0ZXJNYXRyaXgocSkuZGV0ZXJtaW5hbnQKCX0=",
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    return _determinant_1(_sylvesterMatrix_2(_p, _q));
  }, ["p", "q"]),
]]);
_declareMethodList_3(["Map", "Dictionary"], "UnivariatePolynomial", [[
  ["Polynomial"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBJbnRlZ2VyLzEua2V5TWFwKHNlbGYpOwoJCXAua2V5VHlwZS5jYXNlT2YoCgkJCVsKCQkJCSdJbnRlZ2VyJyAtPiB7IFVuaXZhcmlhdGVQb2x5bm9taWFsKHApIH0sCgkJCQknTGlzdCcgLT4geyBCaXZhcmlhdGVQb2x5bm9taWFsKHApIH0KCQkJXQoJCSkgewoJCQlzZWxmLmVycm9yKCdQb2x5bm9taWFsOiBpbnZhbGlkIGNvZWZmaWNpZW50IGRpY3Rpb25hcnknKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _keyMap_2(_Integer_1, _self);
    return _caseOf_3(
      _keyType_1(_p),
      [
        _hyphenMinusGreaterThanSign_2(
          "Integer",
          sl.annotateFunction(function () {
            /* Statements */
            return _UnivariatePolynomial_1(_p);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "List",
          sl.annotateFunction(function () {
            /* Statements */
            return _BivariatePolynomial_1(_p);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Polynomial: invalid coefficient dictionary");
      }, []),
    );
  }, ["self"]),
], [
  ["UnivariatePolynomial"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLmtleXMubWF4OwoJCWxldCBjID0gMEwudG8obikuY29sbGVjdCB7IDppIHwKCQkJc2VsZi5hdElmQWJzZW50KGkpIHsgMEwgfQoJCX07CgkJVW5pdmFyaWF0ZVBvbHlub21pYWwoYykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _max_1(_keys_1(_self));
    let _c = _collect_2(
      _to_2(0n, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _atIfAbsent_3(
          _self,
          _i,
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
        );
      }, ["i"]),
    );
    return _UnivariatePolynomial_1(_c);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "UnivariatePolynomial", [[
  ["bellB"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGYvMSA9IHsgOm4gfAoJCQkobiA9IDBMKS5pZiB7CgkJCQlVbml2YXJpYXRlUG9seW5vbWlhbChbMUxdKQoJCQl9IHsKCQkJCTFMLnRvKG4pLnN1bSB7IDprIHwKCQkJCQlsZXQgeCA9IFVuaXZhcmlhdGVQb2x5bm9taWFsKFswTCAxTF0pOwoJCQkJCWxldCBjID0gVW5pdmFyaWF0ZVBvbHlub21pYWwoW2ludGVnZXJCaW5vbWlhbChuIC0gMUwsIGsgLSAxTCldKTsKCQkJCQlsZXQgcCA9IGYoayAtIDFMKTsKCQkJCQl4ICogYyAqIHAKCQkJCX0KCQkJfQoJCX0ubWVtb2l6ZShmYWxzZSk7CgkJZihzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _UnivariatePolynomial_1([1n]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _sum_2(
              _to_2(1n, _n),
              sl.annotateFunction(function (_k) {
                /* Statements */
                let _x = _UnivariatePolynomial_1([0n, 1n]);
                let _c = _UnivariatePolynomial_1([
                  _integerBinomial_2(
                    _hyphenMinus_2(_n, 1n),
                    _hyphenMinus_2(_k, 1n),
                  ),
                ]);
                let _p = _f_1(_hyphenMinus_2(_k, 1n));
                return _asterisk_2(_asterisk_2(_x, _c), _p);
              }, ["k"]),
            );
          }, []),
        );
      }, ["n"]),
      false,
    );
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_self);
  }, ["self"]),
], [
  ["bellB"],
  ["n", "x"],
  "eyA6biA6eCB8CgkJYmVsbEIobikuYXQoeCkKCX0=",
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    return _at_2(_bellB_1(_n), _x);
  }, ["n", "x"]),
], [
  ["cardanosAlgorithm"],
  ["a", "b", "c", "d"],
  "eyA6YSBGbG9hdCA6YiBGbG9hdCA6YyBGbG9hdCA6ZCBGbG9hdCB8CgkJdW5jaGVja2VkQ2FyZGFub3NBbGdvcml0aG0oYSwgYiwgYywgZCkKCX0=",
  sl.annotateFunction(function (_a, _b, _c, _d) {
    /* Statements */
    _a = _Float_1(_a);
    _b = _Float_1(_b);
    _c = _Float_1(_c);
    _d = _Float_1(_d);
    return _uncheckedCardanosAlgorithm_4(_a, _b, _c, _d);
  }, ["a", "b", "c", "d"]),
], [
  ["chebyshevPolynomial"],
  ["self", "kind"],
  "eyA6c2VsZiA6a2luZCB8CgkJc2VsZi5jYXNlT2YoCgkJCVsKCQkJCTBMIC0+IHsgVW5pdmFyaWF0ZVBvbHlub21pYWwoWzFMXSkgfSwKCQkJCTFMIC0+IHsgVW5pdmFyaWF0ZVBvbHlub21pYWwoWzBMIGtpbmRdKSB9CgkJCV0KCQkpIHsKCQkJbGV0IG4gPSBzZWxmIC0gMUw7CgkJCWxldCBhID0gVW5pdmFyaWF0ZVBvbHlub21pYWwoWzBMIDJMXSk7CgkJCWxldCBiID0gY2hlYnlzaGV2UG9seW5vbWlhbChuLCBraW5kKTsKCQkJbGV0IGMgPSBjaGVieXNoZXZQb2x5bm9taWFsKG4gLSAxTCwga2luZCk7CgkJCShhICogYikgLSBjCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _kind) {
    /* Statements */
    return _caseOf_3(
      _self,
      [
        _hyphenMinusGreaterThanSign_2(
          0n,
          sl.annotateFunction(function () {
            /* Statements */
            return _UnivariatePolynomial_1([1n]);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _UnivariatePolynomial_1([0n, _kind]);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _hyphenMinus_2(_self, 1n);
        let _a = _UnivariatePolynomial_1([0n, 2n]);
        let _b = _chebyshevPolynomial_2(_n, _kind);
        let _c = _chebyshevPolynomial_2(_hyphenMinus_2(_n, 1n), _kind);
        return _hyphenMinus_2(_asterisk_2(_a, _b), _c);
      }, []),
    );
  }, ["self", "kind"]),
], [
  ["chebyshevT"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGVieXNoZXZQb2x5bm9taWFsKDFMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _chebyshevPolynomial_2(_self, 1n);
  }, ["self"]),
], [
  ["chebyshevT"],
  ["n", "x"],
  "eyA6biA6eCB8CgkJbi5jaGVieXNoZXZULmF0KHgpCgl9",
  sl.annotateFunction(function (_n, _x) {
    /* Statements */
    return _at_2(_chebyshevT_1(_n), _x);
  }, ["n", "x"]),
], [
  ["chebyshevU"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGVieXNoZXZQb2x5bm9taWFsKDJMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _chebyshevPolynomial_2(_self, 2n);
  }, ["self"]),
], [
  ["quadraticEquationRoots"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJbGV0IGQgPSBzcXJ0KChiIF4gMkwpIC0gKDRMICogYSAqIGMpKTsKCQkoMEwgPCBiKS5pZiB7CgkJCVsKCQkJCSgyTCAqIGMpIC8gKDBMIC0gYiAtIGQpLAoJCQkJKDBMIC0gYiAtIGQpIC8gKDJMICogYSkKCQkJXQoJCX0gewoJCQlbCgkJCQkoMEwgLSBiICsgZCkgLyAoMkwgKiBhKSwKCQkJCSgyTCAqIGMpIC8gKDBMIC0gYiArIGQpCgkJCV0KCQl9Cgl9",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    let _d = _sqrt_1(
      _hyphenMinus_2(
        _circumflexAccent_2(_b, 2n),
        _asterisk_2(_asterisk_2(4n, _a), _c),
      ),
    );
    return _if_3(
      _lessThanSign_2(0n, _b),
      sl.annotateFunction(function () {
        /* Statements */
        return [
          _solidus_2(
            _asterisk_2(2n, _c),
            _hyphenMinus_2(_hyphenMinus_2(0n, _b), _d),
          ),
          _solidus_2(
            _hyphenMinus_2(_hyphenMinus_2(0n, _b), _d),
            _asterisk_2(2n, _a),
          ),
        ];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return [
          _solidus_2(
            _plusSign_2(_hyphenMinus_2(0n, _b), _d),
            _asterisk_2(2n, _a),
          ),
          _solidus_2(
            _asterisk_2(2n, _c),
            _plusSign_2(_hyphenMinus_2(0n, _b), _d),
          ),
        ];
      }, []),
    );
  }, ["a", "b", "c"]),
]]);
_declareMethodList_3(["Float"], "UnivariatePolynomial", [[
  ["uncheckedCardanosAlgorithm"],
  ["a", "b", "c", "d"],
  "eyA6YSA6YiA6YyA6ZCB8CgkJPHByaW1pdGl2ZToKCQkvKiBodHRwczovL3d3dy5tb3Npc21hdGguY29tL0NhcmRhbm8vQ2FyZGFuby5odG1sICovCgkJZnVuY3Rpb24geHJvb3QoYSwgeCkgewoJCQljb25zdCBpID0gKGEgPCAwKSA/IC0xIDogMTsKCQkJcmV0dXJuIChpICogTWF0aC5leHAoTWF0aC5sb2coYSAqIGkpIC8geCkpOwoJCX0KCQlmdW5jdGlvbiBzcGxDb21wbGV4KHIsIGkpIHsKCQkJcmV0dXJuIF9Db21wbGV4XzIociwgaSk7CgkJfQoJCWlmIChfYSA9PT0gMCkgewoJCQl0aHJvdyBuZXcgRXJyb3IoImNhcmRhbm9zQWxnb3JpdGhtOiBhPTAiKTsKCQl9CgkJY29uc3QgYSA9IF9iIC8gX2E7CgkJY29uc3QgYiA9IF9jIC8gX2E7CgkJY29uc3QgYyA9IF9kIC8gX2E7CgkJY29uc3QgcCA9IC0oYSAqIGEgLyAzKSArIGI7CgkJY29uc3QgcSA9ICgyIC8gMjcgKiBhICogYSAqIGEpIC0gKGEgKiBiIC8gMykgKyBjOwoJCWNvbnN0IHBpID0gTWF0aC5QSTsKCQlsZXQgZCA9IHEgKiBxIC8gNCArIHAgKiBwICogcCAvIDI3OwoJCWlmIChNYXRoLmFicyhkKSA8IE1hdGgucG93KDEwLCAtMTEpKSB7CgkJCWQgPSAwOwoJCX0KCQlpZiAoZCA+IDFlLTIwKSB7CgkJCWNvbnN0IHUgPSB4cm9vdCgtcSAvIDIgKyBNYXRoLnNxcnQoZCksIDMpOwoJCQljb25zdCB2ID0geHJvb3QoLXEgLyAyIC0gTWF0aC5zcXJ0KGQpLCAzKTsKCQkJY29uc3QgeDEgPSB1ICsgdiAtIGEgLyAzOwoJCQljb25zdCB4MnIgPSAtKHUgKyB2KSAvIDIgLSBhIC8gMzsKCQkJY29uc3QgeDJpID0gTWF0aC5zcXJ0KDMpIC8gMiAqICh1IC0gdik7CgkJCWNvbnN0IHgzciA9IHgycjsKCQkJY29uc3QgeDNpID0gLXgyaTsKCQkJcmV0dXJuIFt4MSwgc3BsQ29tcGxleCh4MnIsIHgyaSksIHNwbENvbXBsZXgoeDNyLCB4M2kpXTsKCQl9CgkJaWYgKE1hdGguYWJzKGQpIDw9IDFlLTIwKSB7CgkJCWNvbnN0IHUgPSB4cm9vdCgtcSAvIDIsIDMpOwoJCQljb25zdCB2ID0geHJvb3QoLXEgLyAyLCAzKTsKCQkJY29uc3QgeDEgPSB1ICsgdiAtIGEgLyAzOwoJCQljb25zdCB4MiA9IC0odSArIHYpIC8gMiAtIGEgLyAzOwoJCQlyZXR1cm4gW3gxLCB4Ml07CgkJfQoJCWlmIChkIDwgLTFlLTIwKSB7CgkJCWNvbnN0IHIgPSBNYXRoLnNxcnQoLXAgKiBwICogcCAvIDI3KTsKCQkJbGV0IGFscGhhID0gTWF0aC5hdGFuKE1hdGguc3FydCgtZCkgLyAtcSAqIDIpOwoJCQlpZiAocSA+IDApIHsKCQkJCWFscGhhID0gcGkgKyBhbHBoYTsKCQkJfQoJCQljb25zdCB4MSA9IHhyb290KHIsIDMpICogKE1hdGguY29zKCg2ICogcGkgLSBhbHBoYSkgLyAzKSArIE1hdGguY29zKGFscGhhIC8gMykpIC0gYSAvIDM7CgkJCWNvbnN0IHgyID0geHJvb3QociwgMykgKiAoTWF0aC5jb3MoKDIgKiBwaSArIGFscGhhKSAvIDMpICsgTWF0aC5jb3MoKDQgKiBwaSAtIGFscGhhKSAvIDMpKSAtIGEgLyAzOwoJCQljb25zdCB4MyA9IHhyb290KHIsIDMpICogKE1hdGguY29zKCg0ICogcGkgKyBhbHBoYSkgLyAzKSArIE1hdGguY29zKCgyICogcGkgLSBhbHBoYSkgLyAzKSkgLSBhIC8gMzsKCQkJcmV0dXJuIFt4MSwgeDIsIHgzXTsKCQl9CgkJPgoJfQ==",
  sl.annotateFunction(function (_a, _b, _c, _d) {
    /* Primitive */
    function xroot(a, x) {
      const i = (a < 0) ? -1 : 1;
      return (i * Math.exp(Math.log(a * i) / x));
    }
    function splComplex(r, i) {
      return _Complex_2(r, i);
    }
    if (_a === 0) {
      throw new Error("cardanosAlgorithm: a=0");
    }
    const a = _b / _a;
    const b = _c / _a;
    const c = _d / _a;
    const p = -(a * a / 3) + b;
    const q = (2 / 27 * a * a * a) - (a * b / 3) + c;
    const pi = Math.PI;
    let d = q * q / 4 + p * p * p / 27;
    if (Math.abs(d) < Math.pow(10, -11)) {
      d = 0;
    }
    if (d > 1e-20) {
      const u = xroot(-q / 2 + Math.sqrt(d), 3);
      const v = xroot(-q / 2 - Math.sqrt(d), 3);
      const x1 = u + v - a / 3;
      const x2r = -(u + v) / 2 - a / 3;
      const x2i = Math.sqrt(3) / 2 * (u - v);
      const x3r = x2r;
      const x3i = -x2i;
      return [x1, splComplex(x2r, x2i), splComplex(x3r, x3i)];
    }
    if (Math.abs(d) <= 1e-20) {
      const u = xroot(-q / 2, 3);
      const v = xroot(-q / 2, 3);
      const x1 = u + v - a / 3;
      const x2 = -(u + v) / 2 - a / 3;
      return [x1, x2];
    }
    if (d < -1e-20) {
      const r = Math.sqrt(-p * p * p / 27);
      let alpha = Math.atan(Math.sqrt(-d) / -q * 2);
      if (q > 0) {
        alpha = pi + alpha;
      }
      const x1 =
        xroot(r, 3) * (Math.cos((6 * pi - alpha) / 3) + Math.cos(alpha / 3)) -
        a / 3;
      const x2 = xroot(r, 3) *
          (Math.cos((2 * pi + alpha) / 3) + Math.cos((4 * pi - alpha) / 3)) -
        a / 3;
      const x3 = xroot(r, 3) *
          (Math.cos((4 * pi + alpha) / 3) + Math.cos((2 * pi - alpha) / 3)) -
        a / 3;
      return [x1, x2, x3];
    }
  }, ["a", "b", "c", "d"]),
]]);
_declareMethodList_3(["List"], "UnivariatePolynomial", [[
  ["Polynomial"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCVVuaXZhcmlhdGVQb2x5bm9taWFsKHNlbGYpCgkJfSB7CgkJCXNlbGYuaXNNYXRyaXguaWYgewoJCQkJQml2YXJpYXRlUG9seW5vbWlhbChzZWxmKQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ1BvbHlub21pYWw6IG5vdCB2ZWN0b3Igb3IgbWF0cml4JykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _UnivariatePolynomial_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isMatrix_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _BivariatePolynomial_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "Polynomial: not vector or matrix");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["polynomialGcd"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJVW5pdmFyaWF0ZVBvbHlub21pYWwoc2VsZikuZ2NkKAoJCQlVbml2YXJpYXRlUG9seW5vbWlhbChvcGVyYW5kKQoJCSkuY29lZmZpY2llbnRMaXN0Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _coefficientList_1(
      _gcd_2(_UnivariatePolynomial_1(_self), _UnivariatePolynomial_1(_operand)),
    );
  }, ["self", "operand"]),
], [
  ["polynomialMod"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJVW5pdmFyaWF0ZVBvbHlub21pYWwoc2VsZikubW9kKAoJCQlvcGVyYW5kCgkJKS5jb2VmZmljaWVudExpc3QKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _coefficientList_1(_mod_2(_UnivariatePolynomial_1(_self), _operand));
  }, ["self", "operand"]),
], [
  ["polynomialQuotient"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJVW5pdmFyaWF0ZVBvbHlub21pYWwoc2VsZikucXVvdGllbnQoCgkJCVVuaXZhcmlhdGVQb2x5bm9taWFsKG9wZXJhbmQpCgkJKS5jb2VmZmljaWVudExpc3QKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _coefficientList_1(
      _quotient_2(
        _UnivariatePolynomial_1(_self),
        _UnivariatePolynomial_1(_operand),
      ),
    );
  }, ["self", "operand"]),
], [
  ["polynomialQuotientRemainder"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJVW5pdmFyaWF0ZVBvbHlub21pYWwoc2VsZikucXVvdGllbnRSZW1haW5kZXIoCgkJCVVuaXZhcmlhdGVQb2x5bm9taWFsKG9wZXJhbmQpCgkJKS5jb2xsZWN0KGNvZWZmaWNpZW50TGlzdC8xKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _collect_2(
      _quotientRemainder_2(
        _UnivariatePolynomial_1(_self),
        _UnivariatePolynomial_1(_operand),
      ),
      _coefficientList_1,
    );
  }, ["self", "operand"]),
], [
  ["polynomialRemainder"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJVW5pdmFyaWF0ZVBvbHlub21pYWwoc2VsZikucmVtYWluZGVyKAoJCQlVbml2YXJpYXRlUG9seW5vbWlhbChvcGVyYW5kKQoJCSkuY29lZmZpY2llbnRMaXN0Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _coefficientList_1(
      _remainder_2(
        _UnivariatePolynomial_1(_self),
        _UnivariatePolynomial_1(_operand),
      ),
    );
  }, ["self", "operand"]),
]]);
_declareMethodList_3(["System"], "UnivariatePolynomial", [[
  ["cachedCyclotomic"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2N5Y2xvdG9taWMnKSB7CgkJCU1hcCgKCQkJCVsxTCAtPiBVbml2YXJpYXRlUG9seW5vbWlhbChbLTFMIDFMXSldCgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "cyclotomic",
      sl.annotateFunction(function () {
        /* Statements */
        return _Map_1([
          _hyphenMinusGreaterThanSign_2(1n, _UnivariatePolynomial_1([-1n, 1n])),
        ]);
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Integer"], "UnivariatePolynomial", [[
  ["cyclotomic"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzeXN0ZW0uY2FjaGVkQ3ljbG90b21pYzsKCQljLmluY2x1ZGVzS2V5KHNlbGYpLmlmIHsKCQkJYy5hdChzZWxmKQoJCX0gewoJCQlsZXQgcCA9IChzZWxmID0gMEwpLmlmIHsKCQkJCVVuaXZhcmlhdGVQb2x5bm9taWFsKFsxTF0pCgkJCX0gewoJCQkJc2VsZi5pc1ByaW1lLmlmIHsKCQkJCQlVbml2YXJpYXRlUG9seW5vbWlhbCgKCQkJCQkJTGlzdChzZWxmLCAxTCkKCQkJCQkpCgkJCQl9IHsKCQkJCQlsZXQgcCA9IFVuaXZhcmlhdGVQb2x5bm9taWFsKAoJCQkJCQlbLTFMXSArKyBMaXN0KHNlbGYgLSAxTCwgMEwpICsrIFsxTF0KCQkJCQkpOwoJCQkJCXNlbGYuZGl2aXNvcnMuYWxsQnV0TGFzdC5kbyB7IDpkIHwKCQkJCQkJcCA6PSBwLnF1b3RpZW50KAoJCQkJCQkJZC5jeWNsb3RvbWljCgkJCQkJCSkKCQkJCQl9OwoJCQkJCXAKCQkJCX0KCQkJfTsKCQkJYy5hZGQhKHNlbGYgLT4gcCk7CgkJCXAKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _cachedCyclotomic_1(_system);
    return _if_3(
      _includesKey_2(_c, _self),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_c, _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _p = _if_3(
          _equalsSign_2(_self, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _UnivariatePolynomial_1([1n]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isPrime_1(_self),
              sl.annotateFunction(function () {
                /* Statements */
                return _UnivariatePolynomial_1(_List_2(_self, 1n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _p = _UnivariatePolynomial_1(
                  _plusSignPlusSign_2(
                    _plusSignPlusSign_2(
                      [-1n],
                      _List_2(_hyphenMinus_2(_self, 1n), 0n),
                    ),
                    [1n],
                  ),
                );
                _do_2(
                  _allButLast_1(_divisors_1(_self)),
                  sl.annotateFunction(function (_d) {
                    /* Statements */
                    return _p = _quotient_2(_p, _cyclotomic_1(_d));
                  }, ["d"]),
                );
                return _p;
              }, []),
            );
          }, []),
        );
        _addInPlace_2(_c, _hyphenMinusGreaterThanSign_2(_self, _p));
        return _p;
      }, []),
    );
  }, ["self"]),
], [
  ["legendreP"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXNlT2YoCgkJCVsKCQkJCTBMIC0+IHsgVW5pdmFyaWF0ZVBvbHlub21pYWwoWzFMXSkgfSwKCQkJCTFMIC0+IHsgVW5pdmFyaWF0ZVBvbHlub21pYWwoWzBMIDFMXSkgfQoJCQldCgkJKSB7CgkJCWxldCBuID0gc2VsZiAtIDFMOwoJCQlsZXQgYSA9IFVuaXZhcmlhdGVQb2x5bm9taWFsKFswTCwgKDJMICogbikgKyAxTF0pOwoJCQlsZXQgYiA9IGxlZ2VuZHJlUChuKTsKCQkJbGV0IGMgPSBsZWdlbmRyZVAobiAtIDFMKTsKCQkJbGV0IGQgPSAxTCAvIChuICsgMUwpOwoJCQkoKGEgKiBiKSAtIChjICogbikpICogZAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _self,
      [
        _hyphenMinusGreaterThanSign_2(
          0n,
          sl.annotateFunction(function () {
            /* Statements */
            return _UnivariatePolynomial_1([1n]);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _UnivariatePolynomial_1([0n, 1n]);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _hyphenMinus_2(_self, 1n);
        let _a = _UnivariatePolynomial_1([
          0n,
          _plusSign_2(_asterisk_2(2n, _n), 1n),
        ]);
        let _b = _legendreP_1(_n);
        let _c = _legendreP_1(_hyphenMinus_2(_n, 1n));
        let _d = _solidus_2(1n, _plusSign_2(_n, 1n));
        return _asterisk_2(
          _hyphenMinus_2(_asterisk_2(_a, _b), _asterisk_2(_c, _n)),
          _d,
        );
      }, []),
    );
  }, ["self"]),
], [
  ["lucasPolynomial"],
  ["n"],
  "eyA6biB8CgkJKG4gPSAwTCkuaWYgewoJCQlQb2x5bm9taWFsKFsyTF0pCgkJfSB7CgkJCShuID0gMUwpLmlmIHsKCQkJCVBvbHlub21pYWwoWzBMIDFMXSkKCQkJfSB7CgkJCQlsZXQgYSA9IGx1Y2FzUG9seW5vbWlhbChuIC0gMUwpOwoJCQkJbGV0IGIgPSBsdWNhc1BvbHlub21pYWwobiAtIDJMKTsKCQkJCShhICogUG9seW5vbWlhbChbMEwgMUxdKSkgKyBiCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _Polynomial_1([2n]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _Polynomial_1([0n, 1n]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _a = _lucasPolynomial_1(_hyphenMinus_2(_n, 1n));
            let _b = _lucasPolynomial_1(_hyphenMinus_2(_n, 2n));
            return _plusSign_2(_asterisk_2(_a, _Polynomial_1([0n, 1n])), _b);
          }, []),
        );
      }, []),
    );
  }, ["n"]),
]]);
