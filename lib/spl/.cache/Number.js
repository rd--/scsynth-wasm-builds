_declareTrait_2("@Number", "Number");
_declareMethodList_3(["@Number"], "Number", [[
  ["E"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZiAqICgxMCBeIGFOdW1iZXIpCgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _asterisk_2(_self, _circumflexAccent_2(10n, _aNumber));
  }, ["self", "aNumber"]),
], [
  ["Integer"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BOdW1iZXI+PkludGVnZXInKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Number>>Integer");
  }, ["self"]),
], [
  ["Number"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["abbreviatedPrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb25jaXNlUHJpbnRTdHJpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _concisePrintString_1(_self);
  }, ["self"]),
], [
  ["absoluteDifference", "absDif"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKHNlbGYgLSBvcGVyYW5kKS5hYnNvbHV0ZVZhbHVlCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _absoluteValue_1(_hyphenMinus_2(_self, _operand));
  }, ["self", "operand"]),
], [
  ["absoluteValue", "abs"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc05lZ2F0aXZlLmlmIHsKCQkJc2VsZi5uZWdhdGUKCQl9IHsKCQkJc2VsZgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self"]),
], [
  ["absoluteValueArgument", "absArg"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29tcGxleChzZWxmLCAwKS5hYnNvbHV0ZVZhbHVlQXJndW1lbnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _absoluteValueArgument_1(_Complex_2(_self, 0n));
  }, ["self"]),
], [
  ["absoluteValueSquare", "absSquare"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hYnNvbHV0ZVZhbHVlLnNxdWFyZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _square_1(_absoluteValue_1(_self));
  }, ["self"]),
], [
  ["adaptToCollectionAndApply"],
  ["self", "aCollection", "aFunction/2"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOmFGdW5jdGlvbi8yIHwKCQlhQ29sbGVjdGlvbi5jb2xsZWN0IHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oZWFjaCwgc2VsZikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aCollection, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aCollection, _aFunction_2",
    ); /* Statements */
    return _collect_2(
      _aCollection,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_2(_each, _self);
      }, ["each"]),
    );
  }, ["self", "aCollection", "aFunction/2"]),
], [
  ["amClip"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJKGFOdW1iZXIgPD0gc2VsZi56ZXJvKS5pZiB7CgkJCXNlbGYuemVybwoJCX0gewoJCQlzZWxmICogYU51bWJlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_aNumber, _zero_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _zero_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_self, _aNumber);
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["angleVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuY29zLCBzZWxmLnNpbl0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_cos_1(_self), _sin_1(_self)];
  }, ["self"]),
], [
  ["arcMinute"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDAuMDAwMjkwODg4MjA4NjY1NzIxNgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, 0.0002908882086657216);
  }, ["self"]),
], [
  ["arcSecond"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDAuMDAwMDA0ODQ4MTM2ODExMDk1MzYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, 0.00000484813681109536);
  }, ["self"]),
], [
  ["argument", "arg"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQkwCgkJfSB7CgkJCXNlbGYuaXNOYU4uaWYgewoJCQkJTmFOCgkJCX0gewoJCQkJQ29tcGxleChzZWxmLCAwKS5hcmcKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isNaN_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return NaN;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _arg_1(_Complex_2(_self, 0n));
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["arithmeticGeometricMean"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJbGV0IGEgPSBzZWxmOwoJCWxldCBiID0gYU51bWJlcjsKCQl7CgkJCWEuaXNWZXJ5Q2xvc2UoYikKCQl9LndoaWxlRmFsc2UgewoJCQlbYSwgYl0gOj0gWzAuNSAqIChhICsgYiksIChhICogYikuc3FydF0KCQl9OwoJCWEKCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    let _a = _self;
    let _b = _aNumber;
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isVeryClose_2(_a, _b);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar1 = [
            _asterisk_2(0.5, _plusSign_2(_a, _b)),
            _sqrt_1(_asterisk_2(_a, _b)),
          ];
          _a = _at_2(__SplVar1, 1n);
          return _b = _at_2(__SplVar1, 2n);
        }, []));
      }, []),
    );
    return _a;
  }, ["self", "aNumber"]),
], [
  ["barronCurve"],
  ["s", "t"],
  "eyA6cyA6dCB8CgkJbGV0IGVwc2lsb24gPSAxLjAuZmxvYXRFcHNpbG9uOwoJCXsgOnggfAoJCQkoeCA8IHQpLmlmIHsKCQkJCSh0ICogeCkgLyAoeCArIChzICogKHQgLSB4KSkgKyBlcHNpbG9uKQoJCQl9IHsKCQkJCSgoMS4wIC0gdCkgKiAoeCAtIDEuMCkpIC8gKDEuMCAtIHggLSAocyAqICh0IC0geCkpICsgZXBzaWxvbikgKyAxLjAKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_s, _t) {
    /* Statements */
    let _epsilon = _floatEpsilon_1(1.0);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_x, _t),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(
            _asterisk_2(_t, _x),
            _plusSign_2(
              _plusSign_2(_x, _asterisk_2(_s, _hyphenMinus_2(_t, _x))),
              _epsilon,
            ),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            _solidus_2(
              _asterisk_2(_hyphenMinus_2(1.0, _t), _hyphenMinus_2(_x, 1.0)),
              _plusSign_2(
                _hyphenMinus_2(
                  _hyphenMinus_2(1.0, _x),
                  _asterisk_2(_s, _hyphenMinus_2(_t, _x)),
                ),
                _epsilon,
              ),
            ),
            1.0,
          );
        }, []),
      );
    }, ["x"]);
  }, ["s", "t"]),
], [
  ["basicPlus"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJYU51bWJlci5pc051bWJlci5pZiB7CgkJCXNlbGYgKyBhTnVtYmVyCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ051bWJlcj4+YmFzaWNQbHVzOiBvcGVyYW5kIG5vdCBhIG51bWJlcicsIFthTnVtYmVyXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _isNumber_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_self, _aNumber);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Number>>basicPlus: operand not a number", [
          _aNumber,
        ]);
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["basicTimes"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJYU51bWJlci5pc051bWJlci5pZiB7CgkJCXNlbGYgKiBhTnVtYmVyCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ051bWJlcj4+YmFzaWNUaW1lczogb3BlcmFuZCBub3QgYSBudW1iZXInLCBbYU51bWJlcl0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _isNumber_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_self, _aNumber);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Number>>basicTimes: operand not a number", [
          _aNumber,
        ]);
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["betaExpansion"],
  ["x", "beta", "p"],
  "eyA6eCA6YmV0YSA6cCB8CgkJbGV0IGsgPSAoeC5sb2cgLyBiZXRhLmxvZykuY2VpbGluZy5tYXgoMEwpOwoJCWxldCByID0gW107CgkJbGV0IGkgPSBrIC0gMUw7CgkJewoJCQlpID4gKC1wIC0gMUwpCgkJfS53aGlsZVRydWUgewoJCQlsZXQgbSA9IGJldGEgXiBpOwoJCQlsZXQgZCA9ICgoeCAvIG0pICUgYmV0YSkuZmxvb3I7CgkJCXggOj0geCAtIChkICogbSk7CgkJCXIuYWRkIShkKTsKCQkJaSA6PSBpIC0gMUwKCQl9OwoJCVtyLCBrXQoJfQ==",
  sl.annotateFunction(function (_x, _beta, _p) {
    /* Statements */
    let _k = _max_2(_ceiling_1(_solidus_2(_log_1(_x), _log_1(_beta))), 0n);
    let _r = [];
    let _i = _hyphenMinus_2(_k, 1n);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_i, _hyphenMinus_2(_negate_1(_p), 1n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _circumflexAccent_2(_beta, _i);
        let _d = _floor_1(_percentSign_2(_solidus_2(_x, _m), _beta));
        _x = _hyphenMinus_2(_x, _asterisk_2(_d, _m));
        _addInPlace_2(_r, _d);
        return _i = _hyphenMinus_2(_i, 1n);
      }, []),
    );
    return [_r, _k];
  }, ["x", "beta", "p"]),
], [
  ["bilateralClip"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5jbGlwKC1vcGVyYW5kLCBvcGVyYW5kKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _clip_3(_self, _negate_1(_operand), _operand);
  }, ["self", "operand"]),
], [
  ["bilateralFold"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5mb2xkKC1vcGVyYW5kLCBvcGVyYW5kKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _fold_3(_self, _negate_1(_operand), _operand);
  }, ["self", "operand"]),
], [
  ["bilateralWrap"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi53cmFwKC1vcGVyYW5kLCBvcGVyYW5kKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _wrap_3(_self, _negate_1(_operand), _operand);
  }, ["self", "operand"]),
], [
  ["ceiling"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRydW5jYXRpb24gPSBzZWxmLnRydW5jYXRlOwoJCShzZWxmIDw9IDBMKS5pZiB7CgkJCXRydW5jYXRpb24KCQl9IHsKCQkJKHNlbGYgPSB0cnVuY2F0aW9uKS5pZiB7CgkJCQl0cnVuY2F0aW9uCgkJCX0gewoJCQkJdHJ1bmNhdGlvbiArIDFMCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _truncation = _truncate_1(_self);
    return _if_3(
      _lessThanSignEqualsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _truncation;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_self, _truncation),
          sl.annotateFunction(function () {
            /* Statements */
            return _truncation;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_truncation, 1n);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["clamp"],
  ["self", "low", "high"],
  "eyA6c2VsZiA6bG93IDpoaWdoIHwKCQltYXgobWluKHNlbGYsIGhpZ2gpLCBsb3cpCgl9",
  sl.annotateFunction(function (_self, _low, _high) {
    /* Statements */
    return _max_2(_min_2(_self, _high), _low);
  }, ["self", "low", "high"]),
], [
  ["clampHigh"],
  ["self", "high"],
  "eyA6c2VsZiA6aGlnaCB8CgkJc2VsZi5taW4oaGlnaCkKCX0=",
  sl.annotateFunction(function (_self, _high) {
    /* Statements */
    return _min_2(_self, _high);
  }, ["self", "high"]),
], [
  ["clampLow"],
  ["self", "low"],
  "eyA6c2VsZiA6bG93IHwKCQlzZWxmLm1heChsb3cpCgl9",
  sl.annotateFunction(function (_self, _low) {
    /* Statements */
    return _max_2(_self, _low);
  }, ["self", "low"]),
], [
  ["clearZeroSignBit"],
  ["n"],
  "eyA6biB8CgkJbi5pc1plcm8uaWYgewoJCQluLnplcm8KCQl9IHsKCQkJbgoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _isZero_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _zero_1(_n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _n;
      }, []),
    );
  }, ["n"]),
], [
  ["clip"],
  ["self", "min", "max", "vMin", "vMax"],
  "eyA6c2VsZiA6bWluIDptYXggOnZNaW4gOnZNYXggfAoJCShzZWxmIDwgbWluKS5pZiB7CgkJCXZNaW4KCQl9IHsKCQkJKHNlbGYgPiBtYXgpLmlmIHsKCQkJCXZNYXgKCQkJfSB7CgkJCQlzZWxmCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _min, _max, _vMin, _vMax) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, _min),
      sl.annotateFunction(function () {
        /* Statements */
        return _vMin;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_self, _max),
          sl.annotateFunction(function () {
            /* Statements */
            return _vMax;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
        );
      }, []),
    );
  }, ["self", "min", "max", "vMin", "vMax"]),
], [
  ["clip"],
  ["self", "min", "max"],
  "eyA6c2VsZiA6bWluIDptYXggfAoJCXNlbGYuY2xpcChtaW4sIG1heCwgbWluLCBtYXgpCgl9",
  sl.annotateFunction(function (_self, _min, _max) {
    /* Statements */
    return _clip_5(_self, _min, _max, _min, _max);
  }, ["self", "min", "max"]),
], [
  ["clip"],
  ["self", "minMax"],
  "eyA6c2VsZiA6bWluTWF4IHwKCQlsZXQgbWluID0gbWluTWF4Lm1pbjsKCQlsZXQgbWF4ID0gbWluTWF4Lm1heDsKCQlzZWxmLmNsaXAobWluLCBtYXgsIG1pbiwgbWF4KQoJfQ==",
  sl.annotateFunction(function (_self, _minMax) {
    /* Statements */
    let _min = _min_1(_minMax);
    let _max = _max_1(_minMax);
    return _clip_5(_self, _min, _max, _min, _max);
  }, ["self", "minMax"]),
], [
  ["clip"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jbGlwKC0xLjAsIDEuMCwgLTEuMCwgMS4wKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _clip_5(_self, -1.0, 1.0, -1.0, 1.0);
  }, ["self"]),
], [
  ["copySign"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5zaWduQml0LmlmIHsKCQkJYU51bWJlci5hYnMubmVnYXRlCgkJfSB7CgkJCWFOdW1iZXIuYWJzCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _signBit_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_abs_1(_aNumber));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _abs_1(_aNumber);
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["cube"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIHNlbGYgKiBzZWxmCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_asterisk_2(_self, _self), _self);
  }, ["self"]),
], [
  ["decrement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAtIDEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_self, 1n);
  }, ["self"]),
], [
  ["degreesToRadians"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDAuMDE3NDUzMjkyNTE5OTQzMjk1NDcgLyogMS8xODAucGkgKi8KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, 0.01745329251994329547);
  }, ["self"]),
], [
  ["differenceOfSquares"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKHNlbGYgLSBvcGVyYW5kKSAqIChzZWxmICsgb3BlcmFuZCkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _asterisk_2(
      _hyphenMinus_2(_self, _operand),
      _plusSign_2(_self, _operand),
    );
  }, ["self", "operand"]),
], [
  ["diracComb"],
  ["x", "z"],
  "eyA6eCA6eiB8CgkJeC5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWYgewoJCQl6CgkJfSB7CgkJCTAKCQl9Cgl9",
  sl.annotateFunction(function (_x, _z) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_x),
      sl.annotateFunction(function () {
        /* Statements */
        return _z;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["x", "z"]),
], [
  ["diracComb"],
  ["x"],
  "eyA6eCB8CgkJeC5kaXJhY0NvbWIoSW5maW5pdHkpCgl9",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _diracComb_2(_x, Infinity);
  }, ["x"]),
], [
  ["diracDelta"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlhTnVtYmVyCgkJfSB7CgkJCTAKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _aNumber;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["diracDelta"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaXJhY0RlbHRhKEluZmluaXR5KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _diracDelta_2(_self, Infinity);
  }, ["self"]),
], [
  ["divisible"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJYU51bWJlci5pc051bWJlci5pZiB7CgkJCWFOdW1iZXIuaXNaZXJvLm5vdCAmIHsKCQkJCXNlbGYuYWJzID49IGFOdW1iZXIuYWJzICYgewoJCQkJCShzZWxmICUgYU51bWJlcikuaXNWZXJ5Q2xvc2UoMEwpCgkJCQl9CgkJCX0KCQl9IHsKCQkJYU51bWJlci5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoc2VsZiwgZGl2aXNpYmxlLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _isNumber_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _not_1(_isZero_1(_aNumber)),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _greaterThanSignEqualsSign_2(_abs_1(_self), _abs_1(_aNumber)),
              sl.annotateFunction(function () {
                /* Statements */
                return _isVeryClose_2(_percentSign_2(_self, _aNumber), 0n);
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_aNumber, _self, _divisible_2);
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["divisorSigma"],
  ["k", "n"],
  "eyA6ayA6biB8CgkJbi5pc051bWJlci5pZiB7CgkJCWsuaXNaZXJvLmlmIHsKCQkJCW4uaXNPbmUuaWYgewoJCQkJCTFMCgkJCQl9IHsKCQkJCQkobi5mYWN0b3JJbnRlZ2VyLmNvbHVtbigyTCkgKyAxTCkucHJvZHVjdAoJCQkJfQoJCQl9IHsKCQkJCShuLmRpdmlzb3JzIF4gaykuc3VtCgkJCX0KCQl9IHsKCQkJbi5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoaywgZGl2aXNvclNpZ21hLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _if_3(
      _isNumber_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isZero_1(_k),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isOne_1(_n),
              sl.annotateFunction(function () {
                /* Statements */
                return 1n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _product_1(
                  _plusSign_2(_column_2(_factorInteger_1(_n), 2n), 1n),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _sum_1(_circumflexAccent_2(_divisors_1(_n), _k));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_n, _k, _divisorSigma_2);
      }, []),
    );
  }, ["k", "n"]),
], [
  ["double"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDJMCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, 2n);
  }, ["self"]),
], [
  ["downToDo"],
  ["self", "anInteger", "aFunction/1"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphRnVuY3Rpb24vMSB8CgkJc2VsZi50b0J5RG8oYW5JbnRlZ2VyLCAtMUwsIGFGdW5jdGlvbi8xKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _anInteger, _aFunction_1",
    ); /* Statements */
    return _toByDo_4(_self, _anInteger, -1n, _aFunction_1);
  }, ["self", "anInteger", "aFunction/1"]),
], [
  ["egyptianFraction"],
  ["x", "n"],
  "eyA6eCA6biB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCW4udGltZXNSZXBlYXQgewoJCQlsZXQgYSA9ICgxTCAvIHgpOwoJCQlsZXQgYiA9IGEuY2VpbGluZzsKCQkJbGV0IGMgPSBJbnRlZ2VyKGIpOwoJCQlhbnN3ZXIuYWRkIShjKTsKCQkJeCA6PSB4IC0gKDFMIC8gYykKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    let _answer = [];
    _timesRepeat_2(
      _n,
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _solidus_2(1n, _x);
        let _b = _ceiling_1(_a);
        let _c = _Integer_1(_b);
        _addInPlace_2(_answer, _c);
        return _x = _hyphenMinus_2(_x, _solidus_2(1n, _c));
      }, []),
    );
    return _answer;
  }, ["x", "n"]),
], [
  ["epanechnikovKernel"],
  ["u"],
  "eyA6dSB8CgkJMC43NSAqICgxLjAgLSAodSAqIHUpKQoJfQ==",
  sl.annotateFunction(function (_u) {
    /* Statements */
    return _asterisk_2(0.75, _hyphenMinus_2(1.0, _asterisk_2(_u, _u)));
  }, ["u"]),
], [
  ["floatEpsilon"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIHN5c3RlbS5mbG9hdEVwc2lsb24KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _floatEpsilon_1(_system));
  }, ["self"]),
], [
  ["floatMax"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIHN5c3RlbS5mbG9hdE1heAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _floatMax_1(_system));
  }, ["self"]),
], [
  ["floor"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJbGV0IHggPSBzZWxmLmNlaWxpbmc7CgkJKChzZWxmIC0geCkuYWJzIDwgZXBzaWxvbikuaWYgewoJCQl4CgkJfSB7CgkJCXNlbGYuZmxvb3IKCQl9Cgl9",
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    let _x = _ceiling_1(_self);
    return _if_3(
      _lessThanSign_2(_abs_1(_hyphenMinus_2(_self, _x)), _epsilon),
      sl.annotateFunction(function () {
        /* Statements */
        return _x;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _floor_1(_self);
      }, []),
    );
  }, ["self", "epsilon"]),
], [
  ["floor"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRydW5jYXRpb24gPSBzZWxmLnRydW5jYXRlOwoJCShzZWxmID49IDApLmlmIHsKCQkJdHJ1bmNhdGlvbgoJCX0gewoJCQkoc2VsZiA9IHRydW5jYXRpb24pLmlmIHsKCQkJCXRydW5jYXRpb24KCQkJfSB7CgkJCQl0cnVuY2F0aW9uIC0gMQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _truncation = _truncate_1(_self);
    return _if_3(
      _greaterThanSignEqualsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _truncation;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_self, _truncation),
          sl.annotateFunction(function () {
            /* Statements */
            return _truncation;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(_truncation, 1n);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["floorLog"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYubG9nKHJhZGl4KS5mbG9vcgoJfQ==",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _floor_1(_log_2(_self, _radix));
  }, ["self", "radix"]),
], [
  ["fold"],
  ["self", "low", "high"],
  "eyA6c2VsZiA6bG93IDpoaWdoIHwKCQlsZXQgcmFuZ2UgPSBoaWdoIC0gbG93OwoJCWxldCB0d2ljZVJhbmdlID0gcmFuZ2UgKyByYW5nZTsKCQlsZXQgeiA9IChzZWxmIC0gbG93KSAlIHR3aWNlUmFuZ2U7CgkJKHogPiByYW5nZSkuaWZUcnVlIHsKCQkJeiA6PSB0d2ljZVJhbmdlIC0gegoJCX07CgkJbG93ICsgegoJfQ==",
  sl.annotateFunction(function (_self, _low, _high) {
    /* Statements */
    let _range = _hyphenMinus_2(_high, _low);
    let _twiceRange = _plusSign_2(_range, _range);
    let _z = _percentSign_2(_hyphenMinus_2(_self, _low), _twiceRange);
    _ifTrue_2(
      _greaterThanSign_2(_z, _range),
      sl.annotateFunction(function () {
        /* Statements */
        return _z = _hyphenMinus_2(_twiceRange, _z);
      }, []),
    );
    return _plusSign_2(_low, _z);
  }, ["self", "low", "high"]),
], [
  ["fold"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mb2xkKC0xLCAxKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fold_3(_self, -1n, 1n);
  }, ["self"]),
], [
  ["fractionalPart"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAtIHNlbGYuaW50ZWdlclBhcnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_self, _integerPart_1(_self));
  }, ["self"]),
], [
  ["gaussianKernel"],
  ["sigma"],
  "eyA6c2lnbWEgfAoJCWxldCBtID0gMSAvICgyLnBpLnNxcnQgKiBzaWdtYSk7CgkJbGV0IHNpZ21hU3F1YXJlZCA9IHNpZ21hICogc2lnbWE7CgkJeyA6dSB8CgkJCW0gKiAodS5zcXVhcmUgLyAoMiAqIHNpZ21hU3F1YXJlZCkpLm5lZ2F0ZS5leHAKCQl9Cgl9",
  sl.annotateFunction(function (_sigma) {
    /* Statements */
    let _m = _solidus_2(1n, _asterisk_2(_sqrt_1(_pi_1(2n)), _sigma));
    let _sigmaSquared = _asterisk_2(_sigma, _sigma);
    return sl.annotateFunction(function (_u) {
      /* Statements */
      return _asterisk_2(
        _m,
        _exp_1(
          _negate_1(_solidus_2(_square_1(_u), _asterisk_2(2n, _sigmaSquared))),
        ),
      );
    }, ["u"]);
  }, ["sigma"]),
], [
  ["gompertzFunction"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJeyA6dCB8CgkJCWEgKiAoKGMubmVnYXRlICogdCkuZXhwICogYi5uZWdhdGUpLmV4cAoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _asterisk_2(
        _a,
        _exp_1(
          _asterisk_2(_exp_1(_asterisk_2(_negate_1(_c), _t)), _negate_1(_b)),
        ),
      );
    }, ["t"]);
  }, ["a", "b", "c"]),
], [
  ["halve"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAvIDIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_self, 2n);
  }, ["self"]),
], [
  ["heavisideLambda"],
  ["x"],
  "eyA6eCB8CgkJKHguYWJzIDwgMSkuaWYgewoJCQkoeCA+IDApLmlmIHsKCQkJCTEgLSB4CgkJCX0gewoJCQkJMSArIHgKCQkJfQoJCX0gewoJCQkwCgkJfQoJfQ==",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_abs_1(_x), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_x, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(1n, _x);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(1n, _x);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["x"]),
], [
  ["heavisidePi"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYWJzIDw9IDAuNSkuYm9vbGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boole_1(_lessThanSignEqualsSign_2(_abs_1(_self), 0.5));
  }, ["self"]),
], [
  ["heavisideTheta"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAwKS5pZiB7CgkJCTAKCQl9IHsKCQkJKHNlbGYgPiAwKS5pZiB7CgkJCQkxCgkJCX0gewoJCQkJMC41CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_self, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return 0.5;
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["hypotenuse"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKHNlbGYuc3F1YXJlICsgb3BlcmFuZC5zcXVhcmUpLnNxcnQKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _sqrt_1(_plusSign_2(_square_1(_self), _square_1(_operand)));
  }, ["self", "operand"]),
], [
  ["inRangeOfAnd"],
  ["self", "first", "second"],
  "eyA6c2VsZiA6Zmlyc3QgOnNlY29uZCB8CgkJKGZpcnN0IDwgc2Vjb25kKS5pZiB7CgkJCXNlbGYuaXNCZXR3ZWVuKGZpcnN0LCBzZWNvbmQpCgkJfSB7CgkJCXNlbGYuaXNCZXR3ZWVuKHNlY29uZCwgZmlyc3QpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _first, _second) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_first, _second),
      sl.annotateFunction(function () {
        /* Statements */
        return _isBetween_3(_self, _first, _second);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _isBetween_3(_self, _second, _first);
      }, []),
    );
  }, ["self", "first", "second"]),
], [
  ["increment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiArIDFMCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_self, 1n);
  }, ["self"]),
], [
  ["infinity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIEluZmluaXR5Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, Infinity);
  }, ["self"]),
], [
  ["inverseErf"],
  ["x"],
  "eyA6eCB8CgkJKHguYWJzID49IDEpLmlmIHsKCQkJSW5maW5pdHkgKiB4LnNpZ24KCQl9IHsKCQkJbGV0IGEgPSBbMC44ODYyMjY4OTkgLTEuNjQ1MzQ5NjIxIDAuOTE0NjI0ODkzIC0wLjE0MDU0MzMzMV07CgkJCWxldCBiID0gWzEgLTIuMTE4Mzc3NzI1IDEuNDQyNzEwNDYyIC0wLjMyOTA5NzUxNSAwLjAxMjIyOTgwMV07CgkJCWxldCBjID0gWy0xLjk3MDg0MDQ1NCAtMS42MjQ5MDY0OSAzLjQyOTU2NzgwMyAxLjY0MTM0NTMxMV07CgkJCWxldCBkID0gWzEgMy41NDM4ODkyMDAgMS42MzcwNjc4MDBdOwoJCQlsZXQgeiA9IHguc2lnbiAqIHg7CgkJCWxldCByID0gbmlsOwoJCQkoeiA8PSAwLjcpLmlmIHsKCQkJCWxldCB4MiA9IHogKiB6OwoJCQkJciA6PSB6ICogKCgoYVs0XSAqIHgyICsgYVszXSkgKiB4MiArIGFbMl0pICogeDIgKyBhWzFdKTsKCQkJCXIgOj0gciAvICgoKChiWzVdICogeDIgKyBiWzRdKSAqIHgyICsgYlszXSkgKiB4MiArIGJbMl0pICogeDIgKyBiWzFdKQoJCQl9IHsKCQkJCWxldCB5ID0gKCgxIC0geikgLyAyKS5sb2cubmVnYXRlLnNxcnQ7CgkJCQlyIDo9ICgoY1s0XSAqIHkgKyBjWzNdKSAqIHkgKyBjWzJdKSAqIHkgKyBjWzFdOwoJCQkJciA6PSByIC8gKChkWzNdICogeSArIGRbMl0pICogeSArIGRbMV0pCgkJCX07CgkJCXIgOj0gciAqIHguc2lnbjsKCQkJeiA6PSB6ICogeC5zaWduOwoJCQlyIDo9IHIgLSAoKHIuZXJmIC0geikgLyAoMiAvIDEucGkuc3FydCAqIChyLm5lZ2F0ZSAqIHIpLmV4cCkpOwoJCQlyIDo9IHIgLSAoKHIuZXJmIC0geikgLyAoMiAvIDEucGkuc3FydCAqIChyLm5lZ2F0ZSAqIHIpLmV4cCkpOwoJCQlyCgkJfQoJfQ==",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _if_3(
      _greaterThanSignEqualsSign_2(_abs_1(_x), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(Infinity, _sign_1(_x));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = [0.886226899, -1.645349621, 0.914624893, -0.140543331];
        let _b = [1n, -2.118377725, 1.442710462, -0.329097515, 0.012229801];
        let _c = [-1.970840454, -1.62490649, 3.429567803, 1.641345311];
        let _d = [1n, 3.543889200, 1.637067800];
        let _z = _asterisk_2(_sign_1(_x), _x);
        let _r = null;
        _if_3(
          _lessThanSignEqualsSign_2(_z, 0.7),
          sl.annotateFunction(function () {
            /* Statements */
            let _x2 = _asterisk_2(_z, _z);
            _r = _asterisk_2(
              _z,
              _plusSign_2(
                _asterisk_2(
                  _plusSign_2(
                    _asterisk_2(
                      _plusSign_2(
                        _asterisk_2(_at_2(_a, 4n), _x2),
                        _at_2(_a, 3n),
                      ),
                      _x2,
                    ),
                    _at_2(_a, 2n),
                  ),
                  _x2,
                ),
                _at_2(_a, 1n),
              ),
            );
            return _r = _solidus_2(
              _r,
              _plusSign_2(
                _asterisk_2(
                  _plusSign_2(
                    _asterisk_2(
                      _plusSign_2(
                        _asterisk_2(
                          _plusSign_2(
                            _asterisk_2(_at_2(_b, 5n), _x2),
                            _at_2(_b, 4n),
                          ),
                          _x2,
                        ),
                        _at_2(_b, 3n),
                      ),
                      _x2,
                    ),
                    _at_2(_b, 2n),
                  ),
                  _x2,
                ),
                _at_2(_b, 1n),
              ),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _y = _sqrt_1(
              _negate_1(_log_1(_solidus_2(_hyphenMinus_2(1n, _z), 2n))),
            );
            _r = _plusSign_2(
              _asterisk_2(
                _plusSign_2(
                  _asterisk_2(
                    _plusSign_2(_asterisk_2(_at_2(_c, 4n), _y), _at_2(_c, 3n)),
                    _y,
                  ),
                  _at_2(_c, 2n),
                ),
                _y,
              ),
              _at_2(_c, 1n),
            );
            return _r = _solidus_2(
              _r,
              _plusSign_2(
                _asterisk_2(
                  _plusSign_2(_asterisk_2(_at_2(_d, 3n), _y), _at_2(_d, 2n)),
                  _y,
                ),
                _at_2(_d, 1n),
              ),
            );
          }, []),
        );
        _r = _asterisk_2(_r, _sign_1(_x));
        _z = _asterisk_2(_z, _sign_1(_x));
        _r = _hyphenMinus_2(
          _r,
          _solidus_2(
            _hyphenMinus_2(_erf_1(_r), _z),
            _asterisk_2(
              _solidus_2(2n, _sqrt_1(_pi_1(1n))),
              _exp_1(_asterisk_2(_negate_1(_r), _r)),
            ),
          ),
        );
        _r = _hyphenMinus_2(
          _r,
          _solidus_2(
            _hyphenMinus_2(_erf_1(_r), _z),
            _asterisk_2(
              _solidus_2(2n, _sqrt_1(_pi_1(1n))),
              _exp_1(_asterisk_2(_negate_1(_r), _r)),
            ),
          ),
        );
        return _r;
      }, []),
    );
  }, ["x"]),
], [
  ["inverseErfWinitzki"],
  ["x"],
  "eyA6eCB8CgkJbGV0IGEgPSAwLjE0NzsKCQlsZXQgYiA9ICgyIC8gYS5waSk7CgkJbGV0IGMgPSAoMSAtIHguc3F1YXJlKS5sb2c7CgkJKCgoYiArIChjIC8gMikpLnNxdWFyZSAtIChjIC8gYSkpLnNxcnQgLSAoYiArIChjIC8gMikpKS5zcXJ0ICogeC5zaWduCgl9",
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _a = 0.147;
    let _b = _solidus_2(2n, _pi_1(_a));
    let _c = _log_1(_hyphenMinus_2(1n, _square_1(_x)));
    return _asterisk_2(
      _sqrt_1(
        _hyphenMinus_2(
          _sqrt_1(
            _hyphenMinus_2(
              _square_1(_plusSign_2(_b, _solidus_2(_c, 2n))),
              _solidus_2(_c, _a),
            ),
          ),
          _plusSign_2(_b, _solidus_2(_c, 2n)),
        ),
      ),
      _sign_1(_x),
    );
  }, ["x"]),
], [
  ["inverseErfc"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgLyAyKS5zdGFuZGFyZE5vcm1hbERpc3RyaWJ1dGlvbkludmVyc2VDZGYuLSAvIDIuc3FydAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(
      _hyphenMinus_1(
        _standardNormalDistributionInverseCdf_1(_solidus_2(_self, 2n)),
      ),
      _sqrt_1(2n),
    );
  }, ["self"]),
], [
  ["isBetween"],
  ["self", "interval"],
  "eyA6c2VsZiA6aW50ZXJ2YWwgfAoJCXNlbGYuaXNCZXR3ZWVuVXNpbmcoaW50ZXJ2YWwsIDw9KQoJfQ==",
  sl.annotateFunction(function (_self, _interval) {
    /* Statements */
    return _isBetweenUsing_3(_self, _interval, _lessThanSignEqualsSign_2);
  }, ["self", "interval"]),
], [
  ["isBetween"],
  ["self", "min", "max"],
  "eyA6c2VsZiA6bWluIDptYXggfAoJCXNlbGYuaXNCZXR3ZWVuVXNpbmcobWluLCBtYXgsIDw9KQoJfQ==",
  sl.annotateFunction(function (_self, _min, _max) {
    /* Statements */
    return _isBetweenUsing_4(_self, _min, _max, _lessThanSignEqualsSign_2);
  }, ["self", "min", "max"]),
], [
  ["isBetweenUsing"],
  ["self", "interval", "aFunction/2"],
  "eyA6c2VsZiA6aW50ZXJ2YWwgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmlzQmV0d2VlblVzaW5nKAoJCQlpbnRlcnZhbC5taW4sCgkJCWludGVydmFsLm1heCwKCQkJYUZ1bmN0aW9uLzIKCQkpCgl9",
  sl.annotateFunction(function (_self, _interval, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _interval, _aFunction_2",
    ); /* Statements */
    return _isBetweenUsing_4(
      _self,
      _min_1(_interval),
      _max_1(_interval),
      _aFunction_2,
    );
  }, ["self", "interval", "aFunction/2"]),
], [
  ["isBetweenUsing"],
  ["self", "min", "max", "aFunction/2"],
  "eyA6c2VsZiA6bWluIDptYXggOmFGdW5jdGlvbi8yIHwKCQlhRnVuY3Rpb24obWluLCBzZWxmKSAmIHsKCQkJYUZ1bmN0aW9uKHNlbGYsIG1heCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _min, _max, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _min, _max, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _aFunction_2(_min, _self),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_2(_self, _max);
      }, []),
    );
  }, ["self", "min", "max", "aFunction/2"]),
], [
  ["isBit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8gfCB7CgkJCXNlbGYuaXNPbmUKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isOne_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["isClose"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5pc0Nsb3NlQnkoYU51bWJlciwgMC4wMDAxKQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _isCloseBy_3(_self, _aNumber, 0.0001);
  }, ["self", "aNumber"]),
], [
  ["isCloseBy"],
  ["self", "aNumber", "epsilon"],
  "eyA6c2VsZiA6YU51bWJlciA6ZXBzaWxvbiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ2lzQ2xvc2VCeScpCgl9",
  sl.annotateFunction(function (_self, _aNumber, _epsilon) {
    /* Statements */
    return _typeResponsibility_2(_self, "isCloseBy");
  }, ["self", "aNumber", "epsilon"]),
], [
  ["isDissimilar", "exclamationMarkTilde"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5pc0Nsb3NlKGFOdW1iZXIpLm5vdAoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _not_1(_isClose_2(_self, _aNumber));
  }, ["self", "aNumber"]),
], [
  ["isGreaterOrSimilar", "greaterThanSignTilde"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZiA+IGFOdW1iZXIgfCB7CgkJCXNlbGYuaXNDbG9zZShhTnVtYmVyKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _verticalLine_2(
      _greaterThanSign_2(_self, _aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _isClose_2(_self, _aNumber);
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["isHalfInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuZnJhY3Rpb25hbFBhcnQuYWJzICogMikuaXNPbmUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isOne_1(_asterisk_2(_abs_1(_fractionalPart_1(_self)), 2n));
  }, ["self"]),
], [
  ["isLessOrSimilar", "lessThanSignTilde"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZiA8IGFOdW1iZXIgfCB7CgkJCXNlbGYuaXNDbG9zZShhTnVtYmVyKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _verticalLine_2(
      _lessThanSign_2(_self, _aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _isClose_2(_self, _aNumber);
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["isNegative"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA8IHNlbGYuemVybwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lessThanSign_2(_self, _zero_1(_self));
  }, ["self"]),
], [
  ["isNegativeInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCXNlbGYuaXNOZWdhdGl2ZQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isNegative_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["isNegativeZero"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
], [
  ["isNonNegative"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA+PSBzZWxmLnplcm8KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _greaterThanSignEqualsSign_2(_self, _zero_1(_self));
  }, ["self"]),
], [
  ["isNonNegativeInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCXNlbGYuaXNOb25OZWdhdGl2ZQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isNonNegative_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["isNonPositive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA8PSBzZWxmLnplcm8KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lessThanSignEqualsSign_2(_self, _zero_1(_self));
  }, ["self"]),
], [
  ["isNonPositiveInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCXNlbGYuaXNOb25Qb3NpdGl2ZQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isNonPositive_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["isNonZero"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAhPSAwCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _exclamationMarkEqualsSign_2(_self, 0n);
  }, ["self"]),
], [
  ["isNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["isOne"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA9IHNlbGYub25lCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_self, _one_1(_self));
  }, ["self"]),
], [
  ["isPositive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA+IHNlbGYuemVybwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _greaterThanSign_2(_self, _zero_1(_self));
  }, ["self"]),
], [
  ["isPositiveInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCXNlbGYuaXNQb3NpdGl2ZQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isPositive_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["isScalar"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["isSimilar", "tilde"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5pc0Nsb3NlKGFOdW1iZXIpCgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _isClose_2(_self, _aNumber);
  }, ["self", "aNumber"]),
], [
  ["isVeryClose"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5pc0Nsb3NlQnkoYU51bWJlciwgMC4wMDAwMDAwMDAwMDEpCgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _isCloseBy_3(_self, _aNumber, 0.000000000001);
  }, ["self", "aNumber"]),
], [
  ["isZero"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA9IHNlbGYuemVybwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_self, _zero_1(_self));
  }, ["self"]),
], [
  ["isZeroOrOne"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8gfCB7CgkJCXNlbGYuaXNPbmUKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isOne_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["kroneckerDelta"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uYm9vbGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boole_1(_isZero_1(_self));
  }, ["self"]),
], [
  ["kroneckerDelta"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJKHNlbGYgPSBhTnVtYmVyKS5pZiB7CgkJCTEKCQl9IHsKCQkJMAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_self, _aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["log2"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikubG9nMgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _log2_1(_Float_1(_self));
  }, ["self"]),
], [
  ["logScale"],
  ["self", "c"],
  "eyA6c2VsZiA6YyB8CgkJbGV0IHggPSBGbG9hdChzZWxmKTsKCQl4LnNpZ24gKiAoMSArICh4IC8gYykuYWJzKS5sb2cxMAoJfQ==",
  sl.annotateFunction(function (_self, _c) {
    /* Statements */
    let _x = _Float_1(_self);
    return _asterisk_2(
      _sign_1(_x),
      _log10_1(_plusSign_2(1n, _abs_1(_solidus_2(_x, _c)))),
    );
  }, ["self", "c"]),
], [
  ["logScale"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSAxIC8gMTAubG9nOwoJCXNlbGYubG9nU2NhbGUoYykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _solidus_2(1n, _log_1(10n));
    return _logScale_2(_self, _c);
  }, ["self"]),
], [
  ["logarithmicChange"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJcmVsYXRpdmVDaGFuZ2UoeCwgeSkgeyA6eCA6eSB8CgkJCXguaXNWZXJ5Q2xvc2UoeSkuaWYgewoJCQkJeAoJCQl9IHsKCQkJCSh5IC0geCkgLyAoeSAvIHgpLmxvZwoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _relativeChange_3(
      _x,
      _y,
      sl.annotateFunction(function (_x, _y) {
        /* Statements */
        return _if_3(
          _isVeryClose_2(_x, _y),
          sl.annotateFunction(function () {
            /* Statements */
            return _x;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidus_2(
              _hyphenMinus_2(_y, _x),
              _log_1(_solidus_2(_y, _x)),
            );
          }, []),
        );
      }, ["x", "y"]),
    );
  }, ["x", "y"]),
], [
  ["logarithmicIntegral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb2dhcml0aG1pY0ludGVncmFsUmFtYW51amFuKDkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _logarithmicIntegralRamanujan_2(_self, 9n);
  }, ["self"]),
], [
  ["logarithmicIntegralRamanujan"],
  ["self", "limit"],
  "eyA6c2VsZiA6bGltaXQgfAoJCXNlbGYuaXNaZXJvLmlmIHsKCQkJc2VsZgoJCX0gewoJCQkxLmV1bGVyR2FtbWEgKyAoc2VsZi5sb2cuYWJzLmxvZykgKyAxLnRvQ29sbGVjdChsaW1pdCkgeyA6ayB8CgkJCQkoc2VsZi5sb2cgXiBrKSAvIChrLmZhY3RvcmlhbCAqIGspCgkJCX0uc3VtCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _limit) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _plusSign_2(_eulerGamma_1(1n), _log_1(_abs_1(_log_1(_self)))),
          _sum_1(_toCollect_3(
            1n,
            _limit,
            sl.annotateFunction(function (_k) {
              /* Statements */
              return _solidus_2(
                _circumflexAccent_2(_log_1(_self), _k),
                _asterisk_2(_factorial_1(_k), _k),
              );
            }, ["k"]),
          )),
        );
      }, []),
    );
  }, ["self", "limit"]),
], [
  ["logisticSigmoid"],
  ["l", "k", "x0"],
  "eyA6bCA6ayA6eDAgfAoJCXsgOnogfAoJCQlsIC8gKDEgKyAoay4tICogKHogLSB4MCkpLmV4cCkKCQl9Cgl9",
  sl.annotateFunction(function (_l, _k, _x0) {
    /* Statements */
    return sl.annotateFunction(function (_z) {
      /* Statements */
      return _solidus_2(
        _l,
        _plusSign_2(
          1n,
          _exp_1(_asterisk_2(_hyphenMinus_1(_k), _hyphenMinus_2(_z, _x0))),
        ),
      );
    }, ["z"]);
  }, ["l", "k", "x0"]),
], [
  ["logisticSigmoid"],
  ["z"],
  "eyA6eiB8CgkJMSAvICgxICsgei4tLmV4cCkKCX0=",
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _solidus_2(1n, _plusSign_2(1n, _exp_1(_hyphenMinus_1(_z))));
  }, ["z"]),
], [
  ["logit"],
  ["x"],
  "eyA6eCB8CgkJKHggLyAoMSAtIHgpKS5sb2cKCX0=",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _log_1(_solidus_2(_x, _hyphenMinus_2(1n, _x)));
  }, ["x"]),
], [
  ["maximum", "max"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0NvbGxlY3Rpb24uaWYgewoJCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBtYXhpbXVtLzIpCgkJfSB7CgkJCShzZWxmID4gb3BlcmFuZCkuaWYgewoJCQkJc2VsZgoJCQl9IHsKCQkJCW9wZXJhbmQKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isCollection_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _maximum_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_self, _operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _operand;
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["metallicMean"],
  ["n"],
  "eyA6biB8CgkJKG4gKyAobi5zcXVhcmUgKyA0KS5zcXJ0KSAvIDIKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _solidus_2(
      _plusSign_2(_n, _sqrt_1(_plusSign_2(_square_1(_n), 4n))),
      2n,
    );
  }, ["n"]),
], [
  ["minimum", "min"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0NvbGxlY3Rpb24uaWYgewoJCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBtaW5pbXVtLzIpCgkJfSB7CgkJCShzZWxmIDw9IG9wZXJhbmQpLmlmIHsKCQkJCXNlbGYKCQkJfSB7CgkJCQlvcGVyYW5kCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isCollection_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _minimum_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_self, _operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _operand;
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["mixedFractionParts"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGkgPSBzZWxmLmludGVnZXJQYXJ0OwoJCVtpLCBzZWxmIC0gaV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _i = _integerPart_1(_self);
    return [_i, _hyphenMinus_2(_self, _i)];
  }, ["self"]),
], [
  ["mod", "percentSign"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZiAtIChhTnVtYmVyICogc2VsZi5xdW90aWVudEJ5KGFOdW1iZXIsIGZsb29yLzEpKQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _hyphenMinus_2(
      _self,
      _asterisk_2(_aNumber, _quotientBy_3(_self, _aNumber, _floor_1)),
    );
  }, ["self", "aNumber"]),
], [
  ["mod"],
  ["m", "n", "d"],
  "eyA6bSA6biA6ZCB8CgkJbSAtIChuICogKChtIC0gZCkgLyBuKS5mbG9vcikKCX0=",
  sl.annotateFunction(function (_m, _n, _d) {
    /* Statements */
    return _hyphenMinus_2(
      _m,
      _asterisk_2(_n, _floor_1(_solidus_2(_hyphenMinus_2(_m, _d), _n))),
    );
  }, ["m", "n", "d"]),
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIC0xCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, -1n);
  }, ["self"]),
], [
  ["niceFloatBy"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBtID0gMTAuMCBeIHNlbGYuYWJzLmxvZzEwLmZsb29yRmxvYXQubmVnYXRlOwoJCWxldCBzdGVwcyA9IFsxLjAgMS41IDIuMCAyLjUgNS4wIDcuNSAxMC4wXTsKCQlsZXQgeiA9IGFGdW5jdGlvbihzdGVwcywgc2VsZiAqIG0pOwoJCXogLyBtCgl9",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    let _m = _circumflexAccent_2(
      10.0,
      _negate_1(_floorFloat_1(_log10_1(_abs_1(_self)))),
    );
    let _steps = [1.0, 1.5, 2.0, 2.5, 5.0, 7.5, 10.0];
    let _z = _aFunction_2(_steps, _asterisk_2(_self, _m));
    return _solidus_2(_z, _m);
  }, ["self", "aFunction/2"]),
], [
  ["niceFractionBy"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBtID0gMTBMIF4gc2VsZi5hYnMubG9nMTAuZmxvb3IubmVnYXRlOwoJCWxldCBzdGVwcyA9IFsxLzEgMy8yIDIvMSA1LzIgNS8xIDMvNCAxMC8xXTsKCQlsZXQgeiA9IGFGdW5jdGlvbihzdGVwcywgc2VsZiAqIG0pOwoJCXogLyBtCgl9",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    let _m = _circumflexAccent_2(
      10n,
      _negate_1(_floor_1(_log10_1(_abs_1(_self)))),
    );
    let _steps = [
      _Fraction_2(1n, 1n),
      _Fraction_2(3n, 2n),
      _Fraction_2(2n, 1n),
      _Fraction_2(5n, 2n),
      _Fraction_2(5n, 1n),
      _Fraction_2(3n, 4n),
      _Fraction_2(10n, 1n),
    ];
    let _z = _aFunction_2(_steps, _asterisk_2(_self, _m));
    return _solidus_2(_z, _m);
  }, ["self", "aFunction/2"]),
], [
  ["niceNumberAbove"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uaWNlTnVtYmVyQnkgeyA6bCA6biB8CgkJCWxbbC5iaXNlY3QobildCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _niceNumberBy_2(
      _self,
      sl.annotateFunction(function (_l, _n) {
        /* Statements */
        return _at_2(_l, _bisect_2(_l, _n));
      }, ["l", "n"]),
    );
  }, ["self"]),
], [
  ["niceNumberBy"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuaXNGcmFjdGlvbi5pZiB7CgkJCXNlbGYubmljZUZyYWN0aW9uQnkoYUZ1bmN0aW9uLzIpCgkJfSB7CgkJCXNlbGYubmljZUZsb2F0QnkoYUZ1bmN0aW9uLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _isFraction_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _niceFractionBy_2(_self, _aFunction_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _niceFloatBy_2(_self, _aFunction_2);
      }, []),
    );
  }, ["self", "aFunction/2"]),
], [
  ["niceNumberNear"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uaWNlTnVtYmVyQnkgeyA6bCA6biB8CgkJCWwubmVhcmVzdChuKS5maXJzdAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _niceNumberBy_2(
      _self,
      sl.annotateFunction(function (_l, _n) {
        /* Statements */
        return _first_1(_nearest_2(_l, _n));
      }, ["l", "n"]),
    );
  }, ["self"]),
], [
  ["one"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1n;
  }, ["self"]),
], [
  ["percent"],
  ["n"],
  "eyA6biB8CgkJbiAqIDAuMDEKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _asterisk_2(_n, 0.01);
  }, ["n"]),
], [
  ["perlinBiasFunction"],
  ["b", "x"],
  "eyA6YiA6eCB8CgkJbGV0IGYvMSA9IGIucGVybGluQmlhc0Z1bmN0aW9uOwoJCWYoeCkKCX0=",
  sl.annotateFunction(function (_b, _x) {
    /* Statements */
    let _f_1 = _perlinBiasFunction_1(_b);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["b", "x"]),
], [
  ["perlinBiasFunction"],
  ["b"],
  "eyA6YiB8CgkJbGV0IHAgPSBiLmxvZyAvIDAuNS5sb2c7CgkJeyA6eCB8CgkJCXggXiBwCgkJfQoJfQ==",
  sl.annotateFunction(function (_b) {
    /* Statements */
    let _p = _solidus_2(_log_1(_b), _log_1(0.5));
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _circumflexAccent_2(_x, _p);
    }, ["x"]);
  }, ["b"]),
], [
  ["perlinGainFunction"],
  ["g", "x"],
  "eyA6ZyA6eCB8CgkJbGV0IGYvMSA9IGcucGVybGluR2FpbkZ1bmN0aW9uOwoJCWYoeCkKCX0=",
  sl.annotateFunction(function (_g, _x) {
    /* Statements */
    let _f_1 = _perlinGainFunction_1(_g);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["g", "x"]),
], [
  ["perlinGainFunction"],
  ["g"],
  "eyA6ZyB8CgkJbGV0IHAgPSAoMS4wIC8gKDEuMCAtIGcpKSAtIDIuMDsKCQl7IDp4IHwKCQkJbGV0IHEgPSAxLjAgLSAoMi4wICogeCk7CgkJCSh4IDwgMC41KS5pZiB7CgkJCQl4IC8gKChwICogcSkgKyAxKQoJCQl9IHsKCQkJCTEuMCAtICgoMi4wIC0gKDIuMCAqIHgpKSAvICgyLjAgKiAoKHAgKiBxLi0pICsgMS4wKSkpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_g) {
    /* Statements */
    let _p = _hyphenMinus_2(_solidus_2(1.0, _hyphenMinus_2(1.0, _g)), 2.0);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _q = _hyphenMinus_2(1.0, _asterisk_2(2.0, _x));
      return _if_3(
        _lessThanSign_2(_x, 0.5),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(_x, _plusSign_2(_asterisk_2(_p, _q), 1n));
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(
            1.0,
            _solidus_2(
              _hyphenMinus_2(2.0, _asterisk_2(2.0, _x)),
              _asterisk_2(
                2.0,
                _plusSign_2(_asterisk_2(_p, _hyphenMinus_1(_q)), 1.0),
              ),
            ),
          );
        }, []),
      );
    }, ["x"]);
  }, ["g"]),
], [
  ["perrinFunction"],
  ["n"],
  "eyA6biB8CgkJbGV0IHJobyA9IDEuMC5wbGFzdGljUmF0aW87CgkJbGV0IHRoZXRhID0gKChyaG8gXiAzLjApLnNxcnQuLSAvIDIuMCkuYXJjQ29zOwoJCShyaG8gXiBuKSArICgyLjAgKiAobiAqIHRoZXRhKS5jb3MgKiAocmhvIF4gbi4tKS5zcXJ0KQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _rho = _plasticRatio_1(1.0);
    let _theta = _arcCos_1(
      _solidus_2(_hyphenMinus_1(_sqrt_1(_circumflexAccent_2(_rho, 3.0))), 2.0),
    );
    return _plusSign_2(
      _circumflexAccent_2(_rho, _n),
      _asterisk_2(
        _asterisk_2(2.0, _cos_1(_asterisk_2(_n, _theta))),
        _sqrt_1(_circumflexAccent_2(_rho, _hyphenMinus_1(_n))),
      ),
    );
  }, ["n"]),
], [
  ["planckRadiationLaw"],
  ["nuOrLambda", "t"],
  "eyA6bnVPckxhbWJkYSA6dCB8CgkJKG51T3JMYW1iZGEgPiAxLjApLmlmIHsKCQkJbnVPckxhbWJkYS5wbGFuY2tSYWRpYXRpb25MYXdGcmVxdWVuY3kodCkKCQl9IHsKCQkJbnVPckxhbWJkYS5wbGFuY2tSYWRpYXRpb25MYXdXYXZlbGVuZ3RoKHQpCgkJfQoJfQ==",
  sl.annotateFunction(function (_nuOrLambda, _t) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_nuOrLambda, 1.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _planckRadiationLawFrequency_2(_nuOrLambda, _t);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _planckRadiationLawWavelength_2(_nuOrLambda, _t);
      }, []),
    );
  }, ["nuOrLambda", "t"]),
], [
  ["planckRadiationLawFrequency"],
  ["nu", "t"],
  "eyA6bnUgOnQgfAoJCWxldCBjID0gMUwuc3BlZWRPZkxpZ2h0OwoJCWxldCBoID0gMS4wLnBsYW5ja0NvbnN0YW50OwoJCWxldCBrID0gMS4wLmJvbHR6bWFubkNvbnN0YW50OwoJCSgoMi4wICogaCAqIG51LmN1YmUpIC8gKGMuc3F1YXJlKSkgKiAoMS4wIC8gKCgoaCAqIG51KSAvIChrICogdCkpLmV4cCAtIDEuMCkpCgl9",
  sl.annotateFunction(function (_nu, _t) {
    /* Statements */
    let _c = _speedOfLight_1(1n);
    let _h = _planckConstant_1(1.0);
    let _k = _boltzmannConstant_1(1.0);
    return _asterisk_2(
      _solidus_2(
        _asterisk_2(_asterisk_2(2.0, _h), _cube_1(_nu)),
        _square_1(_c),
      ),
      _solidus_2(
        1.0,
        _hyphenMinus_2(
          _exp_1(_solidus_2(_asterisk_2(_h, _nu), _asterisk_2(_k, _t))),
          1.0,
        ),
      ),
    );
  }, ["nu", "t"]),
], [
  ["planckRadiationLawWavelength"],
  ["lambda", "t"],
  "eyA6bGFtYmRhIDp0IHwKCQlsZXQgYyA9IDFMLnNwZWVkT2ZMaWdodDsKCQlsZXQgaCA9IDEuMC5wbGFuY2tDb25zdGFudDsKCQlsZXQgayA9IDEuMC5ib2x0em1hbm5Db25zdGFudDsKCQkoKDIuMCAqIGggKiBjLnNxdWFyZSkgLyAobGFtYmRhIF4gNS4wKSkgKiAoMS4wIC8gKCgoaCAqIGMpIC8gKGxhbWJkYSAqIGsgKiB0KSkuZXhwIC0gMS4wKSkKCX0=",
  sl.annotateFunction(function (_lambda, _t) {
    /* Statements */
    let _c = _speedOfLight_1(1n);
    let _h = _planckConstant_1(1.0);
    let _k = _boltzmannConstant_1(1.0);
    return _asterisk_2(
      _solidus_2(
        _asterisk_2(_asterisk_2(2.0, _h), _square_1(_c)),
        _circumflexAccent_2(_lambda, 5.0),
      ),
      _solidus_2(
        1.0,
        _hyphenMinus_2(
          _exp_1(
            _solidus_2(
              _asterisk_2(_h, _c),
              _asterisk_2(_asterisk_2(_lambda, _k), _t),
            ),
          ),
          1.0,
        ),
      ),
    );
  }, ["lambda", "t"]),
], [
  ["plancksRadiationFunction"],
  ["x"],
  "eyA6eCB8CgkJKHggPD0gMC4wKS5pZiB7CgkJCTAuMAoJCX0gewoJCQkoMTUuMCAvICgxLjAucGkgXiA0LjApKSAqICgxLjAgLyAoKHggXiA1LjApICogKCgxLjAuZSBeICgxLjAgLyB4KSkgLSAxLjApKSkKCQl9Cgl9",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_x, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.0;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(
          _solidus_2(15.0, _circumflexAccent_2(_pi_1(1.0), 4.0)),
          _solidus_2(
            1.0,
            _asterisk_2(
              _circumflexAccent_2(_x, 5.0),
              _hyphenMinus_2(
                _circumflexAccent_2(_e_1(1.0), _solidus_2(1.0, _x)),
                1.0,
              ),
            ),
          ),
        );
      }, []),
    );
  }, ["x"]),
], [
  ["plus", "plusSign"],
  ["a", "b", "c", "d"],
  "eyA6YSA6YiA6YyA6ZCB8CgkJYSArIGIgKyBjICsgZAoJfQ==",
  sl.annotateFunction(function (_a, _b, _c, _d) {
    /* Statements */
    return _plusSign_2(_plusSign_2(_plusSign_2(_a, _b), _c), _d);
  }, ["a", "b", "c", "d"]),
], [
  ["powerMod"],
  ["base", "exponent", "modulo"],
  "eyA6YmFzZSA6ZXhwb25lbnQgOm1vZHVsbyB8CgkJZXhwb25lbnQuaXNDb2xsZWN0aW9uLmlmIHsKCQkJZXhwb25lbnQuY29sbGVjdCB7IDplYWNoIHwKCQkJCWJhc2UucG93ZXJNb2QoZWFjaCwgbW9kdWxvKQoJCQl9CgkJfSB7CgkJCShleHBvbmVudCA+IDBMKS5pZiB7CgkJCQkobW9kdWxvID0gMUwpLmlmIHsKCQkJCQkwTAoJCQkJfSB7CgkJCQkJbGV0IHIgPSAxTDsKCQkJCQlsZXQgYiA9IGJhc2UgJSBtb2R1bG87CgkJCQkJbGV0IGUgPSBleHBvbmVudDsKCQkJCQlsZXQgbSA9IG1vZHVsbzsKCQkJCQl7CgkJCQkJCWUgPiAwTAoJCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQkJKChlICUgMkwpID0gMUwpLmlmVHJ1ZSB7CgkJCQkJCQlyIDo9IChyICogYikgJSBtCgkJCQkJCX07CgkJCQkJCWIgOj0gKGIgKiBiKSAlIG07CgkJCQkJCWUgOj0gKGUgLyAyTCkuZmxvb3IKCQkJCQl9OwoJCQkJCXIKCQkJCX0KCQkJfSB7CgkJCQkoYmFzZSBeIGV4cG9uZW50LmFicykubW9kdWxhckludmVyc2UobW9kdWxvKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_base, _exponent, _modulo) {
    /* Statements */
    return _if_3(
      _isCollection_1(_exponent),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _exponent,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _powerMod_3(_base, _each, _modulo);
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_exponent, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_modulo, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _r = 1n;
                let _b = _percentSign_2(_base, _modulo);
                let _e = _exponent;
                let _m = _modulo;
                _whileTrue_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _greaterThanSign_2(_e, 0n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _ifTrue_2(
                      _equalsSign_2(_percentSign_2(_e, 2n), 1n),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _r = _percentSign_2(_asterisk_2(_r, _b), _m);
                      }, []),
                    );
                    _b = _percentSign_2(_asterisk_2(_b, _b), _m);
                    return _e = _floor_1(_solidus_2(_e, 2n));
                  }, []),
                );
                return _r;
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _modularInverse_2(
              _circumflexAccent_2(_base, _abs_1(_exponent)),
              _modulo,
            );
          }, []),
        );
      }, []),
    );
  }, ["base", "exponent", "modulo"]),
], [
  ["powerRange"],
  ["a", "b", "r"],
  "eyA6YSA6YiA6ciB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBuZXh0ID0gYTsKCQl7CgkJCShyID4gMSkuaWYgewoJCQkJbmV4dC5hYnMgPD0gYi5hYnMKCQkJfSB7CgkJCQluZXh0LmFicyA+PSBiLmFicwoJCQl9CgkJfS53aGlsZVRydWUgewoJCQlhbnN3ZXIuYWRkIShuZXh0KTsKCQkJbmV4dCA6PSBuZXh0ICogcgoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_a, _b, _r) {
    /* Statements */
    let _answer = [];
    let _next = _a;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_r, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_abs_1(_next), _abs_1(_b));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(_abs_1(_next), _abs_1(_b));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, _next);
        return _next = _asterisk_2(_next, _r);
      }, []),
    );
    return _answer;
  }, ["a", "b", "r"]),
], [
  ["quotient", "solidusSolidus"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5xdW90aWVudEJ5KGFOdW1iZXIsIHRydW5jYXRlLzEpCgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _quotientBy_3(_self, _aNumber, _truncate_1);
  }, ["self", "aNumber"]),
], [
  ["quotientBy"],
  ["self", "aNumber", "aFunction/1"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzEgfAoJCWFOdW1iZXIuaXNOdW1iZXIuaWYgewoJCQlhTnVtYmVyLmlzWmVyby5pZiB7CgkJCQknQE51bWJlcj4+cXVvdGllbnQ6IGRpdmlkZUJ5WmVybycuZXJyb3IKCQkJfSB7CgkJCQlhRnVuY3Rpb24oc2VsZiAvIGFOdW1iZXIpCgkJCX0KCQl9IHsKCQkJYU51bWJlci5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoc2VsZikgeyA6YSA6YiB8CgkJCQlhLnF1b3RpZW50QnkoYiwgYUZ1bmN0aW9uLzEpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aNumber, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aNumber, _aFunction_1",
    ); /* Statements */
    return _if_3(
      _isNumber_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isZero_1(_aNumber),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_1("@Number>>quotient: divideByZero");
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_1(_solidus_2(_self, _aNumber));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(
          _aNumber,
          _self,
          sl.annotateFunction(function (_a, _b) {
            /* Statements */
            return _quotientBy_3(_a, _b, _aFunction_1);
          }, ["a", "b"]),
        );
      }, []),
    );
  }, ["self", "aNumber", "aFunction/1"]),
], [
  ["quotientRemainder"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJWwoJCQlzZWxmLnF1b3RpZW50KGFOdW1iZXIpLAoJCQlzZWxmLnJlbWFpbmRlcihhTnVtYmVyKQoJCV0KCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return [_quotient_2(_self, _aNumber), _remainder_2(_self, _aNumber)];
  }, ["self", "aNumber"]),
], [
  ["radiansToDegrees"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDU3LjI5NTc3OTUxMzA4MjMyMjg2NDY1IC8qIDEvMTgwLnBpICovCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, 57.29577951308232286465);
  }, ["self"]),
], [
  ["raisedToInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWZGYWxzZSB7CgkJCSdOdW1iZXI+PnJhaXNlZFRvSW50ZWdlcjogb3BlcmFuZCBpcyBub3QgYW4gSW50ZWdlcicuZXJyb3IKCQl9OwoJCW9wZXJhbmQuaXNaZXJvLmlmIHsKCQkJc2VsZi5vbmUKCQl9IHsKCQkJb3BlcmFuZC5pc09uZS5pZiB7CgkJCQlzZWxmCgkJCX0gewoJCQkJb3BlcmFuZC5pc05lZ2F0aXZlLmlmIHsKCQkJCQlzZWxmLnJhaXNlZFRvUG9zaXRpdmVJbnRlZ2VyKG9wZXJhbmQubmVnYXRlKS5yZWNpcHJvY2FsCgkJCQl9IHsKCQkJCQlzZWxmLnJhaXNlZFRvUG9zaXRpdmVJbnRlZ2VyKG9wZXJhbmQpCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    _ifFalse_2(
      _isIntegerValuedNumber_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("Number>>raisedToInteger: operand is not an Integer");
      }, []),
    );
    return _if_3(
      _isZero_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _one_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOne_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isNegative_1(_operand),
              sl.annotateFunction(function () {
                /* Statements */
                return _reciprocal_1(
                  _raisedToPositiveInteger_2(_self, _negate_1(_operand)),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _raisedToPositiveInteger_2(_self, _operand);
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["raisedToPositiveInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCBJbnRlZ2VyIHwKCQlsZXQgY291bnQgPSAxTC5iaXRTaGlmdExlZnQoKG9wZXJhbmQgLSAxTCkuaGlnaEJpdCk7CgkJbGV0IHJlc3VsdCA9IHNlbGYub25lOwoJCXsKCQkJY291bnQgPiAwTAoJCX0ud2hpbGVUcnVlIHsKCQkJcmVzdWx0IDo9IHJlc3VsdC5zcXVhcmU7CgkJCW9wZXJhbmQuYml0QW5kKGNvdW50KS5pc1plcm8uaWZGYWxzZSB7CgkJCQlyZXN1bHQgOj0gcmVzdWx0ICogc2VsZgoJCQl9OwoJCQljb3VudCA6PSBjb3VudC5iaXRTaGlmdFJpZ2h0KDFMKQoJCX07CgkJcmVzdWx0Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    _operand = _Integer_1(_operand);
    let _count = _bitShiftLeft_2(1n, _highBit_1(_hyphenMinus_2(_operand, 1n)));
    let _result = _one_1(_self);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_count, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _result = _square_1(_result);
        _ifFalse_2(
          _isZero_1(_bitAnd_2(_operand, _count)),
          sl.annotateFunction(function () {
            /* Statements */
            return _result = _asterisk_2(_result, _self);
          }, []),
        );
        return _count = _bitShiftRight_2(_count, 1n);
      }, []),
    );
    return _result;
  }, ["self", "operand"]),
], [
  ["ramp"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHplcm8gPSBzZWxmLnplcm87CgkJKHNlbGYgPj0gemVybykuaWYgewoJCQlzZWxmCgkJfSB7CgkJCXplcm8KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _zero = _zero_1(_self);
    return _if_3(
      _greaterThanSignEqualsSign_2(_self, _zero),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _zero;
      }, []),
    );
  }, ["self"]),
], [
  ["realImaginary"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYsIHNlbGYuemVyb10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_self, _zero_1(_self)];
  }, ["self"]),
], [
  ["reciprocal", "solidus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vbmUgLyBzZWxmCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_one_1(_self), _self);
  }, ["self"]),
], [
  ["relativeChange"],
  ["x", "y", "f/2"],
  "eyA6eCA6eSA6Zi8yIHwKCQkoeSAtIHgpIC8gZih4LCB5KQoJfQ==",
  sl.annotateFunction(function (_x, _y, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _x, _y, _f_2",
    ); /* Statements */
    return _solidus_2(_hyphenMinus_2(_y, _x), _f_2(_x, _y));
  }, ["x", "y", "f/2"]),
], [
  ["relativeChange"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJcmVsYXRpdmVDaGFuZ2UoeCwgeSkgeyA6eCA6eSB8IHggfQoJfQ==",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _relativeChange_3(
      _x,
      _y,
      sl.annotateFunction(function (_x, _y) {
        /* Statements */
        return _x;
      }, ["x", "y"]),
    );
  }, ["x", "y"]),
], [
  ["remainder", "reverseSolidusReverseSolidus"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5yZW1haW5kZXJCeShhTnVtYmVyLCB0cnVuY2F0ZS8xKQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _remainderBy_3(_self, _aNumber, _truncate_1);
  }, ["self", "aNumber"]),
], [
  ["remainderBy"],
  ["self", "aNumber", "aFunction/1"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYgLSAoc2VsZi5xdW90aWVudEJ5KGFOdW1iZXIsIGFGdW5jdGlvbi8xKSAqIGFOdW1iZXIpCgl9",
  sl.annotateFunction(function (_self, _aNumber, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aNumber, _aFunction_1",
    ); /* Statements */
    return _hyphenMinus_2(
      _self,
      _asterisk_2(_quotientBy_3(_self, _aNumber, _aFunction_1), _aNumber),
    );
  }, ["self", "aNumber", "aFunction/1"]),
], [
  ["rescale"],
  ["self", "a"],
  "eyA6c2VsZiA6YSB8CgkJbGV0IFttaW4sIG1heF0gPSBhOwoJCShzZWxmIC0gbWluKSAvIChtYXggLSBtaW4pCgl9",
  sl.annotateFunction(function (_self, _a) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_a, 2n);
    let _min = _at_2(__SplVar2, 1n);
    let _max = _at_2(__SplVar2, 2n);
    return _solidus_2(_hyphenMinus_2(_self, _min), _hyphenMinus_2(_max, _min));
  }, ["self", "a"]),
], [
  ["rescale"],
  ["self", "a", "b"],
  "eyA6c2VsZiA6YSA6YiB8CgkJbGV0IFttaW4sIG1heF0gPSBhOwoJCWxldCBbeU1pbiwgeU1heF0gPSBiOwoJCSgoc2VsZiAtIG1pbikgLyAobWF4IC0gbWluKSkgKiAoeU1heCAtIHlNaW4pICsgeU1pbgoJfQ==",
  sl.annotateFunction(function (_self, _a, _b) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_a, 2n);
    let _min = _at_2(__SplVar3, 1n);
    let _max = _at_2(__SplVar3, 2n);
    let __SplVar4 = _assertIsOfSize_2(_b, 2n);
    let _yMin = _at_2(__SplVar4, 1n);
    let _yMax = _at_2(__SplVar4, 2n);
    return _plusSign_2(
      _asterisk_2(
        _solidus_2(_hyphenMinus_2(_self, _min), _hyphenMinus_2(_max, _min)),
        _hyphenMinus_2(_yMax, _yMin),
      ),
      _yMin,
    );
  }, ["self", "a", "b"]),
], [
  ["richardsCurve"],
  ["a", "k", "b", "nu", "q", "c"],
  "eyA6YSA6ayA6YiA6bnUgOnEgOmMgfAoJCXsgOnQgfAoJCQlhICsgKChrIC0gYSkgLyAoKGMgKyAocSAqICgwIC0gKGIgKiB0KSkuZXhwKSkgXiAoMSAvIG51KSkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _k, _b, _nu, _q, _c) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _plusSign_2(
        _a,
        _solidus_2(
          _hyphenMinus_2(_k, _a),
          _circumflexAccent_2(
            _plusSign_2(
              _c,
              _asterisk_2(_q, _exp_1(_hyphenMinus_2(0n, _asterisk_2(_b, _t)))),
            ),
            _solidus_2(1n, _nu),
          ),
        ),
      );
    }, ["t"]);
  }, ["a", "k", "b", "nu", "q", "c"]),
], [
  ["round"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKHNlbGYgLyBvcGVyYW5kKS5yb3VuZCAqIG9wZXJhbmQKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _asterisk_2(_round_1(_solidus_2(_self, _operand)), _operand);
  }, ["self", "operand"]),
], [
  ["round"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKyAoc2VsZi5zaWduIC8gMkwpKS50cnVuY2F0ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _truncate_1(_plusSign_2(_self, _solidus_2(_sign_1(_self), 2n)));
  }, ["self"]),
], [
  ["roundDown"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJKHNlbGYgLyBhTnVtYmVyKS5mbG9vciAqIGFOdW1iZXIKCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _asterisk_2(_floor_1(_solidus_2(_self, _aNumber)), _aNumber);
  }, ["self", "aNumber"]),
], [
  ["roundDown"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mbG9vcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floor_1(_self);
  }, ["self"]),
], [
  ["roundToPrecision"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJbGV0IHNjYWxhciA9IDEwIF4gYU51bWJlcjsKCQkoc2VsZiAqIHNjYWxhcikucm91bmQgLyBzY2FsYXIKCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    let _scalar = _circumflexAccent_2(10n, _aNumber);
    return _solidus_2(_round_1(_asterisk_2(_self, _scalar)), _scalar);
  }, ["self", "aNumber"]),
], [
  ["roundTowardsZero"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJKHNlbGYgPCAwKS5pZiB7CgkJCXNlbGYucm91bmRVcChhTnVtYmVyKQoJCX0gewoJCQlzZWxmLnJvdW5kRG93bihhTnVtYmVyKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _roundUp_2(_self, _aNumber);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _roundDown_2(_self, _aNumber);
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["roundTowardsZero"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yb3VuZFRvd2FyZHNaZXJvKDEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _roundTowardsZero_2(_self, 1n);
  }, ["self"]),
], [
  ["roundUp"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJKHNlbGYgLyBhTnVtYmVyKS5jZWlsaW5nICogYU51bWJlcgoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _asterisk_2(_ceiling_1(_solidus_2(_self, _aNumber)), _aNumber);
  }, ["self", "aNumber"]),
], [
  ["roundUp"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZWlsaW5nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ceiling_1(_self);
  }, ["self"]),
], [
  ["roundedPercentageAllocation"],
  ["total", "proportions", "multiple"],
  "eyA6dG90YWwgOnByb3BvcnRpb25zIDptdWx0aXBsZSB8CgkJbGV0IHNjYWxlZERhdGEgPSAocHJvcG9ydGlvbnMgLyBwcm9wb3J0aW9ucy5zdW0pICogdG90YWw7CgkJbGV0IHJvdW5kZWREYXRhID0gc2NhbGVkRGF0YS5yb3VuZChtdWx0aXBsZSk7CgkJbGV0IHJvdW5kaW5nRXJyb3IgPSB0b3RhbCAtIHJvdW5kZWREYXRhLnN1bTsKCQlyb3VuZGluZ0Vycm9yLmlzWmVyby5pZkZhbHNlIHsKCQkJbGV0IG1heEl0ZW0gPSByb3VuZGVkRGF0YS5tYXg7CgkJCWxldCBtYXhJbmRleCA9IHJvdW5kZWREYXRhLmluZGV4T2YobWF4SXRlbSk7CgkJCXJvdW5kZWREYXRhW21heEluZGV4XSA6PSBtYXhJdGVtICsgcm91bmRpbmdFcnJvcgoJCX07CgkJcm91bmRlZERhdGEKCX0=",
  sl.annotateFunction(function (_total, _proportions, _multiple) {
    /* Statements */
    let _scaledData = _asterisk_2(
      _solidus_2(_proportions, _sum_1(_proportions)),
      _total,
    );
    let _roundedData = _round_2(_scaledData, _multiple);
    let _roundingError = _hyphenMinus_2(_total, _sum_1(_roundedData));
    _ifFalse_2(
      _isZero_1(_roundingError),
      sl.annotateFunction(function () {
        /* Statements */
        let _maxItem = _max_1(_roundedData);
        let _maxIndex = _indexOf_2(_roundedData, _maxItem);
        return _putInPlace_3(
          _roundedData,
          _maxIndex,
          _plusSign_2(_maxItem, _roundingError),
        );
      }, []),
    );
    return _roundedData;
  }, ["total", "proportions", "multiple"]),
], [
  ["scaleNegative"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5pc05lZ2F0aXZlLmlmIHsKCQkJc2VsZiAqIG9wZXJhbmQKCQl9IHsKCQkJc2VsZgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["scalePositive"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5pc1Bvc2l0aXZlLmlmIHsKCQkJc2VsZiAqIG9wZXJhbmQKCQl9IHsKCQkJc2VsZgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isPositive_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["schlickBiasFunction"],
  ["b", "x"],
  "eyA6YiA6eCB8CgkJbGV0IGYvMSA9IGIuc2NobGlja0JpYXNGdW5jdGlvbjsKCQlmKHgpCgl9",
  sl.annotateFunction(function (_b, _x) {
    /* Statements */
    let _f_1 = _schlickBiasFunction_1(_b);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["b", "x"]),
], [
  ["schlickBiasFunction"],
  ["b"],
  "eyA6YiB8CgkJbGV0IHAgPSAoMSAvIGIpIC0gMjsKCQl7IDp4IHwKCQkJeCAvICgocCAqICgxIC0geCkpICsgMSkKCQl9Cgl9",
  sl.annotateFunction(function (_b) {
    /* Statements */
    let _p = _hyphenMinus_2(_solidus_2(1n, _b), 2n);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _solidus_2(
        _x,
        _plusSign_2(_asterisk_2(_p, _hyphenMinus_2(1n, _x)), 1n),
      );
    }, ["x"]);
  }, ["b"]),
], [
  ["schlickGainFunction"],
  ["g", "x"],
  "eyA6ZyA6eCB8CgkJbGV0IGYvMSA9IGcuc2NobGlja0dhaW5GdW5jdGlvbjsKCQlmKHgpCgl9",
  sl.annotateFunction(function (_g, _x) {
    /* Statements */
    let _f_1 = _schlickGainFunction_1(_g);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["g", "x"]),
], [
  ["schlickGainFunction"],
  ["g"],
  "eyA6ZyB8CgkJbGV0IHAgPSAoMSAvIGcpIC0gMjsKCQl7IDp4IHwKCQkJbGV0IHEgPSAxIC0gKDIgKiB4KTsKCQkJKHggPCAwLjUpLmlmIHsKCQkJCXggLyAoKHAgKiBxKSArIDEpCgkJCX0gewoJCQkJKChwICogcSkgLSB4KSAvICgocCAqIHEpIC0gMSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_g) {
    /* Statements */
    let _p = _hyphenMinus_2(_solidus_2(1n, _g), 2n);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _q = _hyphenMinus_2(1n, _asterisk_2(2n, _x));
      return _if_3(
        _lessThanSign_2(_x, 0.5),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(_x, _plusSign_2(_asterisk_2(_p, _q), 1n));
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(
            _hyphenMinus_2(_asterisk_2(_p, _q), _x),
            _hyphenMinus_2(_asterisk_2(_p, _q), 1n),
          );
        }, []),
      );
    }, ["x"]);
  }, ["g"]),
], [
  ["sign"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJYU51bWJlci5jb3B5U2lnbihzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _copySign_2(_aNumber, _self);
  }, ["self", "aNumber"]),
], [
  ["sign"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPiBzZWxmLnplcm8pLmlmIHsKCQkJc2VsZi5vbmUKCQl9IHsKCQkJKHNlbGYgPCBzZWxmLnplcm8pLmlmIHsKCQkJCXNlbGYub25lLm5lZ2F0ZQoJCQl9IHsKCQkJCXNlbGYuemVybwoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_self, _zero_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _one_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_self, _zero_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _negate_1(_one_1(_self));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _zero_1(_self);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["signBit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc05lZ2F0aXZlWmVybyB8IHsKCQkJc2VsZiA8IDAKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _isNegativeZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_self, 0n);
      }, []),
    );
  }, ["self"]),
], [
  ["signedPower", "circumflexAccentAsterisk"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5pc05lZ2F0aXZlLmlmIHsKCQkJKHNlbGYubmVnYXRlIF4gYU51bWJlcikubmVnYXRlCgkJfSB7CgkJCXNlbGYgXiBhTnVtYmVyCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_circumflexAccent_2(_negate_1(_self), _aNumber));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _circumflexAccent_2(_self, _aNumber);
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["signedSqrt"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc05lZ2F0aXZlLmlmIHsKCQkJc2VsZi5uZWdhdGUuc3FydC5uZWdhdGUKCQl9IHsKCQkJc2VsZi5zcXJ0CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _negate_1(_sqrt_1(_negate_1(_self)));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _sqrt_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["softClip"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYWJzIDw9IDAuNSkuaWYgewoJCQlzZWxmCgkJfSB7CgkJCShzZWxmLmFicyAtIDAuMjUpIC8gc2VsZgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_abs_1(_self), 0.5),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_hyphenMinus_2(_abs_1(_self), 0.25), _self);
      }, []),
    );
  }, ["self"]),
], [
  ["softPlus"],
  ["x"],
  "eyA6eCB8CgkJKDEgKyB4LmV4cCkubG9nCgl9",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _log_1(_plusSign_2(1n, _exp_1(_x)));
  }, ["x"]),
], [
  ["softSign"],
  ["x"],
  "eyA6eCB8CgkJeCAvICgxICsgeC5hYnMpCgl9",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _solidus_2(_x, _plusSign_2(1n, _abs_1(_x)));
  }, ["x"]),
], [
  ["square"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIHNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _self);
  }, ["self"]),
], [
  ["stope"],
  ["x", "p", "y"],
  "eyA6eCA6cCA6eSB8CgkJKHggKyAocCAqIChbMUwgLi4geV0gLSAxTCkpKS5yZWR1Y2UodGltZXMvMikKCX0=",
  sl.annotateFunction(function (_x, _p, _y) {
    /* Statements */
    return _reduce_2(
      _plusSign_2(
        _x,
        _asterisk_2(_p, _hyphenMinus_2(_listRange_2(1n, _y), 1n)),
      ),
      _times_2,
    );
  }, ["x", "p", "y"]),
], [
  ["strictlyPositive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA+IDBMCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _greaterThanSign_2(_self, 0n);
  }, ["self"]),
], [
  ["swishFunction"],
  ["beta"],
  "eyA6YmV0YSB8CgkJeyA6eCB8CgkJCXggLyAoMS4wICsgKGJldGEubmVnYXRlICogeCkuZXhwKQoJCX0KCX0=",
  sl.annotateFunction(function (_beta) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _solidus_2(
        _x,
        _plusSign_2(1.0, _exp_1(_asterisk_2(_negate_1(_beta), _x))),
      );
    }, ["x"]);
  }, ["beta"]),
], [
  ["timesPlus", "asteriskPlusSign"],
  ["i", "j", "k"],
  "eyA6aSA6aiA6ayB8CgkJKGkgKiBqKSArIGsKCX0=",
  sl.annotateFunction(function (_i, _j, _k) {
    /* Statements */
    return _plusSign_2(_asterisk_2(_i, _j), _k);
  }, ["i", "j", "k"]),
], [
  ["toByDo"],
  ["self", "stop", "step", "aFunction/1"],
  "eyA6c2VsZiA6c3RvcCA6c3RlcCA6YUZ1bmN0aW9uLzEgfAoJCXN0ZXAuaXNaZXJvLmlmIHsKCQkJJ0BOdW1iZXI+PnRvQnlEbzogc3RlcCBtdXN0IGJlIG5vbi16ZXJvJy5lcnJvcgoJCX0gewoJCQlsZXQgbmV4dFZhbHVlID0gc2VsZjsKCQkJKHN0ZXAgPCAwKS5pZiB7CgkJCQl7CgkJCQkJc3RvcCA8PSBuZXh0VmFsdWUKCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQlhRnVuY3Rpb24obmV4dFZhbHVlKTsKCQkJCQluZXh0VmFsdWUgOj0gbmV4dFZhbHVlICsgc3RlcAoJCQkJfQoJCQl9IHsKCQkJCXsKCQkJCQlzdG9wID49IG5leHRWYWx1ZQoJCQkJfS53aGlsZVRydWUgewoJCQkJCWFGdW5jdGlvbihuZXh0VmFsdWUpOwoJCQkJCW5leHRWYWx1ZSA6PSBuZXh0VmFsdWUgKyBzdGVwCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _stop, _step, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _stop, _step, _aFunction_1",
    ); /* Statements */
    return _if_3(
      _isZero_1(_step),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("@Number>>toByDo: step must be non-zero");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _nextValue = _self;
        return _if_3(
          _lessThanSign_2(_step, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_stop, _nextValue);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _aFunction_1(_nextValue);
                return _nextValue = _plusSign_2(_nextValue, _step);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _greaterThanSignEqualsSign_2(_stop, _nextValue);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _aFunction_1(_nextValue);
                return _nextValue = _plusSign_2(_nextValue, _step);
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "stop", "step", "aFunction/1"]),
], [
  ["toDo"],
  ["self", "end", "aFunction/1"],
  "eyA6c2VsZiA6ZW5kIDphRnVuY3Rpb24vMSB8CgkJbGV0IGluZGV4ID0gc2VsZjsKCQl7CgkJCWluZGV4IDw9IGVuZAoJCX0ud2hpbGVUcnVlIHsKCQkJYUZ1bmN0aW9uKGluZGV4KTsKCQkJaW5kZXggOj0gaW5kZXggKyAxTAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _end, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _end, _aFunction_1",
    ); /* Statements */
    let _index = _self;
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_index, _end);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _aFunction_1(_index);
        return _index = _plusSign_2(_index, 1n);
      }, []),
    );
  }, ["self", "end", "aFunction/1"]),
], [
  ["toDoWithBreak"],
  ["self", "end", "aFunction/2"],
  "eyA6c2VsZiA6ZW5kIDphRnVuY3Rpb24vMiB8CgkJbGV0IGluZGV4ID0gc2VsZjsKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJbGV0IGJyZWFrID0geyByZXR1cm4obmlsKSB9OwoJCQl7CgkJCQlpbmRleCA8PSBlbmQKCQkJfS53aGlsZVRydWUgewoJCQkJYUZ1bmN0aW9uKGluZGV4LCBicmVhay8wKTsKCQkJCWluZGV4IDo9IGluZGV4ICsgMUwKCQkJfQoJCX07CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _end, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _end, _aFunction_2",
    ); /* Statements */
    let _index = _self;
    _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      let _break_0 = sl.annotateFunction(function () {
        /* Statements */
        return _return_1(null);
      }, []);
      sl.splArityCheck(_break_0, 0, "Initializer: _break_0");
      return _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSignEqualsSign_2(_index, _end);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _aFunction_2(_index, _break_0);
          return _index = _plusSign_2(_index, 1n);
        }, []),
      );
    }, ["return/1"]));
    return _self;
  }, ["self", "end", "aFunction/2"]),
], [
  ["truncate"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5xdW90aWVudChhTnVtYmVyKSAqIGFOdW1iZXIKCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _asterisk_2(_quotient_2(_self, _aNumber), _aNumber);
  }, ["self", "aNumber"]),
], [
  ["twice"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, 2n);
  }, ["self"]),
], [
  ["unitBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYWJzIDw9IDAuNSkuYm9vbGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boole_1(_lessThanSignEqualsSign_2(_abs_1(_self), 0.5));
  }, ["self"]),
], [
  ["unitStep"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPiAwKS5ib29sZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boole_1(_greaterThanSign_2(_self, 0n));
  }, ["self"]),
], [
  ["unitTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oLTEsIDApLmlmIHsKCQkJc2VsZiArIDEKCQl9IHsKCQkJc2VsZi5pc0JldHdlZW4oMCwgMSkuaWYgewoJCQkJMSAtIHNlbGYKCQkJfSB7CgkJCQkwCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isBetween_3(_self, -1n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_self, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isBetween_3(_self, 0n, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(1n, _self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["unitVector"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IGFuc3dlciA9IExpc3QobiwgMCk7CgkJYW5zd2VyW2tdIDo9IDE7CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = _List_2(_n, 0n);
    _putInPlace_3(_answer, _k, 1n);
    return _answer;
  }, ["n", "k"]),
], [
  ["unitaryDivisorSigma"],
  ["k", "n"],
  "eyA6ayA6biB8CgkJKG4gPSAxKS5pZiB7CgkJCTEKCQl9IHsKCQkJbGV0IGEgPSBuLmZhY3RvckludGVnZXI7CgkJCWxldCBiID0gYS5jb2xsZWN0IHsgOnggfAoJCQkJeFsxXSBeIHhbMl0KCQkJfTsKCQkJbGV0IGMgPSBiIF4gazsKCQkJbGV0IGQgPSAxICsgYzsKCQkJZC5wcm9kdWN0CgkJfQoJfQ==",
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _factorInteger_1(_n);
        let _b = _collect_2(
          _a,
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _circumflexAccent_2(_at_2(_x, 1n), _at_2(_x, 2n));
          }, ["x"]),
        );
        let _c = _circumflexAccent_2(_b, _k);
        let _d = _plusSign_2(1n, _c);
        return _product_1(_d);
      }, []),
    );
  }, ["k", "n"]),
], [
  ["unitize"],
  ["self", "dx"],
  "eyA6c2VsZiA6ZHggfAoJCShzZWxmLmFicyA8IGR4KS5pZiB7CgkJCXNlbGYuemVybwoJCX0gewoJCQlzZWxmLm9uZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _dx) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_abs_1(_self), _dx),
      sl.annotateFunction(function () {
        /* Statements */
        return _zero_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _one_1(_self);
      }, []),
    );
  }, ["self", "dx"]),
], [
  ["unitize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlzZWxmLnplcm8KCQl9IHsKCQkJc2VsZi5vbmUKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _zero_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _one_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["upOrDownToDo"],
  ["self", "end", "aFunction/1"],
  "eyA6c2VsZiA6ZW5kIDphRnVuY3Rpb24vMSB8CgkJbGV0IHN0ZXAgPSAoZW5kIDwgc2VsZikuaWYgeyAtMSB9IHsgMSB9OwoJCXNlbGYudG9CeURvKGVuZCwgc3RlcCwgYUZ1bmN0aW9uLzEpCgl9",
  sl.annotateFunction(function (_self, _end, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _end, _aFunction_1",
    ); /* Statements */
    let _step = _if_3(
      _lessThanSign_2(_end, _self),
      sl.annotateFunction(function () {
        /* Statements */
        return -1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
    );
    return _toByDo_4(_self, _end, _step, _aFunction_1);
  }, ["self", "end", "aFunction/1"]),
], [
  ["wrap"],
  ["self", "low", "high"],
  "eyA6c2VsZiA6bG93IDpoaWdoIHwKCQlsZXQgcmFuZ2UgPSBoaWdoIC0gbG93OwoJCXsgc2VsZiA8IGxvdyB9LndoaWxlVHJ1ZSB7IHNlbGYgOj0gc2VsZiArIHJhbmdlIH07CgkJeyBzZWxmID4gaGlnaCB9LndoaWxlVHJ1ZSB7IHNlbGYgOj0gc2VsZiAtIHJhbmdlIH07CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _low, _high) {
    /* Statements */
    let _range = _hyphenMinus_2(_high, _low);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_self, _low);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self = _plusSign_2(_self, _range);
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_self, _high);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self = _hyphenMinus_2(_self, _range);
      }, []),
    );
    return _self;
  }, ["self", "low", "high"]),
], [
  ["wrap"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53cmFwKC0xLjAsIDEuMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _wrap_3(_self, -1.0, 1.0);
  }, ["self"]),
], [
  ["wrapExclusive"],
  ["self", "low", "high"],
  "eyA6c2VsZiA6bG93IDpoaWdoIHwKCQlsZXQgcmFuZ2UgPSBoaWdoIC0gbG93OwoJCWxldCB6ID0gKHNlbGYgLSBsb3cpICUgcmFuZ2U7CgkJbG93ICsgegoJfQ==",
  sl.annotateFunction(function (_self, _low, _high) {
    /* Statements */
    let _range = _hyphenMinus_2(_high, _low);
    let _z = _percentSign_2(_hyphenMinus_2(_self, _low), _range);
    return _plusSign_2(_low, _z);
  }, ["self", "low", "high"]),
], [
  ["zero"],
  ["self"],
  "eyA6c2VsZiB8CgkJMEwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 0n;
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "Number", [[
  ["isIntegerValuedNumber"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
], [
  ["isNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
], [
  ["isRealValuedNumber"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
]]);
_declareMethodList_3(["List"], "Number", [[
  ["betaContraction"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJbGV0IFtkLCBwXSA9IHNlbGY7CgkJbGV0IGUgPSAocCAtIGQuaW5kaWNlc09mKDFMKSkucmV2ZXJzZTsKCQkoYmFzZSBeIGUpLnN1bQoJfQ==",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_self, 2n);
    let _d = _at_2(__SplVar5, 1n);
    let _p = _at_2(__SplVar5, 2n);
    let _e = _reverse_1(_hyphenMinus_2(_p, _indicesOf_2(_d, 1n)));
    return _sum_1(_circumflexAccent_2(_base, _e));
  }, ["self", "base"]),
], [
  ["rescaleFunction"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbGV0IFttaW4sIG1heF0gPSBhOwoJCWxldCBbeU1pbiwgeU1heF0gPSBiOwoJCXsgOnggfAoJCQkoKHggLSBtaW4pIC8gKG1heCAtIG1pbikpICogKHlNYXggLSB5TWluKSArIHlNaW4KCQl9Cgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_a, 2n);
    let _min = _at_2(__SplVar6, 1n);
    let _max = _at_2(__SplVar6, 2n);
    let __SplVar7 = _assertIsOfSize_2(_b, 2n);
    let _yMin = _at_2(__SplVar7, 1n);
    let _yMax = _at_2(__SplVar7, 2n);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _plusSign_2(
        _asterisk_2(
          _solidus_2(_hyphenMinus_2(_x, _min), _hyphenMinus_2(_max, _min)),
          _hyphenMinus_2(_yMax, _yMin),
        ),
        _yMin,
      );
    }, ["x"]);
  }, ["a", "b"]),
]]);
