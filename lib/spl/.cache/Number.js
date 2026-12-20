_declareTrait_2("@Number", "Number");
_declareMethodList_3(["@Number"], "Number", [[
  ["E"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZiAqICgxMCBeIGFOdW1iZXIpCgl9",
  function (_self, _aNumber) {
    return _asterisk_2(_self, _circumflexAccent_2(10n, _aNumber));
  },
], [
  ["Integer"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BOdW1iZXI+PkludGVnZXInKQoJfQ==",
  function (_self) {
    return _typeResponsibility_2(_self, "@Number>>Integer");
  },
], [["Number"], ["self"], "eyA6c2VsZiB8CgkJc2VsZgoJfQ==", function (_self) {
  return _self;
}], [
  ["abbreviatedPrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb25jaXNlUHJpbnRTdHJpbmcKCX0=",
  function (_self) {
    return _concisePrintString_1(_self);
  },
], [
  ["absoluteDifference", "absDif"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKHNlbGYgLSBvcGVyYW5kKS5hYnNvbHV0ZVZhbHVlCgl9",
  function (_self, _operand) {
    return _absoluteValue_1(_hyphenMinus_2(_self, _operand));
  },
], [
  ["absoluteValue", "abs"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc05lZ2F0aXZlLmlmIHsKCQkJc2VsZi5uZWdhdGUKCQl9IHsKCQkJc2VsZgoJCX0KCX0=",
  function (_self) {
    return _if_3(_isNegative_1(_self), function () {
      return _negate_1(_self);
    }, function () {
      return _self;
    });
  },
], [
  ["absoluteValueArgument", "absArg"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29tcGxleChzZWxmLCAwKS5hYnNvbHV0ZVZhbHVlQXJndW1lbnQKCX0=",
  function (_self) {
    return _absoluteValueArgument_1(_Complex_2(_self, 0n));
  },
], [
  ["absoluteValueSquare", "absSquare"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hYnNvbHV0ZVZhbHVlLnNxdWFyZQoJfQ==",
  function (_self) {
    return _square_1(_absoluteValue_1(_self));
  },
], [
  ["adaptToCollectionAndApply"],
  ["self", "aCollection", "aFunction/2"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOmFGdW5jdGlvbi8yIHwKCQlhQ29sbGVjdGlvbi5jb2xsZWN0IHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oZWFjaCwgc2VsZikKCQl9Cgl9",
  function (_self, _aCollection, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aCollection, _aFunction_2",
    );

    return _collect_2(_aCollection, function (_each) {
      return _aFunction_2(_each, _self);
    });
  },
], [
  ["amClip"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJKGFOdW1iZXIgPD0gc2VsZi56ZXJvKS5pZiB7CgkJCXNlbGYuemVybwoJCX0gewoJCQlzZWxmICogYU51bWJlcgoJCX0KCX0=",
  function (_self, _aNumber) {
    return _if_3(
      _lessThanSignEqualsSign_2(_aNumber, _zero_1(_self)),
      function () {
        return _zero_1(_self);
      },
      function () {
        return _asterisk_2(_self, _aNumber);
      },
    );
  },
], [
  ["angleVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuY29zLCBzZWxmLnNpbl0KCX0=",
  function (_self) {
    return [_cos_1(_self), _sin_1(_self)];
  },
], [
  ["arcMinute"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDAuMDAwMjkwODg4MjA4NjY1NzIxNgoJfQ==",
  function (_self) {
    return _asterisk_2(_self, 0.0002908882086657216);
  },
], [
  ["arcSecond"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDAuMDAwMDA0ODQ4MTM2ODExMDk1MzYKCX0=",
  function (_self) {
    return _asterisk_2(_self, 0.00000484813681109536);
  },
], [
  ["argument", "arg"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQkwCgkJfSB7CgkJCXNlbGYuaXNOYU4uaWYgewoJCQkJTmFOCgkJCX0gewoJCQkJQ29tcGxleChzZWxmLCAwKS5hcmcKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isZero_1(_self), function () {
      return 0n;
    }, function () {
      return _if_3(_isNaN_1(_self), function () {
        return NaN;
      }, function () {
        return _arg_1(_Complex_2(_self, 0n));
      });
    });
  },
], [
  ["arithmeticGeometricMean"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJbGV0IGEgPSBzZWxmOwoJCWxldCBiID0gYU51bWJlcjsKCQl7CgkJCWEuaXNWZXJ5Q2xvc2UoYikKCQl9LndoaWxlRmFsc2UgewoJCQlbYSwgYl0gOj0gWzAuNSAqIChhICsgYiksIChhICogYikuc3FydF0KCQl9OwoJCWEKCX0=",
  function (_self, _aNumber) {
    let _a = _self;
    let _b = _aNumber;
    _whileFalse_2(function () {
      return _isVeryClose_2(_a, _b);
    }, function () {
      return _nullaryApply_1(function () {
        let __SplVar1 = [
          _asterisk_2(0.5, _plusSign_2(_a, _b)),
          _sqrt_1(_asterisk_2(_a, _b)),
        ];
        _a = _at_2(__SplVar1, 1n);
        return _b = _at_2(__SplVar1, 2n);
      });
    });
    return _a;
  },
], [
  ["barronCurve"],
  ["s", "t"],
  "eyA6cyA6dCB8CgkJbGV0IGVwc2lsb24gPSAxLjAuZmxvYXRFcHNpbG9uOwoJCXsgOnggfAoJCQkoeCA8IHQpLmlmIHsKCQkJCSh0ICogeCkgLyAoeCArIChzICogKHQgLSB4KSkgKyBlcHNpbG9uKQoJCQl9IHsKCQkJCSgoMS4wIC0gdCkgKiAoeCAtIDEuMCkpIC8gKDEuMCAtIHggLSAocyAqICh0IC0geCkpICsgZXBzaWxvbikgKyAxLjAKCQkJfQoJCX0KCX0=",
  function (_s, _t) {
    let _epsilon = _floatEpsilon_1(1.0);
    return function (_x) {
      return _if_3(_lessThanSign_2(_x, _t), function () {
        return _solidus_2(
          _asterisk_2(_t, _x),
          _plusSign_2(
            _plusSign_2(_x, _asterisk_2(_s, _hyphenMinus_2(_t, _x))),
            _epsilon,
          ),
        );
      }, function () {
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
      });
    };
  },
], [
  ["basicPlus"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJYU51bWJlci5pc051bWJlci5pZiB7CgkJCXNlbGYgKyBhTnVtYmVyCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ051bWJlcj4+YmFzaWNQbHVzOiBvcGVyYW5kIG5vdCBhIG51bWJlcicsIFthTnVtYmVyXSkKCQl9Cgl9",
  function (_self, _aNumber) {
    return _if_3(_isNumber_1(_aNumber), function () {
      return _plusSign_2(_self, _aNumber);
    }, function () {
      return _error_3(_self, "Number>>basicPlus: operand not a number", [
        _aNumber,
      ]);
    });
  },
], [
  ["basicTimes"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJYU51bWJlci5pc051bWJlci5pZiB7CgkJCXNlbGYgKiBhTnVtYmVyCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ051bWJlcj4+YmFzaWNUaW1lczogb3BlcmFuZCBub3QgYSBudW1iZXInLCBbYU51bWJlcl0pCgkJfQoJfQ==",
  function (_self, _aNumber) {
    return _if_3(_isNumber_1(_aNumber), function () {
      return _asterisk_2(_self, _aNumber);
    }, function () {
      return _error_3(_self, "Number>>basicTimes: operand not a number", [
        _aNumber,
      ]);
    });
  },
], [
  ["betaExpansion"],
  ["x", "beta", "p"],
  "eyA6eCA6YmV0YSA6cCB8CgkJbGV0IGsgPSAoeC5sb2cgLyBiZXRhLmxvZykuY2VpbGluZy5tYXgoMEwpOwoJCWxldCByID0gW107CgkJbGV0IGkgPSBrIC0gMUw7CgkJewoJCQlpID4gKC1wIC0gMUwpCgkJfS53aGlsZVRydWUgewoJCQlsZXQgbSA9IGJldGEgXiBpOwoJCQlsZXQgZCA9ICgoeCAvIG0pICUgYmV0YSkuZmxvb3I7CgkJCXggOj0geCAtIChkICogbSk7CgkJCXIuYWRkIShkKTsKCQkJaSA6PSBpIC0gMUwKCQl9OwoJCVtyLCBrXQoJfQ==",
  function (_x, _beta, _p) {
    let _k = _max_2(_ceiling_1(_solidus_2(_log_1(_x), _log_1(_beta))), 0n);
    let _r = [];
    let _i = _hyphenMinus_2(_k, 1n);
    _whileTrue_2(function () {
      return _greaterThanSign_2(_i, _hyphenMinus_2(_negate_1(_p), 1n));
    }, function () {
      let _m = _circumflexAccent_2(_beta, _i);
      let _d = _floor_1(_percentSign_2(_solidus_2(_x, _m), _beta));
      _x = _hyphenMinus_2(_x, _asterisk_2(_d, _m));
      _addInPlace_2(_r, _d);
      return _i = _hyphenMinus_2(_i, 1n);
    });
    return [_r, _k];
  },
], [
  ["bilateralClip"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5jbGlwKC1vcGVyYW5kLCBvcGVyYW5kKQoJfQ==",
  function (_self, _operand) {
    return _clip_3(_self, _negate_1(_operand), _operand);
  },
], [
  ["bilateralFold"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5mb2xkKC1vcGVyYW5kLCBvcGVyYW5kKQoJfQ==",
  function (_self, _operand) {
    return _fold_3(_self, _negate_1(_operand), _operand);
  },
], [
  ["bilateralWrap"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi53cmFwKC1vcGVyYW5kLCBvcGVyYW5kKQoJfQ==",
  function (_self, _operand) {
    return _wrap_3(_self, _negate_1(_operand), _operand);
  },
], [
  ["ceiling"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRydW5jYXRpb24gPSBzZWxmLnRydW5jYXRlOwoJCShzZWxmIDw9IDBMKS5pZiB7CgkJCXRydW5jYXRpb24KCQl9IHsKCQkJKHNlbGYgPSB0cnVuY2F0aW9uKS5pZiB7CgkJCQl0cnVuY2F0aW9uCgkJCX0gewoJCQkJdHJ1bmNhdGlvbiArIDFMCgkJCX0KCQl9Cgl9",
  function (_self) {
    let _truncation = _truncate_1(_self);
    return _if_3(_lessThanSignEqualsSign_2(_self, 0n), function () {
      return _truncation;
    }, function () {
      return _if_3(_equalsSign_2(_self, _truncation), function () {
        return _truncation;
      }, function () {
        return _plusSign_2(_truncation, 1n);
      });
    });
  },
], [
  ["clamp"],
  ["self", "low", "high"],
  "eyA6c2VsZiA6bG93IDpoaWdoIHwKCQltYXgobWluKHNlbGYsIGhpZ2gpLCBsb3cpCgl9",
  function (_self, _low, _high) {
    return _max_2(_min_2(_self, _high), _low);
  },
], [
  ["clampHigh"],
  ["self", "high"],
  "eyA6c2VsZiA6aGlnaCB8CgkJc2VsZi5taW4oaGlnaCkKCX0=",
  function (_self, _high) {
    return _min_2(_self, _high);
  },
], [
  ["clampLow"],
  ["self", "low"],
  "eyA6c2VsZiA6bG93IHwKCQlzZWxmLm1heChsb3cpCgl9",
  function (_self, _low) {
    return _max_2(_self, _low);
  },
], [
  ["clearZeroSignBit"],
  ["n"],
  "eyA6biB8CgkJbi5pc1plcm8uaWYgewoJCQluLnplcm8KCQl9IHsKCQkJbgoJCX0KCX0=",
  function (_n) {
    return _if_3(_isZero_1(_n), function () {
      return _zero_1(_n);
    }, function () {
      return _n;
    });
  },
], [
  ["clip"],
  ["self", "min", "max", "vMin", "vMax"],
  "eyA6c2VsZiA6bWluIDptYXggOnZNaW4gOnZNYXggfAoJCShzZWxmIDwgbWluKS5pZiB7CgkJCXZNaW4KCQl9IHsKCQkJKHNlbGYgPiBtYXgpLmlmIHsKCQkJCXZNYXgKCQkJfSB7CgkJCQlzZWxmCgkJCX0KCQl9Cgl9",
  function (_self, _min, _max, _vMin, _vMax) {
    return _if_3(_lessThanSign_2(_self, _min), function () {
      return _vMin;
    }, function () {
      return _if_3(_greaterThanSign_2(_self, _max), function () {
        return _vMax;
      }, function () {
        return _self;
      });
    });
  },
], [
  ["clip"],
  ["self", "min", "max"],
  "eyA6c2VsZiA6bWluIDptYXggfAoJCXNlbGYuY2xpcChtaW4sIG1heCwgbWluLCBtYXgpCgl9",
  function (_self, _min, _max) {
    return _clip_5(_self, _min, _max, _min, _max);
  },
], [
  ["clip"],
  ["self", "minMax"],
  "eyA6c2VsZiA6bWluTWF4IHwKCQlsZXQgbWluID0gbWluTWF4Lm1pbjsKCQlsZXQgbWF4ID0gbWluTWF4Lm1heDsKCQlzZWxmLmNsaXAobWluLCBtYXgsIG1pbiwgbWF4KQoJfQ==",
  function (_self, _minMax) {
    let _min = _min_1(_minMax);
    let _max = _max_1(_minMax);
    return _clip_5(_self, _min, _max, _min, _max);
  },
], [
  ["clip"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jbGlwKC0xLjAsIDEuMCwgLTEuMCwgMS4wKQoJfQ==",
  function (_self) {
    return _clip_5(_self, -1.0, 1.0, -1.0, 1.0);
  },
], [
  ["copySign"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5zaWduQml0LmlmIHsKCQkJYU51bWJlci5hYnMubmVnYXRlCgkJfSB7CgkJCWFOdW1iZXIuYWJzCgkJfQoJfQ==",
  function (_self, _aNumber) {
    return _if_3(_signBit_1(_self), function () {
      return _negate_1(_abs_1(_aNumber));
    }, function () {
      return _abs_1(_aNumber);
    });
  },
], [
  ["cube"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIHNlbGYgKiBzZWxmCgl9",
  function (_self) {
    return _asterisk_2(_asterisk_2(_self, _self), _self);
  },
], [
  ["decrement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAtIDEKCX0=",
  function (_self) {
    return _hyphenMinus_2(_self, 1n);
  },
], [
  ["degreesToRadians"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDAuMDE3NDUzMjkyNTE5OTQzMjk1NDcgLyogMS8xODAucGkgKi8KCX0=",
  function (_self) {
    return _asterisk_2(_self, 0.01745329251994329547);
  },
], [
  ["differenceOfSquares"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKHNlbGYgLSBvcGVyYW5kKSAqIChzZWxmICsgb3BlcmFuZCkKCX0=",
  function (_self, _operand) {
    return _asterisk_2(
      _hyphenMinus_2(_self, _operand),
      _plusSign_2(_self, _operand),
    );
  },
], [
  ["diracComb"],
  ["x", "z"],
  "eyA6eCA6eiB8CgkJeC5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWYgewoJCQl6CgkJfSB7CgkJCTAKCQl9Cgl9",
  function (_x, _z) {
    return _if_3(_isIntegerValuedNumber_1(_x), function () {
      return _z;
    }, function () {
      return 0n;
    });
  },
], [
  ["diracComb"],
  ["x"],
  "eyA6eCB8CgkJeC5kaXJhY0NvbWIoSW5maW5pdHkpCgl9",
  function (_x) {
    return _diracComb_2(_x, Infinity);
  },
], [
  ["diracDelta"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlhTnVtYmVyCgkJfSB7CgkJCTAKCQl9Cgl9",
  function (_self, _aNumber) {
    return _if_3(_isZero_1(_self), function () {
      return _aNumber;
    }, function () {
      return 0n;
    });
  },
], [
  ["diracDelta"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaXJhY0RlbHRhKEluZmluaXR5KQoJfQ==",
  function (_self) {
    return _diracDelta_2(_self, Infinity);
  },
], [
  ["divisible"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJYU51bWJlci5pc051bWJlci5pZiB7CgkJCWFOdW1iZXIuaXNaZXJvLm5vdCAmIHsKCQkJCXNlbGYuYWJzID49IGFOdW1iZXIuYWJzICYgewoJCQkJCShzZWxmICUgYU51bWJlcikuaXNWZXJ5Q2xvc2UoMEwpCgkJCQl9CgkJCX0KCQl9IHsKCQkJYU51bWJlci5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoc2VsZiwgZGl2aXNpYmxlLzIpCgkJfQoJfQ==",
  function (_self, _aNumber) {
    return _if_3(_isNumber_1(_aNumber), function () {
      return _ampersand_2(_not_1(_isZero_1(_aNumber)), function () {
        return _ampersand_2(
          _greaterThanSignEqualsSign_2(_abs_1(_self), _abs_1(_aNumber)),
          function () {
            return _isVeryClose_2(_percentSign_2(_self, _aNumber), 0n);
          },
        );
      });
    }, function () {
      return _adaptToNumberAndApply_3(_aNumber, _self, _divisible_2);
    });
  },
], [
  ["divisorSigma"],
  ["k", "n"],
  "eyA6ayA6biB8CgkJbi5pc051bWJlci5pZiB7CgkJCWsuaXNaZXJvLmlmIHsKCQkJCW4uaXNPbmUuaWYgewoJCQkJCTFMCgkJCQl9IHsKCQkJCQkobi5mYWN0b3JJbnRlZ2VyLmNvbHVtbigyTCkgKyAxTCkucHJvZHVjdAoJCQkJfQoJCQl9IHsKCQkJCShuLmRpdmlzb3JzIF4gaykuc3VtCgkJCX0KCQl9IHsKCQkJbi5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoaywgZGl2aXNvclNpZ21hLzIpCgkJfQoJfQ==",
  function (_k, _n) {
    return _if_3(_isNumber_1(_n), function () {
      return _if_3(_isZero_1(_k), function () {
        return _if_3(_isOne_1(_n), function () {
          return 1n;
        }, function () {
          return _product_1(
            _plusSign_2(_column_2(_factorInteger_1(_n), 2n), 1n),
          );
        });
      }, function () {
        return _sum_1(_circumflexAccent_2(_divisors_1(_n), _k));
      });
    }, function () {
      return _adaptToNumberAndApply_3(_n, _k, _divisorSigma_2);
    });
  },
], [["double"], ["self"], "eyA6c2VsZiB8CgkJc2VsZiAqIDJMCgl9", function (_self) {
  return _asterisk_2(_self, 2n);
}], [
  ["downToDo"],
  ["self", "anInteger", "aFunction/1"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphRnVuY3Rpb24vMSB8CgkJc2VsZi50b0J5RG8oYW5JbnRlZ2VyLCAtMUwsIGFGdW5jdGlvbi8xKQoJfQ==",
  function (_self, _anInteger, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _anInteger, _aFunction_1",
    );

    return _toByDo_4(_self, _anInteger, -1n, _aFunction_1);
  },
], [
  ["egyptianFraction"],
  ["x", "n"],
  "eyA6eCA6biB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCW4udGltZXNSZXBlYXQgewoJCQlsZXQgYSA9ICgxTCAvIHgpOwoJCQlsZXQgYiA9IGEuY2VpbGluZzsKCQkJbGV0IGMgPSBJbnRlZ2VyKGIpOwoJCQlhbnN3ZXIuYWRkIShjKTsKCQkJeCA6PSB4IC0gKDFMIC8gYykKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_x, _n) {
    let _answer = [];
    _timesRepeat_2(_n, function () {
      let _a = _solidus_2(1n, _x);
      let _b = _ceiling_1(_a);
      let _c = _Integer_1(_b);
      _addInPlace_2(_answer, _c);
      return _x = _hyphenMinus_2(_x, _solidus_2(1n, _c));
    });
    return _answer;
  },
], [
  ["epanechnikovKernel"],
  ["u"],
  "eyA6dSB8CgkJMC43NSAqICgxLjAgLSAodSAqIHUpKQoJfQ==",
  function (_u) {
    return _asterisk_2(0.75, _hyphenMinus_2(1.0, _asterisk_2(_u, _u)));
  },
], [
  ["floatEpsilon"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIHN5c3RlbS5mbG9hdEVwc2lsb24KCX0=",
  function (_self) {
    return _asterisk_2(_self, _floatEpsilon_1(_system));
  },
], [
  ["floatMax"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIHN5c3RlbS5mbG9hdE1heAoJfQ==",
  function (_self) {
    return _asterisk_2(_self, _floatMax_1(_system));
  },
], [
  ["floor"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJbGV0IHggPSBzZWxmLmNlaWxpbmc7CgkJKChzZWxmIC0geCkuYWJzIDwgZXBzaWxvbikuaWYgewoJCQl4CgkJfSB7CgkJCXNlbGYuZmxvb3IKCQl9Cgl9",
  function (_self, _epsilon) {
    let _x = _ceiling_1(_self);
    return _if_3(
      _lessThanSign_2(_abs_1(_hyphenMinus_2(_self, _x)), _epsilon),
      function () {
        return _x;
      },
      function () {
        return _floor_1(_self);
      },
    );
  },
], [
  ["floor"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRydW5jYXRpb24gPSBzZWxmLnRydW5jYXRlOwoJCShzZWxmID49IDApLmlmIHsKCQkJdHJ1bmNhdGlvbgoJCX0gewoJCQkoc2VsZiA9IHRydW5jYXRpb24pLmlmIHsKCQkJCXRydW5jYXRpb24KCQkJfSB7CgkJCQl0cnVuY2F0aW9uIC0gMQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    let _truncation = _truncate_1(_self);
    return _if_3(_greaterThanSignEqualsSign_2(_self, 0n), function () {
      return _truncation;
    }, function () {
      return _if_3(_equalsSign_2(_self, _truncation), function () {
        return _truncation;
      }, function () {
        return _hyphenMinus_2(_truncation, 1n);
      });
    });
  },
], [
  ["floorLog"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYubG9nKHJhZGl4KS5mbG9vcgoJfQ==",
  function (_self, _radix) {
    return _floor_1(_log_2(_self, _radix));
  },
], [
  ["fold"],
  ["self", "low", "high"],
  "eyA6c2VsZiA6bG93IDpoaWdoIHwKCQlsZXQgcmFuZ2UgPSBoaWdoIC0gbG93OwoJCWxldCB0d2ljZVJhbmdlID0gcmFuZ2UgKyByYW5nZTsKCQlsZXQgeiA9IChzZWxmIC0gbG93KSAlIHR3aWNlUmFuZ2U7CgkJKHogPiByYW5nZSkuaWZUcnVlIHsKCQkJeiA6PSB0d2ljZVJhbmdlIC0gegoJCX07CgkJbG93ICsgegoJfQ==",
  function (_self, _low, _high) {
    let _range = _hyphenMinus_2(_high, _low);
    let _twiceRange = _plusSign_2(_range, _range);
    let _z = _percentSign_2(_hyphenMinus_2(_self, _low), _twiceRange);
    _ifTrue_2(_greaterThanSign_2(_z, _range), function () {
      return _z = _hyphenMinus_2(_twiceRange, _z);
    });
    return _plusSign_2(_low, _z);
  },
], [
  ["fold"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mb2xkKC0xLCAxKQoJfQ==",
  function (_self) {
    return _fold_3(_self, -1n, 1n);
  },
], [
  ["fractionalPart"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAtIHNlbGYuaW50ZWdlclBhcnQKCX0=",
  function (_self) {
    return _hyphenMinus_2(_self, _integerPart_1(_self));
  },
], [
  ["gaussianKernel"],
  ["sigma"],
  "eyA6c2lnbWEgfAoJCWxldCBtID0gMSAvICgyLnBpLnNxcnQgKiBzaWdtYSk7CgkJbGV0IHNpZ21hU3F1YXJlZCA9IHNpZ21hICogc2lnbWE7CgkJeyA6dSB8CgkJCW0gKiAodS5zcXVhcmUgLyAoMiAqIHNpZ21hU3F1YXJlZCkpLm5lZ2F0ZS5leHAKCQl9Cgl9",
  function (_sigma) {
    let _m = _solidus_2(1n, _asterisk_2(_sqrt_1(_pi_1(2n)), _sigma));
    let _sigmaSquared = _asterisk_2(_sigma, _sigma);
    return function (_u) {
      return _asterisk_2(
        _m,
        _exp_1(
          _negate_1(_solidus_2(_square_1(_u), _asterisk_2(2n, _sigmaSquared))),
        ),
      );
    };
  },
], [
  ["gompertzFunction"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJeyA6dCB8CgkJCWEgKiAoKGMubmVnYXRlICogdCkuZXhwICogYi5uZWdhdGUpLmV4cAoJCX0KCX0=",
  function (_a, _b, _c) {
    return function (_t) {
      return _asterisk_2(
        _a,
        _exp_1(
          _asterisk_2(_exp_1(_asterisk_2(_negate_1(_c), _t)), _negate_1(_b)),
        ),
      );
    };
  },
], [["halve"], ["self"], "eyA6c2VsZiB8CgkJc2VsZiAvIDIKCX0=", function (_self) {
  return _solidus_2(_self, 2n);
}], [
  ["heavisideLambda"],
  ["x"],
  "eyA6eCB8CgkJKHguYWJzIDwgMSkuaWYgewoJCQkoeCA+IDApLmlmIHsKCQkJCTEgLSB4CgkJCX0gewoJCQkJMSArIHgKCQkJfQoJCX0gewoJCQkwCgkJfQoJfQ==",
  function (_x) {
    return _if_3(_lessThanSign_2(_abs_1(_x), 1n), function () {
      return _if_3(_greaterThanSign_2(_x, 0n), function () {
        return _hyphenMinus_2(1n, _x);
      }, function () {
        return _plusSign_2(1n, _x);
      });
    }, function () {
      return 0n;
    });
  },
], [
  ["heavisidePi"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYWJzIDw9IDAuNSkuYm9vbGUKCX0=",
  function (_self) {
    return _boole_1(_lessThanSignEqualsSign_2(_abs_1(_self), 0.5));
  },
], [
  ["heavisideTheta"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAwKS5pZiB7CgkJCTAKCQl9IHsKCQkJKHNlbGYgPiAwKS5pZiB7CgkJCQkxCgkJCX0gewoJCQkJMC41CgkJCX0KCQl9Cgl9",
  function (_self) {
    return _if_3(_lessThanSign_2(_self, 0n), function () {
      return 0n;
    }, function () {
      return _if_3(_greaterThanSign_2(_self, 0n), function () {
        return 1n;
      }, function () {
        return 0.5;
      });
    });
  },
], [
  ["hypotenuse"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKHNlbGYuc3F1YXJlICsgb3BlcmFuZC5zcXVhcmUpLnNxcnQKCX0=",
  function (_self, _operand) {
    return _sqrt_1(_plusSign_2(_square_1(_self), _square_1(_operand)));
  },
], [
  ["inRangeOfAnd"],
  ["self", "first", "second"],
  "eyA6c2VsZiA6Zmlyc3QgOnNlY29uZCB8CgkJKGZpcnN0IDwgc2Vjb25kKS5pZiB7CgkJCXNlbGYuaXNCZXR3ZWVuKGZpcnN0LCBzZWNvbmQpCgkJfSB7CgkJCXNlbGYuaXNCZXR3ZWVuKHNlY29uZCwgZmlyc3QpCgkJfQoJfQ==",
  function (_self, _first, _second) {
    return _if_3(_lessThanSign_2(_first, _second), function () {
      return _isBetween_3(_self, _first, _second);
    }, function () {
      return _isBetween_3(_self, _second, _first);
    });
  },
], [
  ["increment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiArIDFMCgl9",
  function (_self) {
    return _plusSign_2(_self, 1n);
  },
], [
  ["infinity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIEluZmluaXR5Cgl9",
  function (_self) {
    return _asterisk_2(_self, Infinity);
  },
], [
  ["inverseErf"],
  ["x"],
  "eyA6eCB8CgkJKHguYWJzID49IDEpLmlmIHsKCQkJSW5maW5pdHkgKiB4LnNpZ24KCQl9IHsKCQkJbGV0IGEgPSBbMC44ODYyMjY4OTkgLTEuNjQ1MzQ5NjIxIDAuOTE0NjI0ODkzIC0wLjE0MDU0MzMzMV07CgkJCWxldCBiID0gWzEgLTIuMTE4Mzc3NzI1IDEuNDQyNzEwNDYyIC0wLjMyOTA5NzUxNSAwLjAxMjIyOTgwMV07CgkJCWxldCBjID0gWy0xLjk3MDg0MDQ1NCAtMS42MjQ5MDY0OSAzLjQyOTU2NzgwMyAxLjY0MTM0NTMxMV07CgkJCWxldCBkID0gWzEgMy41NDM4ODkyMDAgMS42MzcwNjc4MDBdOwoJCQlsZXQgeiA9IHguc2lnbiAqIHg7CgkJCWxldCByID0gbmlsOwoJCQkoeiA8PSAwLjcpLmlmIHsKCQkJCWxldCB4MiA9IHogKiB6OwoJCQkJciA6PSB6ICogKCgoYVs0XSAqIHgyICsgYVszXSkgKiB4MiArIGFbMl0pICogeDIgKyBhWzFdKTsKCQkJCXIgOj0gciAvICgoKChiWzVdICogeDIgKyBiWzRdKSAqIHgyICsgYlszXSkgKiB4MiArIGJbMl0pICogeDIgKyBiWzFdKQoJCQl9IHsKCQkJCWxldCB5ID0gKCgxIC0geikgLyAyKS5sb2cubmVnYXRlLnNxcnQ7CgkJCQlyIDo9ICgoY1s0XSAqIHkgKyBjWzNdKSAqIHkgKyBjWzJdKSAqIHkgKyBjWzFdOwoJCQkJciA6PSByIC8gKChkWzNdICogeSArIGRbMl0pICogeSArIGRbMV0pCgkJCX07CgkJCXIgOj0gciAqIHguc2lnbjsKCQkJeiA6PSB6ICogeC5zaWduOwoJCQlyIDo9IHIgLSAoKHIuZXJmIC0geikgLyAoMiAvIDEucGkuc3FydCAqIChyLm5lZ2F0ZSAqIHIpLmV4cCkpOwoJCQlyIDo9IHIgLSAoKHIuZXJmIC0geikgLyAoMiAvIDEucGkuc3FydCAqIChyLm5lZ2F0ZSAqIHIpLmV4cCkpOwoJCQlyCgkJfQoJfQ==",
  function (_x) {
    return _if_3(_greaterThanSignEqualsSign_2(_abs_1(_x), 1n), function () {
      return _asterisk_2(Infinity, _sign_1(_x));
    }, function () {
      let _a = [0.886226899, -1.645349621, 0.914624893, -0.140543331];
      let _b = [1n, -2.118377725, 1.442710462, -0.329097515, 0.012229801];
      let _c = [-1.970840454, -1.62490649, 3.429567803, 1.641345311];
      let _d = [1n, 3.543889200, 1.637067800];
      let _z = _asterisk_2(_sign_1(_x), _x);
      let _r = null;
      _if_3(_lessThanSignEqualsSign_2(_z, 0.7), function () {
        let _x2 = _asterisk_2(_z, _z);
        _r = _asterisk_2(
          _z,
          _plusSign_2(
            _asterisk_2(
              _plusSign_2(
                _asterisk_2(
                  _plusSign_2(_asterisk_2(_at_2(_a, 4n), _x2), _at_2(_a, 3n)),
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
      }, function () {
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
      });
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
    });
  },
], [
  ["inverseErfWinitzki"],
  ["x"],
  "eyA6eCB8CgkJbGV0IGEgPSAwLjE0NzsKCQlsZXQgYiA9ICgyIC8gYS5waSk7CgkJbGV0IGMgPSAoMSAtIHguc3F1YXJlKS5sb2c7CgkJKCgoYiArIChjIC8gMikpLnNxdWFyZSAtIChjIC8gYSkpLnNxcnQgLSAoYiArIChjIC8gMikpKS5zcXJ0ICogeC5zaWduCgl9",
  function (_x) {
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
  },
], [
  ["inverseErfc"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgLyAyKS5zdGFuZGFyZE5vcm1hbERpc3RyaWJ1dGlvbkludmVyc2VDZGYuLSAvIDIuc3FydAoJfQ==",
  function (_self) {
    return _solidus_2(
      _hyphenMinus_1(
        _standardNormalDistributionInverseCdf_1(_solidus_2(_self, 2n)),
      ),
      _sqrt_1(2n),
    );
  },
], [
  ["isBetween"],
  ["self", "interval"],
  "eyA6c2VsZiA6aW50ZXJ2YWwgfAoJCXNlbGYuaXNCZXR3ZWVuVXNpbmcoaW50ZXJ2YWwsIDw9KQoJfQ==",
  function (_self, _interval) {
    return _isBetweenUsing_3(_self, _interval, _lessThanSignEqualsSign_2);
  },
], [
  ["isBetween"],
  ["self", "min", "max"],
  "eyA6c2VsZiA6bWluIDptYXggfAoJCXNlbGYuaXNCZXR3ZWVuVXNpbmcobWluLCBtYXgsIDw9KQoJfQ==",
  function (_self, _min, _max) {
    return _isBetweenUsing_4(_self, _min, _max, _lessThanSignEqualsSign_2);
  },
], [
  ["isBetweenUsing"],
  ["self", "interval", "aFunction/2"],
  "eyA6c2VsZiA6aW50ZXJ2YWwgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmlzQmV0d2VlblVzaW5nKAoJCQlpbnRlcnZhbC5taW4sCgkJCWludGVydmFsLm1heCwKCQkJYUZ1bmN0aW9uLzIKCQkpCgl9",
  function (_self, _interval, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _interval, _aFunction_2",
    );

    return _isBetweenUsing_4(
      _self,
      _min_1(_interval),
      _max_1(_interval),
      _aFunction_2,
    );
  },
], [
  ["isBetweenUsing"],
  ["self", "min", "max", "aFunction/2"],
  "eyA6c2VsZiA6bWluIDptYXggOmFGdW5jdGlvbi8yIHwKCQlhRnVuY3Rpb24obWluLCBzZWxmKSAmIHsKCQkJYUZ1bmN0aW9uKHNlbGYsIG1heCkKCQl9Cgl9",
  function (_self, _min, _max, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _min, _max, _aFunction_2",
    );

    return _ampersand_2(_aFunction_2(_min, _self), function () {
      return _aFunction_2(_self, _max);
    });
  },
], [
  ["isBit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8gfCB7CgkJCXNlbGYuaXNPbmUKCQl9Cgl9",
  function (_self) {
    return _verticalLine_2(_isZero_1(_self), function () {
      return _isOne_1(_self);
    });
  },
], [
  ["isClose"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5pc0Nsb3NlQnkoYU51bWJlciwgMC4wMDAxKQoJfQ==",
  function (_self, _aNumber) {
    return _isCloseBy_3(_self, _aNumber, 0.0001);
  },
], [
  ["isCloseBy"],
  ["self", "aNumber", "epsilon"],
  "eyA6c2VsZiA6YU51bWJlciA6ZXBzaWxvbiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ2lzQ2xvc2VCeScpCgl9",
  function (_self, _aNumber, _epsilon) {
    return _typeResponsibility_2(_self, "isCloseBy");
  },
], [
  ["isDissimilar", "exclamationMarkTilde"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5pc0Nsb3NlKGFOdW1iZXIpLm5vdAoJfQ==",
  function (_self, _aNumber) {
    return _not_1(_isClose_2(_self, _aNumber));
  },
], [
  ["isGreaterOrSimilar", "greaterThanSignTilde"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZiA+IGFOdW1iZXIgfCB7CgkJCXNlbGYuaXNDbG9zZShhTnVtYmVyKQoJCX0KCX0=",
  function (_self, _aNumber) {
    return _verticalLine_2(_greaterThanSign_2(_self, _aNumber), function () {
      return _isClose_2(_self, _aNumber);
    });
  },
], [
  ["isHalfInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuZnJhY3Rpb25hbFBhcnQuYWJzICogMikuaXNPbmUKCX0=",
  function (_self) {
    return _isOne_1(_asterisk_2(_abs_1(_fractionalPart_1(_self)), 2n));
  },
], [
  ["isLessOrSimilar", "lessThanSignTilde"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZiA8IGFOdW1iZXIgfCB7CgkJCXNlbGYuaXNDbG9zZShhTnVtYmVyKQoJCX0KCX0=",
  function (_self, _aNumber) {
    return _verticalLine_2(_lessThanSign_2(_self, _aNumber), function () {
      return _isClose_2(_self, _aNumber);
    });
  },
], [
  ["isNegative"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA8IHNlbGYuemVybwoJfQ==",
  function (_self) {
    return _lessThanSign_2(_self, _zero_1(_self));
  },
], [
  ["isNegativeInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCXNlbGYuaXNOZWdhdGl2ZQoJCX0KCX0=",
  function (_self) {
    return _ampersand_2(_isIntegerValuedNumber_1(_self), function () {
      return _isNegative_1(_self);
    });
  },
], [
  ["isNegativeZero"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  function (_self) {
    return false;
  },
], [
  ["isNonNegative"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA+PSBzZWxmLnplcm8KCX0=",
  function (_self) {
    return _greaterThanSignEqualsSign_2(_self, _zero_1(_self));
  },
], [
  ["isNonNegativeInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCXNlbGYuaXNOb25OZWdhdGl2ZQoJCX0KCX0=",
  function (_self) {
    return _ampersand_2(_isIntegerValuedNumber_1(_self), function () {
      return _isNonNegative_1(_self);
    });
  },
], [
  ["isNonPositive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA8PSBzZWxmLnplcm8KCX0=",
  function (_self) {
    return _lessThanSignEqualsSign_2(_self, _zero_1(_self));
  },
], [
  ["isNonPositiveInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCXNlbGYuaXNOb25Qb3NpdGl2ZQoJCX0KCX0=",
  function (_self) {
    return _ampersand_2(_isIntegerValuedNumber_1(_self), function () {
      return _isNonPositive_1(_self);
    });
  },
], [
  ["isNonZero"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAhPSAwCgl9",
  function (_self) {
    return _exclamationMarkEqualsSign_2(_self, 0n);
  },
], [["isNumber"], ["self"], "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==", function (_self) {
  return true;
}], [
  ["isOne"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA9IHNlbGYub25lCgl9",
  function (_self) {
    return _equalsSign_2(_self, _one_1(_self));
  },
], [
  ["isPositive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA+IHNlbGYuemVybwoJfQ==",
  function (_self) {
    return _greaterThanSign_2(_self, _zero_1(_self));
  },
], [
  ["isPositiveInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCXNlbGYuaXNQb3NpdGl2ZQoJCX0KCX0=",
  function (_self) {
    return _ampersand_2(_isIntegerValuedNumber_1(_self), function () {
      return _isPositive_1(_self);
    });
  },
], [["isScalar"], ["self"], "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==", function (_self) {
  return true;
}], [
  ["isSimilar", "tilde"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5pc0Nsb3NlKGFOdW1iZXIpCgl9",
  function (_self, _aNumber) {
    return _isClose_2(_self, _aNumber);
  },
], [
  ["isVeryClose"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5pc0Nsb3NlQnkoYU51bWJlciwgMC4wMDAwMDAwMDAwMDEpCgl9",
  function (_self, _aNumber) {
    return _isCloseBy_3(_self, _aNumber, 0.000000000001);
  },
], [
  ["isZero"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA9IHNlbGYuemVybwoJfQ==",
  function (_self) {
    return _equalsSign_2(_self, _zero_1(_self));
  },
], [
  ["isZeroOrOne"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8gfCB7CgkJCXNlbGYuaXNPbmUKCQl9Cgl9",
  function (_self) {
    return _verticalLine_2(_isZero_1(_self), function () {
      return _isOne_1(_self);
    });
  },
], [
  ["kroneckerDelta"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uYm9vbGUKCX0=",
  function (_self) {
    return _boole_1(_isZero_1(_self));
  },
], [
  ["kroneckerDelta"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJKHNlbGYgPSBhTnVtYmVyKS5pZiB7CgkJCTEKCQl9IHsKCQkJMAoJCX0KCX0=",
  function (_self, _aNumber) {
    return _if_3(_equalsSign_2(_self, _aNumber), function () {
      return 1n;
    }, function () {
      return 0n;
    });
  },
], [
  ["log2"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikubG9nMgoJfQ==",
  function (_self) {
    return _log2_1(_Float_1(_self));
  },
], [
  ["logScale"],
  ["self", "c"],
  "eyA6c2VsZiA6YyB8CgkJbGV0IHggPSBGbG9hdChzZWxmKTsKCQl4LnNpZ24gKiAoMSArICh4IC8gYykuYWJzKS5sb2cxMAoJfQ==",
  function (_self, _c) {
    let _x = _Float_1(_self);
    return _asterisk_2(
      _sign_1(_x),
      _log10_1(_plusSign_2(1n, _abs_1(_solidus_2(_x, _c)))),
    );
  },
], [
  ["logScale"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSAxIC8gMTAubG9nOwoJCXNlbGYubG9nU2NhbGUoYykKCX0=",
  function (_self) {
    let _c = _solidus_2(1n, _log_1(10n));
    return _logScale_2(_self, _c);
  },
], [
  ["logarithmicChange"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJcmVsYXRpdmVDaGFuZ2UoeCwgeSkgeyA6eCA6eSB8CgkJCXguaXNWZXJ5Q2xvc2UoeSkuaWYgewoJCQkJeAoJCQl9IHsKCQkJCSh5IC0geCkgLyAoeSAvIHgpLmxvZwoJCQl9CgkJfQoJfQ==",
  function (_x, _y) {
    return _relativeChange_3(_x, _y, function (_x, _y) {
      return _if_3(_isVeryClose_2(_x, _y), function () {
        return _x;
      }, function () {
        return _solidus_2(_hyphenMinus_2(_y, _x), _log_1(_solidus_2(_y, _x)));
      });
    });
  },
], [
  ["logarithmicIntegral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb2dhcml0aG1pY0ludGVncmFsUmFtYW51amFuKDkpCgl9",
  function (_self) {
    return _logarithmicIntegralRamanujan_2(_self, 9n);
  },
], [
  ["logarithmicIntegralRamanujan"],
  ["self", "limit"],
  "eyA6c2VsZiA6bGltaXQgfAoJCXNlbGYuaXNaZXJvLmlmIHsKCQkJc2VsZgoJCX0gewoJCQkxLmV1bGVyR2FtbWEgKyAoc2VsZi5sb2cuYWJzLmxvZykgKyAxLnRvQ29sbGVjdChsaW1pdCkgeyA6ayB8CgkJCQkoc2VsZi5sb2cgXiBrKSAvIChrLmZhY3RvcmlhbCAqIGspCgkJCX0uc3VtCgkJfQoJfQ==",
  function (_self, _limit) {
    return _if_3(_isZero_1(_self), function () {
      return _self;
    }, function () {
      return _plusSign_2(
        _plusSign_2(_eulerGamma_1(1n), _log_1(_abs_1(_log_1(_self)))),
        _sum_1(_toCollect_3(1n, _limit, function (_k) {
          return _solidus_2(
            _circumflexAccent_2(_log_1(_self), _k),
            _asterisk_2(_factorial_1(_k), _k),
          );
        })),
      );
    });
  },
], [
  ["logisticSigmoid"],
  ["l", "k", "x0"],
  "eyA6bCA6ayA6eDAgfAoJCXsgOnogfAoJCQlsIC8gKDEgKyAoay4tICogKHogLSB4MCkpLmV4cCkKCQl9Cgl9",
  function (_l, _k, _x0) {
    return function (_z) {
      return _solidus_2(
        _l,
        _plusSign_2(
          1n,
          _exp_1(_asterisk_2(_hyphenMinus_1(_k), _hyphenMinus_2(_z, _x0))),
        ),
      );
    };
  },
], [
  ["logisticSigmoid"],
  ["z"],
  "eyA6eiB8CgkJMSAvICgxICsgei4tLmV4cCkKCX0=",
  function (_z) {
    return _solidus_2(1n, _plusSign_2(1n, _exp_1(_hyphenMinus_1(_z))));
  },
], [
  ["logit"],
  ["x"],
  "eyA6eCB8CgkJKHggLyAoMSAtIHgpKS5sb2cKCX0=",
  function (_x) {
    return _log_1(_solidus_2(_x, _hyphenMinus_2(1n, _x)));
  },
], [
  ["maximum", "max"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0NvbGxlY3Rpb24uaWYgewoJCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBtYXhpbXVtLzIpCgkJfSB7CgkJCShzZWxmID4gb3BlcmFuZCkuaWYgewoJCQkJc2VsZgoJCQl9IHsKCQkJCW9wZXJhbmQKCQkJfQoJCX0KCX0=",
  function (_self, _operand) {
    return _if_3(_isCollection_1(_operand), function () {
      return _adaptToNumberAndApply_3(_operand, _self, _maximum_2);
    }, function () {
      return _if_3(_greaterThanSign_2(_self, _operand), function () {
        return _self;
      }, function () {
        return _operand;
      });
    });
  },
], [
  ["metallicMean"],
  ["n"],
  "eyA6biB8CgkJKG4gKyAobi5zcXVhcmUgKyA0KS5zcXJ0KSAvIDIKCX0=",
  function (_n) {
    return _solidus_2(
      _plusSign_2(_n, _sqrt_1(_plusSign_2(_square_1(_n), 4n))),
      2n,
    );
  },
], [
  ["minimum", "min"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0NvbGxlY3Rpb24uaWYgewoJCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBtaW5pbXVtLzIpCgkJfSB7CgkJCShzZWxmIDw9IG9wZXJhbmQpLmlmIHsKCQkJCXNlbGYKCQkJfSB7CgkJCQlvcGVyYW5kCgkJCX0KCQl9Cgl9",
  function (_self, _operand) {
    return _if_3(_isCollection_1(_operand), function () {
      return _adaptToNumberAndApply_3(_operand, _self, _minimum_2);
    }, function () {
      return _if_3(_lessThanSignEqualsSign_2(_self, _operand), function () {
        return _self;
      }, function () {
        return _operand;
      });
    });
  },
], [
  ["mixedFractionParts"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGkgPSBzZWxmLmludGVnZXJQYXJ0OwoJCVtpLCBzZWxmIC0gaV0KCX0=",
  function (_self) {
    let _i = _integerPart_1(_self);
    return [_i, _hyphenMinus_2(_self, _i)];
  },
], [
  ["modulo", "mod", "percentSign"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZiAtIChhTnVtYmVyICogc2VsZi5xdW90aWVudEJ5KGFOdW1iZXIsIGZsb29yLzEpKQoJfQ==",
  function (_self, _aNumber) {
    return _hyphenMinus_2(
      _self,
      _asterisk_2(_aNumber, _quotientBy_3(_self, _aNumber, _floor_1)),
    );
  },
], [
  ["modulo", "mod"],
  ["m", "n", "d"],
  "eyA6bSA6biA6ZCB8CgkJbSAtIChuICogKChtIC0gZCkgLyBuKS5mbG9vcikKCX0=",
  function (_m, _n, _d) {
    return _hyphenMinus_2(
      _m,
      _asterisk_2(_n, _floor_1(_solidus_2(_hyphenMinus_2(_m, _d), _n))),
    );
  },
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIC0xCgl9",
  function (_self) {
    return _asterisk_2(_self, -1n);
  },
], [
  ["niceFloatBy"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBtID0gMTAuMCBeIHNlbGYuYWJzLmxvZzEwLmZsb29yRmxvYXQubmVnYXRlOwoJCWxldCBzdGVwcyA9IFsxLjAgMS41IDIuMCAyLjUgNS4wIDcuNSAxMC4wXTsKCQlsZXQgeiA9IGFGdW5jdGlvbihzdGVwcywgc2VsZiAqIG0pOwoJCXogLyBtCgl9",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    let _m = _circumflexAccent_2(
      10.0,
      _negate_1(_floorFloat_1(_log10_1(_abs_1(_self)))),
    );
    let _steps = [1.0, 1.5, 2.0, 2.5, 5.0, 7.5, 10.0];
    let _z = _aFunction_2(_steps, _asterisk_2(_self, _m));
    return _solidus_2(_z, _m);
  },
], [
  ["niceFractionBy"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBtID0gMTBMIF4gc2VsZi5hYnMubG9nMTAuZmxvb3IubmVnYXRlOwoJCWxldCBzdGVwcyA9IFsxLzEgMy8yIDIvMSA1LzIgNS8xIDMvNCAxMC8xXTsKCQlsZXQgeiA9IGFGdW5jdGlvbihzdGVwcywgc2VsZiAqIG0pOwoJCXogLyBtCgl9",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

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
  },
], [
  ["niceNumberAbove"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uaWNlTnVtYmVyQnkgeyA6bCA6biB8CgkJCWxbbC5iaXNlY3QobildCgkJfQoJfQ==",
  function (_self) {
    return _niceNumberBy_2(_self, function (_l, _n) {
      return _at_2(_l, _bisect_2(_l, _n));
    });
  },
], [
  ["niceNumberBy"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuaXNGcmFjdGlvbi5pZiB7CgkJCXNlbGYubmljZUZyYWN0aW9uQnkoYUZ1bmN0aW9uLzIpCgkJfSB7CgkJCXNlbGYubmljZUZsb2F0QnkoYUZ1bmN0aW9uLzIpCgkJfQoJfQ==",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _if_3(_isFraction_1(_self), function () {
      return _niceFractionBy_2(_self, _aFunction_2);
    }, function () {
      return _niceFloatBy_2(_self, _aFunction_2);
    });
  },
], [
  ["niceNumberNear"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uaWNlTnVtYmVyQnkgeyA6bCA6biB8CgkJCWwubmVhcmVzdChuKS5maXJzdAoJCX0KCX0=",
  function (_self) {
    return _niceNumberBy_2(_self, function (_l, _n) {
      return _first_1(_nearest_2(_l, _n));
    });
  },
], [["one"], ["self"], "eyA6c2VsZiB8CgkJMUwKCX0=", function (_self) {
  return 1n;
}], [["percent"], ["n"], "eyA6biB8CgkJbiAqIDAuMDEKCX0=", function (_n) {
  return _asterisk_2(_n, 0.01);
}], [
  ["perlinBiasFunction"],
  ["b", "x"],
  "eyA6YiA6eCB8CgkJbGV0IGYvMSA9IGIucGVybGluQmlhc0Z1bmN0aW9uOwoJCWYoeCkKCX0=",
  function (_b, _x) {
    let _f_1 = _perlinBiasFunction_1(_b);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_x);
  },
], [
  ["perlinBiasFunction"],
  ["b"],
  "eyA6YiB8CgkJbGV0IHAgPSBiLmxvZyAvIDAuNS5sb2c7CgkJeyA6eCB8CgkJCXggXiBwCgkJfQoJfQ==",
  function (_b) {
    let _p = _solidus_2(_log_1(_b), _log_1(0.5));
    return function (_x) {
      return _circumflexAccent_2(_x, _p);
    };
  },
], [
  ["perlinGainFunction"],
  ["g", "x"],
  "eyA6ZyA6eCB8CgkJbGV0IGYvMSA9IGcucGVybGluR2FpbkZ1bmN0aW9uOwoJCWYoeCkKCX0=",
  function (_g, _x) {
    let _f_1 = _perlinGainFunction_1(_g);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_x);
  },
], [
  ["perlinGainFunction"],
  ["g"],
  "eyA6ZyB8CgkJbGV0IHAgPSAoMS4wIC8gKDEuMCAtIGcpKSAtIDIuMDsKCQl7IDp4IHwKCQkJbGV0IHEgPSAxLjAgLSAoMi4wICogeCk7CgkJCSh4IDwgMC41KS5pZiB7CgkJCQl4IC8gKChwICogcSkgKyAxKQoJCQl9IHsKCQkJCTEuMCAtICgoMi4wIC0gKDIuMCAqIHgpKSAvICgyLjAgKiAoKHAgKiBxLi0pICsgMS4wKSkpCgkJCX0KCQl9Cgl9",
  function (_g) {
    let _p = _hyphenMinus_2(_solidus_2(1.0, _hyphenMinus_2(1.0, _g)), 2.0);
    return function (_x) {
      let _q = _hyphenMinus_2(1.0, _asterisk_2(2.0, _x));
      return _if_3(_lessThanSign_2(_x, 0.5), function () {
        return _solidus_2(_x, _plusSign_2(_asterisk_2(_p, _q), 1n));
      }, function () {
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
      });
    };
  },
], [
  ["perrinFunction"],
  ["n"],
  "eyA6biB8CgkJbGV0IHJobyA9IDEuMC5wbGFzdGljUmF0aW87CgkJbGV0IHRoZXRhID0gKChyaG8gXiAzLjApLnNxcnQuLSAvIDIuMCkuYXJjQ29zOwoJCShyaG8gXiBuKSArICgyLjAgKiAobiAqIHRoZXRhKS5jb3MgKiAocmhvIF4gbi4tKS5zcXJ0KQoJfQ==",
  function (_n) {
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
  },
], [
  ["planckRadiationLaw"],
  ["nuOrLambda", "t"],
  "eyA6bnVPckxhbWJkYSA6dCB8CgkJKG51T3JMYW1iZGEgPiAxLjApLmlmIHsKCQkJbnVPckxhbWJkYS5wbGFuY2tSYWRpYXRpb25MYXdGcmVxdWVuY3kodCkKCQl9IHsKCQkJbnVPckxhbWJkYS5wbGFuY2tSYWRpYXRpb25MYXdXYXZlbGVuZ3RoKHQpCgkJfQoJfQ==",
  function (_nuOrLambda, _t) {
    return _if_3(_greaterThanSign_2(_nuOrLambda, 1.0), function () {
      return _planckRadiationLawFrequency_2(_nuOrLambda, _t);
    }, function () {
      return _planckRadiationLawWavelength_2(_nuOrLambda, _t);
    });
  },
], [
  ["planckRadiationLawFrequency"],
  ["nu", "t"],
  "eyA6bnUgOnQgfAoJCWxldCBjID0gMUwuc3BlZWRPZkxpZ2h0OwoJCWxldCBoID0gMS4wLnBsYW5ja0NvbnN0YW50OwoJCWxldCBrID0gMS4wLmJvbHR6bWFubkNvbnN0YW50OwoJCSgoMi4wICogaCAqIG51LmN1YmUpIC8gKGMuc3F1YXJlKSkgKiAoMS4wIC8gKCgoaCAqIG51KSAvIChrICogdCkpLmV4cCAtIDEuMCkpCgl9",
  function (_nu, _t) {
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
  },
], [
  ["planckRadiationLawWavelength"],
  ["lambda", "t"],
  "eyA6bGFtYmRhIDp0IHwKCQlsZXQgYyA9IDFMLnNwZWVkT2ZMaWdodDsKCQlsZXQgaCA9IDEuMC5wbGFuY2tDb25zdGFudDsKCQlsZXQgayA9IDEuMC5ib2x0em1hbm5Db25zdGFudDsKCQkoKDIuMCAqIGggKiBjLnNxdWFyZSkgLyAobGFtYmRhIF4gNS4wKSkgKiAoMS4wIC8gKCgoaCAqIGMpIC8gKGxhbWJkYSAqIGsgKiB0KSkuZXhwIC0gMS4wKSkKCX0=",
  function (_lambda, _t) {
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
  },
], [
  ["plancksRadiationFunction"],
  ["x"],
  "eyA6eCB8CgkJKHggPD0gMC4wKS5pZiB7CgkJCTAuMAoJCX0gewoJCQkoMTUuMCAvICgxLjAucGkgXiA0LjApKSAqICgxLjAgLyAoKHggXiA1LjApICogKCgxLjAuZSBeICgxLjAgLyB4KSkgLSAxLjApKSkKCQl9Cgl9",
  function (_x) {
    return _if_3(_lessThanSignEqualsSign_2(_x, 0.0), function () {
      return 0.0;
    }, function () {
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
    });
  },
], [
  ["plus", "plusSign"],
  ["a", "b", "c", "d"],
  "eyA6YSA6YiA6YyA6ZCB8CgkJYSArIGIgKyBjICsgZAoJfQ==",
  function (_a, _b, _c, _d) {
    return _plusSign_2(_plusSign_2(_plusSign_2(_a, _b), _c), _d);
  },
], [
  ["powerMod"],
  ["base", "exponent", "modulo"],
  "eyA6YmFzZSA6ZXhwb25lbnQgOm1vZHVsbyB8CgkJZXhwb25lbnQuaXNDb2xsZWN0aW9uLmlmIHsKCQkJZXhwb25lbnQuY29sbGVjdCB7IDplYWNoIHwKCQkJCWJhc2UucG93ZXJNb2QoZWFjaCwgbW9kdWxvKQoJCQl9CgkJfSB7CgkJCShleHBvbmVudCA+IDBMKS5pZiB7CgkJCQkobW9kdWxvID0gMUwpLmlmIHsKCQkJCQkwTAoJCQkJfSB7CgkJCQkJbGV0IHIgPSAxTDsKCQkJCQlsZXQgYiA9IGJhc2UgJSBtb2R1bG87CgkJCQkJbGV0IGUgPSBleHBvbmVudDsKCQkJCQlsZXQgbSA9IG1vZHVsbzsKCQkJCQl7CgkJCQkJCWUgPiAwTAoJCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQkJKChlICUgMkwpID0gMUwpLmlmVHJ1ZSB7CgkJCQkJCQlyIDo9IChyICogYikgJSBtCgkJCQkJCX07CgkJCQkJCWIgOj0gKGIgKiBiKSAlIG07CgkJCQkJCWUgOj0gKGUgLyAyTCkuZmxvb3IKCQkJCQl9OwoJCQkJCXIKCQkJCX0KCQkJfSB7CgkJCQkoYmFzZSBeIGV4cG9uZW50LmFicykubW9kdWxhckludmVyc2UobW9kdWxvKQoJCQl9CgkJfQoJfQ==",
  function (_base, _exponent, _modulo) {
    return _if_3(_isCollection_1(_exponent), function () {
      return _collect_2(_exponent, function (_each) {
        return _powerMod_3(_base, _each, _modulo);
      });
    }, function () {
      return _if_3(_greaterThanSign_2(_exponent, 0n), function () {
        return _if_3(_equalsSign_2(_modulo, 1n), function () {
          return 0n;
        }, function () {
          let _r = 1n;
          let _b = _percentSign_2(_base, _modulo);
          let _e = _exponent;
          let _m = _modulo;
          _whileTrue_2(function () {
            return _greaterThanSign_2(_e, 0n);
          }, function () {
            _ifTrue_2(_equalsSign_2(_percentSign_2(_e, 2n), 1n), function () {
              return _r = _percentSign_2(_asterisk_2(_r, _b), _m);
            });
            _b = _percentSign_2(_asterisk_2(_b, _b), _m);
            return _e = _floor_1(_solidus_2(_e, 2n));
          });
          return _r;
        });
      }, function () {
        return _modularInverse_2(
          _circumflexAccent_2(_base, _abs_1(_exponent)),
          _modulo,
        );
      });
    });
  },
], [
  ["powerRange"],
  ["a", "b", "r"],
  "eyA6YSA6YiA6ciB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBuZXh0ID0gYTsKCQl7CgkJCShyID4gMSkuaWYgewoJCQkJbmV4dC5hYnMgPD0gYi5hYnMKCQkJfSB7CgkJCQluZXh0LmFicyA+PSBiLmFicwoJCQl9CgkJfS53aGlsZVRydWUgewoJCQlhbnN3ZXIuYWRkIShuZXh0KTsKCQkJbmV4dCA6PSBuZXh0ICogcgoJCX07CgkJYW5zd2VyCgl9",
  function (_a, _b, _r) {
    let _answer = [];
    let _next = _a;
    _whileTrue_2(function () {
      return _if_3(_greaterThanSign_2(_r, 1n), function () {
        return _lessThanSignEqualsSign_2(_abs_1(_next), _abs_1(_b));
      }, function () {
        return _greaterThanSignEqualsSign_2(_abs_1(_next), _abs_1(_b));
      });
    }, function () {
      _addInPlace_2(_answer, _next);
      return _next = _asterisk_2(_next, _r);
    });
    return _answer;
  },
], [
  ["quotient", "solidusSolidus"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5xdW90aWVudEJ5KGFOdW1iZXIsIHRydW5jYXRlLzEpCgl9",
  function (_self, _aNumber) {
    return _quotientBy_3(_self, _aNumber, _truncate_1);
  },
], [
  ["quotientBy"],
  ["self", "aNumber", "aFunction/1"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzEgfAoJCWFOdW1iZXIuaXNOdW1iZXIuaWYgewoJCQlhTnVtYmVyLmlzWmVyby5pZiB7CgkJCQknQE51bWJlcj4+cXVvdGllbnQ6IGRpdmlkZUJ5WmVybycuZXJyb3IKCQkJfSB7CgkJCQlhRnVuY3Rpb24oc2VsZiAvIGFOdW1iZXIpCgkJCX0KCQl9IHsKCQkJYU51bWJlci5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoc2VsZikgeyA6YSA6YiB8CgkJCQlhLnF1b3RpZW50QnkoYiwgYUZ1bmN0aW9uLzEpCgkJCX0KCQl9Cgl9",
  function (_self, _aNumber, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aNumber, _aFunction_1",
    );

    return _if_3(_isNumber_1(_aNumber), function () {
      return _if_3(_isZero_1(_aNumber), function () {
        return _error_1("@Number>>quotient: divideByZero");
      }, function () {
        return _aFunction_1(_solidus_2(_self, _aNumber));
      });
    }, function () {
      return _adaptToNumberAndApply_3(_aNumber, _self, function (_a, _b) {
        return _quotientBy_3(_a, _b, _aFunction_1);
      });
    });
  },
], [
  ["quotientRemainder"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJWwoJCQlzZWxmLnF1b3RpZW50KGFOdW1iZXIpLAoJCQlzZWxmLnJlbWFpbmRlcihhTnVtYmVyKQoJCV0KCX0=",
  function (_self, _aNumber) {
    return [_quotient_2(_self, _aNumber), _remainder_2(_self, _aNumber)];
  },
], [
  ["radiansToDegrees"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIDU3LjI5NTc3OTUxMzA4MjMyMjg2NDY1IC8qIDEvMTgwLnBpICovCgl9",
  function (_self) {
    return _asterisk_2(_self, 57.29577951308232286465);
  },
], [
  ["raisedToInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWZGYWxzZSB7CgkJCSdOdW1iZXI+PnJhaXNlZFRvSW50ZWdlcjogb3BlcmFuZCBpcyBub3QgYW4gSW50ZWdlcicuZXJyb3IKCQl9OwoJCW9wZXJhbmQuaXNaZXJvLmlmIHsKCQkJc2VsZi5vbmUKCQl9IHsKCQkJb3BlcmFuZC5pc09uZS5pZiB7CgkJCQlzZWxmCgkJCX0gewoJCQkJb3BlcmFuZC5pc05lZ2F0aXZlLmlmIHsKCQkJCQlzZWxmLnJhaXNlZFRvUG9zaXRpdmVJbnRlZ2VyKG9wZXJhbmQubmVnYXRlKS5yZWNpcHJvY2FsCgkJCQl9IHsKCQkJCQlzZWxmLnJhaXNlZFRvUG9zaXRpdmVJbnRlZ2VyKG9wZXJhbmQpCgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_self, _operand) {
    _ifFalse_2(_isIntegerValuedNumber_1(_operand), function () {
      return _error_1("Number>>raisedToInteger: operand is not an Integer");
    });
    return _if_3(_isZero_1(_operand), function () {
      return _one_1(_self);
    }, function () {
      return _if_3(_isOne_1(_operand), function () {
        return _self;
      }, function () {
        return _if_3(_isNegative_1(_operand), function () {
          return _reciprocal_1(
            _raisedToPositiveInteger_2(_self, _negate_1(_operand)),
          );
        }, function () {
          return _raisedToPositiveInteger_2(_self, _operand);
        });
      });
    });
  },
], [
  ["raisedToPositiveInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCBJbnRlZ2VyIHwKCQlsZXQgY291bnQgPSAxTC5iaXRTaGlmdExlZnQoKG9wZXJhbmQgLSAxTCkuaGlnaEJpdCk7CgkJbGV0IHJlc3VsdCA9IHNlbGYub25lOwoJCXsKCQkJY291bnQgPiAwTAoJCX0ud2hpbGVUcnVlIHsKCQkJcmVzdWx0IDo9IHJlc3VsdC5zcXVhcmU7CgkJCW9wZXJhbmQuYml0QW5kKGNvdW50KS5pc1plcm8uaWZGYWxzZSB7CgkJCQlyZXN1bHQgOj0gcmVzdWx0ICogc2VsZgoJCQl9OwoJCQljb3VudCA6PSBjb3VudC5iaXRTaGlmdFJpZ2h0KDFMKQoJCX07CgkJcmVzdWx0Cgl9",
  function (_self, _operand) {
    _operand = _Integer_1(_operand);
    let _count = _bitShiftLeft_2(1n, _highBit_1(_hyphenMinus_2(_operand, 1n)));
    let _result = _one_1(_self);
    _whileTrue_2(function () {
      return _greaterThanSign_2(_count, 0n);
    }, function () {
      _result = _square_1(_result);
      _ifFalse_2(_isZero_1(_bitAnd_2(_operand, _count)), function () {
        return _result = _asterisk_2(_result, _self);
      });
      return _count = _bitShiftRight_2(_count, 1n);
    });
    return _result;
  },
], [
  ["ramp"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHplcm8gPSBzZWxmLnplcm87CgkJKHNlbGYgPj0gemVybykuaWYgewoJCQlzZWxmCgkJfSB7CgkJCXplcm8KCQl9Cgl9",
  function (_self) {
    let _zero = _zero_1(_self);
    return _if_3(_greaterThanSignEqualsSign_2(_self, _zero), function () {
      return _self;
    }, function () {
      return _zero;
    });
  },
], [
  ["realImaginary"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYsIHNlbGYuemVyb10KCX0=",
  function (_self) {
    return [_self, _zero_1(_self)];
  },
], [
  ["reciprocal", "solidus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vbmUgLyBzZWxmCgl9",
  function (_self) {
    return _solidus_2(_one_1(_self), _self);
  },
], [
  ["relativeChange"],
  ["x", "y", "f/2"],
  "eyA6eCA6eSA6Zi8yIHwKCQkoeSAtIHgpIC8gZih4LCB5KQoJfQ==",
  function (_x, _y, _f_2) {
    sl.splArityCheck(
      _f_2,
      2,
      "Function definition: _x, _y, _f_2",
    );

    return _solidus_2(_hyphenMinus_2(_y, _x), _f_2(_x, _y));
  },
], [
  ["relativeChange"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJcmVsYXRpdmVDaGFuZ2UoeCwgeSkgeyA6eCA6eSB8IHggfQoJfQ==",
  function (_x, _y) {
    return _relativeChange_3(_x, _y, function (_x, _y) {
      return _x;
    });
  },
], [
  ["remainder", "reverseSolidusReverseSolidus"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5yZW1haW5kZXJCeShhTnVtYmVyLCB0cnVuY2F0ZS8xKQoJfQ==",
  function (_self, _aNumber) {
    return _remainderBy_3(_self, _aNumber, _truncate_1);
  },
], [
  ["remainderBy"],
  ["self", "aNumber", "aFunction/1"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYgLSAoc2VsZi5xdW90aWVudEJ5KGFOdW1iZXIsIGFGdW5jdGlvbi8xKSAqIGFOdW1iZXIpCgl9",
  function (_self, _aNumber, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aNumber, _aFunction_1",
    );

    return _hyphenMinus_2(
      _self,
      _asterisk_2(_quotientBy_3(_self, _aNumber, _aFunction_1), _aNumber),
    );
  },
], [
  ["rescale"],
  ["self", "a"],
  "eyA6c2VsZiA6YSB8CgkJbGV0IFttaW4sIG1heF0gPSBhOwoJCShzZWxmIC0gbWluKSAvIChtYXggLSBtaW4pCgl9",
  function (_self, _a) {
    let __SplVar2 = _assertIsOfSize_2(_a, 2n);
    let _min = _at_2(__SplVar2, 1n);
    let _max = _at_2(__SplVar2, 2n);
    return _solidus_2(_hyphenMinus_2(_self, _min), _hyphenMinus_2(_max, _min));
  },
], [
  ["rescale"],
  ["self", "a", "b"],
  "eyA6c2VsZiA6YSA6YiB8CgkJbGV0IFttaW4sIG1heF0gPSBhOwoJCWxldCBbeU1pbiwgeU1heF0gPSBiOwoJCSgoc2VsZiAtIG1pbikgLyAobWF4IC0gbWluKSkgKiAoeU1heCAtIHlNaW4pICsgeU1pbgoJfQ==",
  function (_self, _a, _b) {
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
  },
], [
  ["richardsCurve"],
  ["a", "k", "b", "nu", "q", "c"],
  "eyA6YSA6ayA6YiA6bnUgOnEgOmMgfAoJCXsgOnQgfAoJCQlhICsgKChrIC0gYSkgLyAoKGMgKyAocSAqICgwIC0gKGIgKiB0KSkuZXhwKSkgXiAoMSAvIG51KSkpCgkJfQoJfQ==",
  function (_a, _k, _b, _nu, _q, _c) {
    return function (_t) {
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
    };
  },
], [
  ["round"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKHNlbGYgLyBvcGVyYW5kKS5yb3VuZCAqIG9wZXJhbmQKCX0=",
  function (_self, _operand) {
    return _asterisk_2(_round_1(_solidus_2(_self, _operand)), _operand);
  },
], [
  ["round"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKyAoc2VsZi5zaWduIC8gMkwpKS50cnVuY2F0ZQoJfQ==",
  function (_self) {
    return _truncate_1(_plusSign_2(_self, _solidus_2(_sign_1(_self), 2n)));
  },
], [
  ["roundDown"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJKHNlbGYgLyBhTnVtYmVyKS5mbG9vciAqIGFOdW1iZXIKCX0=",
  function (_self, _aNumber) {
    return _asterisk_2(_floor_1(_solidus_2(_self, _aNumber)), _aNumber);
  },
], [
  ["roundDown"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mbG9vcgoJfQ==",
  function (_self) {
    return _floor_1(_self);
  },
], [
  ["roundToPrecision"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJbGV0IHNjYWxhciA9IDEwIF4gYU51bWJlcjsKCQkoc2VsZiAqIHNjYWxhcikucm91bmQgLyBzY2FsYXIKCX0=",
  function (_self, _aNumber) {
    let _scalar = _circumflexAccent_2(10n, _aNumber);
    return _solidus_2(_round_1(_asterisk_2(_self, _scalar)), _scalar);
  },
], [
  ["roundTowardsZero"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJKHNlbGYgPCAwKS5pZiB7CgkJCXNlbGYucm91bmRVcChhTnVtYmVyKQoJCX0gewoJCQlzZWxmLnJvdW5kRG93bihhTnVtYmVyKQoJCX0KCX0=",
  function (_self, _aNumber) {
    return _if_3(_lessThanSign_2(_self, 0n), function () {
      return _roundUp_2(_self, _aNumber);
    }, function () {
      return _roundDown_2(_self, _aNumber);
    });
  },
], [
  ["roundTowardsZero"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yb3VuZFRvd2FyZHNaZXJvKDEpCgl9",
  function (_self) {
    return _roundTowardsZero_2(_self, 1n);
  },
], [
  ["roundUp"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJKHNlbGYgLyBhTnVtYmVyKS5jZWlsaW5nICogYU51bWJlcgoJfQ==",
  function (_self, _aNumber) {
    return _asterisk_2(_ceiling_1(_solidus_2(_self, _aNumber)), _aNumber);
  },
], [
  ["roundUp"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZWlsaW5nCgl9",
  function (_self) {
    return _ceiling_1(_self);
  },
], [
  ["roundedPercentageAllocation"],
  ["total", "proportions", "multiple"],
  "eyA6dG90YWwgOnByb3BvcnRpb25zIDptdWx0aXBsZSB8CgkJbGV0IHNjYWxlZERhdGEgPSAocHJvcG9ydGlvbnMgLyBwcm9wb3J0aW9ucy5zdW0pICogdG90YWw7CgkJbGV0IHJvdW5kZWREYXRhID0gc2NhbGVkRGF0YS5yb3VuZChtdWx0aXBsZSk7CgkJbGV0IHJvdW5kaW5nRXJyb3IgPSB0b3RhbCAtIHJvdW5kZWREYXRhLnN1bTsKCQlyb3VuZGluZ0Vycm9yLmlzWmVyby5pZkZhbHNlIHsKCQkJbGV0IG1heEl0ZW0gPSByb3VuZGVkRGF0YS5tYXg7CgkJCWxldCBtYXhJbmRleCA9IHJvdW5kZWREYXRhLmluZGV4T2YobWF4SXRlbSk7CgkJCXJvdW5kZWREYXRhW21heEluZGV4XSA6PSBtYXhJdGVtICsgcm91bmRpbmdFcnJvcgoJCX07CgkJcm91bmRlZERhdGEKCX0=",
  function (_total, _proportions, _multiple) {
    let _scaledData = _asterisk_2(
      _solidus_2(_proportions, _sum_1(_proportions)),
      _total,
    );
    let _roundedData = _round_2(_scaledData, _multiple);
    let _roundingError = _hyphenMinus_2(_total, _sum_1(_roundedData));
    _ifFalse_2(_isZero_1(_roundingError), function () {
      let _maxItem = _max_1(_roundedData);
      let _maxIndex = _indexOf_2(_roundedData, _maxItem);
      return _putInPlace_3(
        _roundedData,
        _maxIndex,
        _plusSign_2(_maxItem, _roundingError),
      );
    });
    return _roundedData;
  },
], [
  ["scaleNegative"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5pc05lZ2F0aXZlLmlmIHsKCQkJc2VsZiAqIG9wZXJhbmQKCQl9IHsKCQkJc2VsZgoJCX0KCX0=",
  function (_self, _operand) {
    return _if_3(_isNegative_1(_self), function () {
      return _asterisk_2(_self, _operand);
    }, function () {
      return _self;
    });
  },
], [
  ["scalePositive"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5pc1Bvc2l0aXZlLmlmIHsKCQkJc2VsZiAqIG9wZXJhbmQKCQl9IHsKCQkJc2VsZgoJCX0KCX0=",
  function (_self, _operand) {
    return _if_3(_isPositive_1(_self), function () {
      return _asterisk_2(_self, _operand);
    }, function () {
      return _self;
    });
  },
], [
  ["schlickBiasFunction"],
  ["b", "x"],
  "eyA6YiA6eCB8CgkJbGV0IGYvMSA9IGIuc2NobGlja0JpYXNGdW5jdGlvbjsKCQlmKHgpCgl9",
  function (_b, _x) {
    let _f_1 = _schlickBiasFunction_1(_b);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_x);
  },
], [
  ["schlickBiasFunction"],
  ["b"],
  "eyA6YiB8CgkJbGV0IHAgPSAoMSAvIGIpIC0gMjsKCQl7IDp4IHwKCQkJeCAvICgocCAqICgxIC0geCkpICsgMSkKCQl9Cgl9",
  function (_b) {
    let _p = _hyphenMinus_2(_solidus_2(1n, _b), 2n);
    return function (_x) {
      return _solidus_2(
        _x,
        _plusSign_2(_asterisk_2(_p, _hyphenMinus_2(1n, _x)), 1n),
      );
    };
  },
], [
  ["schlickGainFunction"],
  ["g", "x"],
  "eyA6ZyA6eCB8CgkJbGV0IGYvMSA9IGcuc2NobGlja0dhaW5GdW5jdGlvbjsKCQlmKHgpCgl9",
  function (_g, _x) {
    let _f_1 = _schlickGainFunction_1(_g);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_x);
  },
], [
  ["schlickGainFunction"],
  ["g"],
  "eyA6ZyB8CgkJbGV0IHAgPSAoMSAvIGcpIC0gMjsKCQl7IDp4IHwKCQkJbGV0IHEgPSAxIC0gKDIgKiB4KTsKCQkJKHggPCAwLjUpLmlmIHsKCQkJCXggLyAoKHAgKiBxKSArIDEpCgkJCX0gewoJCQkJKChwICogcSkgLSB4KSAvICgocCAqIHEpIC0gMSkKCQkJfQoJCX0KCX0=",
  function (_g) {
    let _p = _hyphenMinus_2(_solidus_2(1n, _g), 2n);
    return function (_x) {
      let _q = _hyphenMinus_2(1n, _asterisk_2(2n, _x));
      return _if_3(_lessThanSign_2(_x, 0.5), function () {
        return _solidus_2(_x, _plusSign_2(_asterisk_2(_p, _q), 1n));
      }, function () {
        return _solidus_2(
          _hyphenMinus_2(_asterisk_2(_p, _q), _x),
          _hyphenMinus_2(_asterisk_2(_p, _q), 1n),
        );
      });
    };
  },
], [
  ["sign"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJYU51bWJlci5jb3B5U2lnbihzZWxmKQoJfQ==",
  function (_self, _aNumber) {
    return _copySign_2(_aNumber, _self);
  },
], [
  ["sign"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPiBzZWxmLnplcm8pLmlmIHsKCQkJc2VsZi5vbmUKCQl9IHsKCQkJKHNlbGYgPCBzZWxmLnplcm8pLmlmIHsKCQkJCXNlbGYub25lLm5lZ2F0ZQoJCQl9IHsKCQkJCXNlbGYuemVybwoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _if_3(_greaterThanSign_2(_self, _zero_1(_self)), function () {
      return _one_1(_self);
    }, function () {
      return _if_3(_lessThanSign_2(_self, _zero_1(_self)), function () {
        return _negate_1(_one_1(_self));
      }, function () {
        return _zero_1(_self);
      });
    });
  },
], [
  ["signBit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc05lZ2F0aXZlWmVybyB8IHsKCQkJc2VsZiA8IDAKCQl9Cgl9",
  function (_self) {
    return _verticalLine_2(_isNegativeZero_1(_self), function () {
      return _lessThanSign_2(_self, 0n);
    });
  },
], [
  ["signedPower", "circumflexAccentAsterisk"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5pc05lZ2F0aXZlLmlmIHsKCQkJKHNlbGYubmVnYXRlIF4gYU51bWJlcikubmVnYXRlCgkJfSB7CgkJCXNlbGYgXiBhTnVtYmVyCgkJfQoJfQ==",
  function (_self, _aNumber) {
    return _if_3(_isNegative_1(_self), function () {
      return _negate_1(_circumflexAccent_2(_negate_1(_self), _aNumber));
    }, function () {
      return _circumflexAccent_2(_self, _aNumber);
    });
  },
], [
  ["signedSqrt"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc05lZ2F0aXZlLmlmIHsKCQkJc2VsZi5uZWdhdGUuc3FydC5uZWdhdGUKCQl9IHsKCQkJc2VsZi5zcXJ0CgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isNegative_1(_self), function () {
      return _negate_1(_sqrt_1(_negate_1(_self)));
    }, function () {
      return _sqrt_1(_self);
    });
  },
], [
  ["softClip"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYWJzIDw9IDAuNSkuaWYgewoJCQlzZWxmCgkJfSB7CgkJCShzZWxmLmFicyAtIDAuMjUpIC8gc2VsZgoJCX0KCX0=",
  function (_self) {
    return _if_3(_lessThanSignEqualsSign_2(_abs_1(_self), 0.5), function () {
      return _self;
    }, function () {
      return _solidus_2(_hyphenMinus_2(_abs_1(_self), 0.25), _self);
    });
  },
], [["softPlus"], ["x"], "eyA6eCB8CgkJKDEgKyB4LmV4cCkubG9nCgl9", function (_x) {
  return _log_1(_plusSign_2(1n, _exp_1(_x)));
}], [
  ["softSign"],
  ["x"],
  "eyA6eCB8CgkJeCAvICgxICsgeC5hYnMpCgl9",
  function (_x) {
    return _solidus_2(_x, _plusSign_2(1n, _abs_1(_x)));
  },
], [
  ["square"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIHNlbGYKCX0=",
  function (_self) {
    return _asterisk_2(_self, _self);
  },
], [
  ["stope"],
  ["x", "p", "y"],
  "eyA6eCA6cCA6eSB8CgkJKHggKyAocCAqIChbMUwgLi4geV0gLSAxTCkpKS5yZWR1Y2UodGltZXMvMikKCX0=",
  function (_x, _p, _y) {
    return _reduce_2(
      _plusSign_2(
        _x,
        _asterisk_2(_p, _hyphenMinus_2(_listRange_2(1n, _y), 1n)),
      ),
      _times_2,
    );
  },
], [
  ["strictlyPositive"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA+IDBMCgl9",
  function (_self) {
    return _greaterThanSign_2(_self, 0n);
  },
], [
  ["swishFunction"],
  ["beta"],
  "eyA6YmV0YSB8CgkJeyA6eCB8CgkJCXggLyAoMS4wICsgKGJldGEubmVnYXRlICogeCkuZXhwKQoJCX0KCX0=",
  function (_beta) {
    return function (_x) {
      return _solidus_2(
        _x,
        _plusSign_2(1.0, _exp_1(_asterisk_2(_negate_1(_beta), _x))),
      );
    };
  },
], [
  ["timesPlus", "asteriskPlusSign"],
  ["i", "j", "k"],
  "eyA6aSA6aiA6ayB8CgkJKGkgKiBqKSArIGsKCX0=",
  function (_i, _j, _k) {
    return _plusSign_2(_asterisk_2(_i, _j), _k);
  },
], [
  ["toByDo"],
  ["self", "stop", "step", "aFunction/1"],
  "eyA6c2VsZiA6c3RvcCA6c3RlcCA6YUZ1bmN0aW9uLzEgfAoJCXN0ZXAuaXNaZXJvLmlmIHsKCQkJJ0BOdW1iZXI+PnRvQnlEbzogc3RlcCBtdXN0IGJlIG5vbi16ZXJvJy5lcnJvcgoJCX0gewoJCQlsZXQgbmV4dFZhbHVlID0gc2VsZjsKCQkJKHN0ZXAgPCAwKS5pZiB7CgkJCQl7CgkJCQkJc3RvcCA8PSBuZXh0VmFsdWUKCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQlhRnVuY3Rpb24obmV4dFZhbHVlKTsKCQkJCQluZXh0VmFsdWUgOj0gbmV4dFZhbHVlICsgc3RlcAoJCQkJfQoJCQl9IHsKCQkJCXsKCQkJCQlzdG9wID49IG5leHRWYWx1ZQoJCQkJfS53aGlsZVRydWUgewoJCQkJCWFGdW5jdGlvbihuZXh0VmFsdWUpOwoJCQkJCW5leHRWYWx1ZSA6PSBuZXh0VmFsdWUgKyBzdGVwCgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_self, _stop, _step, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _stop, _step, _aFunction_1",
    );

    return _if_3(_isZero_1(_step), function () {
      return _error_1("@Number>>toByDo: step must be non-zero");
    }, function () {
      let _nextValue = _self;
      return _if_3(_lessThanSign_2(_step, 0n), function () {
        return _whileTrue_2(function () {
          return _lessThanSignEqualsSign_2(_stop, _nextValue);
        }, function () {
          _aFunction_1(_nextValue);
          return _nextValue = _plusSign_2(_nextValue, _step);
        });
      }, function () {
        return _whileTrue_2(function () {
          return _greaterThanSignEqualsSign_2(_stop, _nextValue);
        }, function () {
          _aFunction_1(_nextValue);
          return _nextValue = _plusSign_2(_nextValue, _step);
        });
      });
    });
  },
], [
  ["toDo"],
  ["self", "end", "aFunction/1"],
  "eyA6c2VsZiA6ZW5kIDphRnVuY3Rpb24vMSB8CgkJbGV0IGluZGV4ID0gc2VsZjsKCQl7CgkJCWluZGV4IDw9IGVuZAoJCX0ud2hpbGVUcnVlIHsKCQkJYUZ1bmN0aW9uKGluZGV4KTsKCQkJaW5kZXggOj0gaW5kZXggKyAxTAoJCX0KCX0=",
  function (_self, _end, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _end, _aFunction_1",
    );

    let _index = _self;
    return _whileTrue_2(function () {
      return _lessThanSignEqualsSign_2(_index, _end);
    }, function () {
      _aFunction_1(_index);
      return _index = _plusSign_2(_index, 1n);
    });
  },
], [
  ["toDoWithBreak"],
  ["self", "end", "aFunction/2"],
  "eyA6c2VsZiA6ZW5kIDphRnVuY3Rpb24vMiB8CgkJbGV0IGluZGV4ID0gc2VsZjsKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJbGV0IGJyZWFrID0geyByZXR1cm4obmlsKSB9OwoJCQl7CgkJCQlpbmRleCA8PSBlbmQKCQkJfS53aGlsZVRydWUgewoJCQkJYUZ1bmN0aW9uKGluZGV4LCBicmVhay8wKTsKCQkJCWluZGV4IDo9IGluZGV4ICsgMUwKCQkJfQoJCX07CgkJc2VsZgoJfQ==",
  function (_self, _end, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _end, _aFunction_2",
    );

    let _index = _self;
    _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      let _break_0 = function () {
        return _return_1(null);
      };
      sl.splArityCheck(
        _break_0,
        0,
        "Initializer: _break_0",
      );
      return _whileTrue_2(function () {
        return _lessThanSignEqualsSign_2(_index, _end);
      }, function () {
        _aFunction_2(_index, _break_0);
        return _index = _plusSign_2(_index, 1n);
      });
    });
    return _self;
  },
], [
  ["truncate"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5xdW90aWVudChhTnVtYmVyKSAqIGFOdW1iZXIKCX0=",
  function (_self, _aNumber) {
    return _asterisk_2(_quotient_2(_self, _aNumber), _aNumber);
  },
], [["twice"], ["self"], "eyA6c2VsZiB8CgkJc2VsZiAqIDIKCX0=", function (_self) {
  return _asterisk_2(_self, 2n);
}], [
  ["unitBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuYWJzIDw9IDAuNSkuYm9vbGUKCX0=",
  function (_self) {
    return _boole_1(_lessThanSignEqualsSign_2(_abs_1(_self), 0.5));
  },
], [
  ["unitStep"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPiAwKS5ib29sZQoJfQ==",
  function (_self) {
    return _boole_1(_greaterThanSign_2(_self, 0n));
  },
], [
  ["unitTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oLTEsIDApLmlmIHsKCQkJc2VsZiArIDEKCQl9IHsKCQkJc2VsZi5pc0JldHdlZW4oMCwgMSkuaWYgewoJCQkJMSAtIHNlbGYKCQkJfSB7CgkJCQkwCgkJCX0KCQl9Cgl9",
  function (_self) {
    return _if_3(_isBetween_3(_self, -1n, 0n), function () {
      return _plusSign_2(_self, 1n);
    }, function () {
      return _if_3(_isBetween_3(_self, 0n, 1n), function () {
        return _hyphenMinus_2(1n, _self);
      }, function () {
        return 0n;
      });
    });
  },
], [
  ["unitVector"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IGFuc3dlciA9IExpc3QobiwgMCk7CgkJYW5zd2VyW2tdIDo9IDE7CgkJYW5zd2VyCgl9",
  function (_n, _k) {
    let _answer = _List_2(_n, 0n);
    _putInPlace_3(_answer, _k, 1n);
    return _answer;
  },
], [
  ["unitaryDivisorSigma"],
  ["k", "n"],
  "eyA6ayA6biB8CgkJKG4gPSAxKS5pZiB7CgkJCTEKCQl9IHsKCQkJbGV0IGEgPSBuLmZhY3RvckludGVnZXI7CgkJCWxldCBiID0gYS5jb2xsZWN0IHsgOnggfAoJCQkJeFsxXSBeIHhbMl0KCQkJfTsKCQkJbGV0IGMgPSBiIF4gazsKCQkJbGV0IGQgPSAxICsgYzsKCQkJZC5wcm9kdWN0CgkJfQoJfQ==",
  function (_k, _n) {
    return _if_3(_equalsSign_2(_n, 1n), function () {
      return 1n;
    }, function () {
      let _a = _factorInteger_1(_n);
      let _b = _collect_2(_a, function (_x) {
        return _circumflexAccent_2(_at_2(_x, 1n), _at_2(_x, 2n));
      });
      let _c = _circumflexAccent_2(_b, _k);
      let _d = _plusSign_2(1n, _c);
      return _product_1(_d);
    });
  },
], [
  ["unitize"],
  ["self", "dx"],
  "eyA6c2VsZiA6ZHggfAoJCShzZWxmLmFicyA8IGR4KS5pZiB7CgkJCXNlbGYuemVybwoJCX0gewoJCQlzZWxmLm9uZQoJCX0KCX0=",
  function (_self, _dx) {
    return _if_3(_lessThanSign_2(_abs_1(_self), _dx), function () {
      return _zero_1(_self);
    }, function () {
      return _one_1(_self);
    });
  },
], [
  ["unitize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlzZWxmLnplcm8KCQl9IHsKCQkJc2VsZi5vbmUKCQl9Cgl9",
  function (_self) {
    return _if_3(_isZero_1(_self), function () {
      return _zero_1(_self);
    }, function () {
      return _one_1(_self);
    });
  },
], [
  ["upOrDownToDo"],
  ["self", "end", "aFunction/1"],
  "eyA6c2VsZiA6ZW5kIDphRnVuY3Rpb24vMSB8CgkJbGV0IHN0ZXAgPSAoZW5kIDwgc2VsZikuaWYgeyAtMSB9IHsgMSB9OwoJCXNlbGYudG9CeURvKGVuZCwgc3RlcCwgYUZ1bmN0aW9uLzEpCgl9",
  function (_self, _end, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _end, _aFunction_1",
    );

    let _step = _if_3(_lessThanSign_2(_end, _self), function () {
      return -1n;
    }, function () {
      return 1n;
    });
    return _toByDo_4(_self, _end, _step, _aFunction_1);
  },
], [
  ["wrap"],
  ["self", "low", "high"],
  "eyA6c2VsZiA6bG93IDpoaWdoIHwKCQlsZXQgcmFuZ2UgPSBoaWdoIC0gbG93OwoJCXsgc2VsZiA8IGxvdyB9LndoaWxlVHJ1ZSB7IHNlbGYgOj0gc2VsZiArIHJhbmdlIH07CgkJeyBzZWxmID4gaGlnaCB9LndoaWxlVHJ1ZSB7IHNlbGYgOj0gc2VsZiAtIHJhbmdlIH07CgkJc2VsZgoJfQ==",
  function (_self, _low, _high) {
    let _range = _hyphenMinus_2(_high, _low);
    _whileTrue_2(function () {
      return _lessThanSign_2(_self, _low);
    }, function () {
      return _self = _plusSign_2(_self, _range);
    });
    _whileTrue_2(function () {
      return _greaterThanSign_2(_self, _high);
    }, function () {
      return _self = _hyphenMinus_2(_self, _range);
    });
    return _self;
  },
], [
  ["wrap"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53cmFwKC0xLjAsIDEuMCkKCX0=",
  function (_self) {
    return _wrap_3(_self, -1.0, 1.0);
  },
], [
  ["wrapExclusive"],
  ["self", "low", "high"],
  "eyA6c2VsZiA6bG93IDpoaWdoIHwKCQlsZXQgcmFuZ2UgPSBoaWdoIC0gbG93OwoJCWxldCB6ID0gKHNlbGYgLSBsb3cpICUgcmFuZ2U7CgkJbG93ICsgegoJfQ==",
  function (_self, _low, _high) {
    let _range = _hyphenMinus_2(_high, _low);
    let _z = _percentSign_2(_hyphenMinus_2(_self, _low), _range);
    return _plusSign_2(_low, _z);
  },
], [["zero"], ["self"], "eyA6c2VsZiB8CgkJMEwKCX0=", function (_self) {
  return 0n;
}]]);
_declareMethodList_3(["@Object"], "Number", [[
  ["isIntegerValuedNumber"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  function (_unused) {
    return false;
  },
], [["isNumber"], ["self"], "eyA6c2VsZiB8CgkJZmFsc2UKCX0=", function (_self) {
  return false;
}], [
  ["isRealValuedNumber"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  function (_unused) {
    return false;
  },
]]);
