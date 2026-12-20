/*  Requires: List Float String  */

_declareType_6(
  "Integer",
  true,
  "Integer",
  [
    "@Object",
    "@Copy",
    "@Store",
    "@Json",
    "@Equal",
    "@Compare",
    "@Binary",
    "@Number",
    "@ImplicitFloat",
  ],
  [],
  null,
);
_declareMethodList_3(["Integer"], "Integer", [[
  ["Float", "F", "integerToFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIpIC0+IEZsb2F0ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gTnVtYmVyKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return Number(p1);
  },
], [
  ["Integer", "L"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["SmallInteger", "integerToSmallInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NtYWxsSW50ZWdlclZhbHVlZE51bWJlci5pZiB7CgkJCUZsb2F0KHNlbGYpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0ludGVnZXI+PlNtYWxsSW50ZWdlcjogbm90IHNtYWxsIGludGVnZXInKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isSmallIntegerValuedNumber_1(_self), function () {
      return _Float_1(_self);
    }, function () {
      return _error_2(_self, "Integer>>SmallInteger: not small integer");
    });
  },
], [
  ["absoluteValue", "abs"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMSA8IDBuID8gLXAxIDogcDE7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1 < 0n ? -p1 : p1;
  },
], [
  ["adaptToNumberAndApply"],
  ["self", "aNumber", "aFunction/2"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihhTnVtYmVyLCBGbG9hdChzZWxmKSkKCX0=",
  function (_self, _aNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aNumber, _aFunction_2",
    );

    return _aFunction_2(_aNumber, _Float_1(_self));
  },
], [
  ["bitAnd"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXIuaWYgewoJCQl1bmNoZWNrZWRCaXRBbmQoc2VsZiwgb3BlcmFuZCkKCQl9IHsKCQkJb3BlcmFuZC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIGJpdEFuZC8yKQoJCX0KCX0=",
  function (_self, _operand) {
    return _if_3(_isInteger_1(_operand), function () {
      return _uncheckedBitAnd_2(_self, _operand);
    }, function () {
      return _adaptToIntegerAndApply_3(_operand, _self, _bitAnd_2);
    });
  },
], [
  ["bitNot"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiB+cDE7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return ~p1;
  },
], [
  ["bitOr"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXIuaWYgewoJCQl1bmNoZWNrZWRCaXRPcihzZWxmLCBvcGVyYW5kKQoJCX0gewoJCQlvcGVyYW5kLmFkYXB0VG9JbnRlZ2VyQW5kQXBwbHkoc2VsZiwgYml0T3IvMikKCQl9Cgl9",
  function (_self, _operand) {
    return _if_3(_isInteger_1(_operand), function () {
      return _uncheckedBitOr_2(_self, _operand);
    }, function () {
      return _adaptToIntegerAndApply_3(_operand, _self, _bitOr_2);
    });
  },
], [
  ["bitShiftLeft", "lessThanSignLessThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXIuaWYgewoJCQl1bmNoZWNrZWRCaXRTaGlmdExlZnQoc2VsZiwgb3BlcmFuZCkKCQl9IHsKCQkJb3BlcmFuZC5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoc2VsZiwgYml0U2hpZnRMZWZ0LzIpCgkJfQoJfQ==",
  function (_self, _operand) {
    return _if_3(_isInteger_1(_operand), function () {
      return _uncheckedBitShiftLeft_2(_self, _operand);
    }, function () {
      return _adaptToNumberAndApply_3(_operand, _self, _bitShiftLeft_2);
    });
  },
], [
  ["bitShiftRight", "greaterThanSignGreaterThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXIuaWYgewoJCQl1bmNoZWNrZWRCaXRTaGlmdFJpZ2h0KHNlbGYsIG9wZXJhbmQpCgkJfSB7CgkJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIGJpdFNoaWZ0UmlnaHQvMikKCQl9Cgl9",
  function (_self, _operand) {
    return _if_3(_isInteger_1(_operand), function () {
      return _uncheckedBitShiftRight_2(_self, _operand);
    }, function () {
      return _adaptToNumberAndApply_3(_operand, _self, _bitShiftRight_2);
    });
  },
], [
  ["bitXor"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXIuaWYgewoJCQl1bmNoZWNrZWRCaXRYb3Ioc2VsZiwgb3BlcmFuZCkKCQl9IHsKCQkJb3BlcmFuZC5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoc2VsZiwgYml0WG9yLzIpCgkJfQoJfQ==",
  function (_self, _operand) {
    return _if_3(_isInteger_1(_operand), function () {
      return _uncheckedBitXor_2(_self, _operand);
    }, function () {
      return _adaptToNumberAndApply_3(_operand, _self, _bitXor_2);
    });
  },
], [["ceiling"], ["self"], "eyA6c2VsZiB8CgkJc2VsZgoJfQ==", function (_self) {
  return _self;
}], [
  ["ceilingQuotient"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJKGIgPCAwTCkuaWZUcnVlIHsKCQkJYSA6PSAtYTsKCQkJYiA6PSAtYgoJCX07CgkJbGV0IHEgPSBhIC8vIGI7CgkJbGV0IHIgPSBhIFxcIGI7CgkJKHIgPiAwTCkuaWYgewoJCQlxICsgMUwKCQl9IHsKCQkJcQoJCX0KCX0=",
  function (_a, _b) {
    _ifTrue_2(_lessThanSign_2(_b, 0n), function () {
      _a = _negate_1(_a);
      return _b = _negate_1(_b);
    });
    let _q = _solidusSolidus_2(_a, _b);
    let _r = _reverseSolidusReverseSolidus_2(_a, _b);
    return _if_3(_greaterThanSign_2(_r, 0n), function () {
      return _plusSign_2(_q, 1n);
    }, function () {
      return _q;
    });
  },
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyU3RyaW5nKDEwKQoJfQ==",
  function (_self) {
    return _integerString_2(_self, 10n);
  },
], [
  ["countLeadingZeroes"],
  ["self", "base", "wordSize"],
  "eyA6c2VsZiA6YmFzZSA6d29yZFNpemUgfAoJCXNlbGYuaW50ZWdlckRpZ2l0cyhiYXNlLCB3b3JkU2l6ZSkudGFrZVdoaWxlKGlzWmVyby8xKS5zaXplCgl9",
  function (_self, _base, _wordSize) {
    return _size_1(
      _takeWhile_2(_integerDigits_3(_self, _base, _wordSize), _isZero_1),
    );
  },
], [
  ["decimalPeriod"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkwTAoJfQ==",
  function (_unused) {
    return 0n;
  },
], [["denominator"], ["self"], "eyA6c2VsZiB8CgkJMUwKCX0=", function (_self) {
  return 1n;
}], [
  ["divide", "solidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXIuaWYgewoJCQlGcmFjdGlvbigKCQkJCXNlbGYsCgkJCQlvcGVyYW5kCgkJCSkKCQl9IHsKCQkJb3BlcmFuZC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIGRpdmlkZS8yKQoJCX0KCX0=",
  function (_self, _operand) {
    return _if_3(_isInteger_1(_operand), function () {
      return _Fraction_2(_self, _operand);
    }, function () {
      return _adaptToIntegerAndApply_3(_operand, _self, _divide_2);
    });
  },
], [
  ["encodeInt16"],
  ["self", "littleEndian"],
  "eyA6c2VsZiA6bGl0dGxlRW5kaWFuIHwKCQk8cHJpbWl0aXZlOgkvKiAoSW50ZWdlciwgQm9vbGVhbikgLT4gQnl0ZUFycmF5ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9saXR0bGVFbmRpYW47CgkJcmV0dXJuIHNjLmVuY29kZUludDE2KE51bWJlcihwMSksIHAyKTsKCQk+Cgl9",
  function (_self, _littleEndian) {
    const p1 = _self;
    const p2 = _littleEndian;
    return sc.encodeInt16(Number(p1), p2);
  },
], [
  ["encodeInt32"],
  ["self", "littleEndian"],
  "eyA6c2VsZiA6bGl0dGxlRW5kaWFuIHwKCQk8cHJpbWl0aXZlOgkvKiAoSW50ZWdlciwgQm9vbGVhbikgLT4gQnl0ZUFycmF5ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9saXR0bGVFbmRpYW47CgkJcmV0dXJuIHNjLmVuY29kZUludDMyKE51bWJlcihwMSksIHAyKTsKCQk+Cgl9",
  function (_self, _littleEndian) {
    const p1 = _self;
    const p2 = _littleEndian;
    return sc.encodeInt32(Number(p1), p2);
  },
], [
  ["encodeInt8"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIpIC0+IEJ5dGVBcnJheSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHNjLmVuY29kZUludDgoTnVtYmVyKHAxKSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return sc.encodeInt8(Number(p1));
  },
], [
  ["encodeJson", "integerToJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmNoZWNrZWRFbmNvZGVKc29uCgl9",
  function (_self) {
    return _uncheckedEncodeJson_1(_self);
  },
], [["floor"], ["self"], "eyA6c2VsZiB8CgkJc2VsZgoJfQ==", function (_self) {
  return _self;
}], [
  ["floorLog"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCShzZWxmIDw9IDBMKS5pZiB7CgkJCXNlbGYuZXJyb3IoJ0ludGVnZXI+PmZsb29yTG9nOiBpcyBvbmx5IGRlZmluZWQgZm9yIHggPiAwJywgW3JhZGl4XSkKCQl9IHsKCQkJc2VsZi5udW1iZXJPZkRpZ2l0c0luQmFzZShyYWRpeCkgLSAxTAoJCX0KCX0=",
  function (_self, _radix) {
    return _if_3(_lessThanSignEqualsSign_2(_self, 0n), function () {
      return _error_3(_self, "Integer>>floorLog: is only defined for x > 0", [
        _radix,
      ]);
    }, function () {
      return _hyphenMinus_2(_numberOfDigitsInBase_2(_self, _radix), 1n);
    });
  },
], [
  ["floorQuotient"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbGV0IHEgPSBhIC8vIGI7CgkJbGV0IHIgPSBhIFxcIGI7CgkJKAoJCQlyICE9IDBMICYgewoJCQkJKChyIDwgMEwpICE9IChiIDwgMEwpKQoJCQl9CgkJKS5pZiAgewoJCQlxIC0gMUwKCQl9IHsKCQkJcQoJCX0KCX0=",
  function (_a, _b) {
    let _q = _solidusSolidus_2(_a, _b);
    let _r = _reverseSolidusReverseSolidus_2(_a, _b);
    return _if_3(
      _ampersand_2(_exclamationMarkEqualsSign_2(_r, 0n), function () {
        return (_exclamationMarkEqualsSign_2(
          _lessThanSign_2(_r, 0n),
          _lessThanSign_2(_b, 0n),
        ));
      }),
      function () {
        return _hyphenMinus_2(_q, 1n);
      },
      function () {
        return _q;
      },
    );
  },
], [
  ["harmoniousNumber"],
  ["d", "n"],
  "eyA6ZCA6biB8CgkJbGV0IHggPSAyLjA7CgkJbi50aW1lc1JlcGVhdCB7CgkJCXggOj0gKDEuMCArIHgpIF4gKDEuMCAvIChkICsgMS4wKSkKCQl9OwoJCXgKCX0=",
  function (_d, _n) {
    let _x = 2.0;
    _timesRepeat_2(_n, function () {
      return _x = _circumflexAccent_2(
        _plusSign_2(1.0, _x),
        _solidus_2(1.0, _plusSign_2(_d, 1.0)),
      );
    });
    return _x;
  },
], [
  ["harmoniousNumber"],
  ["d"],
  "eyA6ZCB8CgkJZC5oYXJtb25pb3VzTnVtYmVyKDI1TCkKCX0=",
  function (_d) {
    return _harmoniousNumber_2(_d, 25n);
  },
], [
  ["highBitOfInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCWxldCByZWFsTGVuZ3RoID0gc2VsZi5kaWdpdExlbmd0aDsKCQkJbGV0IGxhc3REaWdpdCA9IHNlbGYuZGlnaXRBdChyZWFsTGVuZ3RoKTsKCQkJewoJCQkJbGFzdERpZ2l0ID0gMEwKCQkJfS53aGlsZVRydWUgewoJCQkJcmVhbExlbmd0aCA6PSByZWFsTGVuZ3RoIC0gMUw7CgkJCQkocmVhbExlbmd0aCA9IDBMKS5pZlRydWUgewoJCQkJCTBMLnJldHVybgoJCQkJfQoJCQl9OwoJCQlsYXN0RGlnaXQuaGlnaEJpdE9mQnl0ZSArICg4TCAqIChyZWFsTGVuZ3RoIC0gMUwpKQoJCX0KCX0=",
  function (_self) {
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      let _realLength = _digitLength_1(_self);
      let _lastDigit = _digitAt_2(_self, _realLength);
      _whileTrue_2(function () {
        return _equalsSign_2(_lastDigit, 0n);
      }, function () {
        _realLength = _hyphenMinus_2(_realLength, 1n);
        return _ifTrue_2(_equalsSign_2(_realLength, 0n), function () {
          return _return_1(0n);
        });
      });
      return _plusSign_2(
        _highBitOfByte_1(_lastDigit),
        _asterisk_2(8n, _hyphenMinus_2(_realLength, 1n)),
      );
    });
  },
], [
  ["integerChop"],
  ["self", "unused"],
  "eyA6c2VsZiA6dW51c2VkIHwKCQlzZWxmCgl9",
  function (_self, _unused) {
    return _self;
  },
], [
  ["integerChop"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["integerDigits"],
  ["self", "base", "numberOfDigits"],
  "eyA6c2VsZiA6YmFzZSA6bnVtYmVyT2ZEaWdpdHMgfAoJCXNlbGYuaW50ZWdlckRpZ2l0c0RpcmVjdEZvcm0oYmFzZSwgbnVtYmVyT2ZEaWdpdHMpCgl9",
  function (_self, _base, _numberOfDigits) {
    return _integerDigitsDirectForm_3(_self, _base, _numberOfDigits);
  },
], [
  ["integerDigits"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXJhZGl4LmlzSW50ZWdlclZhbHVlZE51bWJlci5pZiB7CgkJCXJhZGl4LmlzQmV0d2VlbigyTCwgMzZMKS5pZiB7CgkJCQlzZWxmLmFicy5pbnRlZ2VyU3RyaW5nKHJhZGl4KS5jaGFyYWN0ZXJzLmRpZ2l0VmFsdWUKCQkJfSB7CgkJCQlyYWRpeC5jYXNlT2YoCgkJCQkJWwoJCQkJCQktMkwgLT4geyBzZWxmLm5lZ2FiaW5hcnlFeHBhbnNpb24gfSwKCQkJCQkJMUwgLT4geyBzZWxmLnVuYXJ5RXhwYW5zaW9uIH0KCQkJCQldCgkJCQkpIHsKCQkJCQlpbnRlZ2VyRGlnaXRzRGlyZWN0Rm9ybShzZWxmLCByYWRpeCkKCQkJCX0KCQkJfQoJCX0gewoJCQlyYWRpeC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIGludGVnZXJEaWdpdHMvMikKCQl9Cgl9",
  function (_self, _radix) {
    return _if_3(_isIntegerValuedNumber_1(_radix), function () {
      return _if_3(_isBetween_3(_radix, 2n, 36n), function () {
        return _digitValue_1(
          _characters_1(_integerString_2(_abs_1(_self), _radix)),
        );
      }, function () {
        return _caseOf_3(_radix, [
          _hyphenMinusGreaterThanSign_2(-2n, function () {
            return _negabinaryExpansion_1(_self);
          }),
          _hyphenMinusGreaterThanSign_2(1n, function () {
            return _unaryExpansion_1(_self);
          }),
        ], function () {
          return _integerDigitsDirectForm_2(_self, _radix);
        });
      });
    }, function () {
      return _adaptToIntegerAndApply_3(_radix, _self, _integerDigits_2);
    });
  },
], [
  ["integerDigits"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyRGlnaXRzKDEwTCkKCX0=",
  function (_self) {
    return _integerDigits_2(_self, 10n);
  },
], [
  ["integerDigitsDirectForm"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuaW50ZWdlckRpZ2l0c0RpcmVjdEZvcm1SZXZlcnNlRG8oYmFzZSkgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGRGaXJzdCEoZWFjaCkKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _base) {
    let _answer = [];
    _integerDigitsDirectFormReverseDo_3(_self, _base, function (_each) {
      return _addFirstInPlace_2(_answer, _each);
    });
    return _answer;
  },
], [
  ["integerDigitsDirectForm"],
  ["self", "base", "numDigits"],
  "eyA6c2VsZiA6YmFzZSA6bnVtRGlnaXRzIHwKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi5pbnRlZ2VyRGlnaXRzRGlyZWN0Rm9ybVJldmVyc2VEbyhiYXNlLCBudW1EaWdpdHMpIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkRmlyc3QhKGVhY2gpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _base, _numDigits) {
    let _answer = [];
    _integerDigitsDirectFormReverseDo_4(
      _self,
      _base,
      _numDigits,
      function (_each) {
        return _addFirstInPlace_2(_answer, _each);
      },
    );
    return _answer;
  },
], [
  ["integerDigitsDirectFormReverseDo"],
  ["self", "base", "aFunction/1"],
  "eyA6c2VsZiA6YmFzZSA6YUZ1bmN0aW9uLzEgfAoJCWxldCB4ID0gc2VsZi5hYnM7CgkJewoJCQl4ID4gMEwKCQl9LndoaWxlVHJ1ZSB7CgkJCWFGdW5jdGlvbih4ICUgYmFzZSk7CgkJCXggOj0geCAvLyBiYXNlCgkJfQoJfQ==",
  function (_self, _base, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _base, _aFunction_1",
    );

    let _x = _abs_1(_self);
    return _whileTrue_2(function () {
      return _greaterThanSign_2(_x, 0n);
    }, function () {
      _aFunction_1(_percentSign_2(_x, _base));
      return _x = _solidusSolidus_2(_x, _base);
    });
  },
], [
  ["integerDigitsDirectFormReverseDo"],
  ["self", "base", "numberOfDigits", "aFunction/1"],
  "eyA6c2VsZiA6YmFzZSA6bnVtYmVyT2ZEaWdpdHMgOmFGdW5jdGlvbi8xIHwKCQlsZXQgeCA9IHNlbGYuYWJzOwoJCW51bWJlck9mRGlnaXRzLnRpbWVzUmVwZWF0IHsKCQkJYUZ1bmN0aW9uKHggJSBiYXNlKTsKCQkJeCA6PSB4IC8vIGJhc2UKCQl9Cgl9",
  function (_self, _base, _numberOfDigits, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _base, _numberOfDigits, _aFunction_1",
    );

    let _x = _abs_1(_self);
    return _timesRepeat_2(_numberOfDigits, function () {
      _aFunction_1(_percentSign_2(_x, _base));
      return _x = _solidusSolidus_2(_x, _base);
    });
  },
], [
  ["integerLength"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYuaXNaZXJvLmlmIHsKCQkJMEwKCQl9IHsKCQkJc2VsZi5hYnMuaW50ZWdlclN0cmluZyhyYWRpeCkuc2l6ZQoJCX0KCX0=",
  function (_self, _radix) {
    return _if_3(_isZero_1(_self), function () {
      return 0n;
    }, function () {
      return _size_1(_integerString_2(_abs_1(_self), _radix));
    });
  },
], [
  ["integerLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyTGVuZ3RoKDEwTCkKCX0=",
  function (_self) {
    return _integerLength_2(_self, 10n);
  },
], [
  ["integerLengthDirectForm"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYuaXNaZXJvLmlmIHsKCQkJMEwKCQl9IHsKCQkJbGV0IG4gPSAxTDsKCQkJbGV0IG0gPSBzZWxmLmFiczsKCQkJewoJCQkJbSA+PSAocmFkaXggXiBuKQoJCQl9LndoaWxlVHJ1ZSB7CgkJCQluIDo9IG4gKyAxTAoJCQl9OwoJCQluCgkJfQoJfQ==",
  function (_self, _radix) {
    return _if_3(_isZero_1(_self), function () {
      return 0n;
    }, function () {
      let _n = 1n;
      let _m = _abs_1(_self);
      _whileTrue_2(function () {
        return _greaterThanSignEqualsSign_2(
          _m,
          _circumflexAccent_2(_radix, _n),
        );
      }, function () {
        return _n = _plusSign_2(_n, 1n);
      });
      return _n;
    });
  },
], [
  ["integerSquareRoot", "isqrt"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCS8qIGh0dHBzOi8vZ2l0aHViLmNvbS9BaXNzZS0yNTgvYmlnaW50LWlzcXJ0ICovCgkJaWYgKHAxIDwgMm4pIHsKCQkJcmV0dXJuIHAxOwoJCX0KCQlpZiAocDEgPCAxNm4pIHsKCQkJcmV0dXJuIEJpZ0ludChNYXRoLnNxcnQoTnVtYmVyKHAxKSkgfCAwLjApOwoJCX0KCQlsZXQgeDAsIHgxOwoJCWlmIChwMSA8IDQ1MDM1OTk2MjczNzA0OTZuKSB7CgkJCXgxID0gQmlnSW50KE1hdGguc3FydChOdW1iZXIocDEpKSB8IDAuMCkgLSAzbjsKCQl9IGVsc2UgewoJCQljb25zdCB2bGVuID0gcDEudG9TdHJpbmcoKS5sZW5ndGg7CgkJCWlmICghKHZsZW4gJiAxLjApKSB7CgkJCQl4MSA9IDEwbiAqKiAoQmlnSW50KHZsZW4gLyAyKSk7CgkJCX0gZWxzZSB7CgkJCQl4MSA9IDRuICogMTBuICoqIChCaWdJbnQoKHZsZW4gLyAyKSB8IDApKTsKCQkJfQoJCX0KCQlkbyB7CgkJCXgwID0geDE7CgkJCXgxID0gKChwMSAvIHgwKSArIHgwKSA+PiAxbjsKCQl9IHdoaWxlICgoeDAgIT09IHgxICYmIHgwICE9PSAoeDEgLSAxbikpKTsKCQlyZXR1cm4geDA7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    /* https://github.com/Aisse-258/bigint-isqrt */
    if (p1 < 2n) {
      return p1;
    }
    if (p1 < 16n) {
      return BigInt(Math.sqrt(Number(p1)) | 0.0);
    }
    let x0, x1;
    if (p1 < 4503599627370496n) {
      x1 = BigInt(Math.sqrt(Number(p1)) | 0.0) - 3n;
    } else {
      const vlen = p1.toString().length;
      if (!(vlen & 1.0)) {
        x1 = 10n ** (BigInt(vlen / 2));
      } else {
        x1 = 4n * 10n ** (BigInt((vlen / 2) | 0));
      }
    }
    do {
      x0 = x1;
      x1 = ((p1 / x0) + x0) >> 1n;
    } while ((x0 !== x1 && x0 !== (x1 - 1n)));
    return x0;
  },
], [
  ["integerString"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIsIEludGVnZXIpIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfb3BlcmFuZDsKCQlpZiAoc2wuaXNKc0ludGVnZXIocDIpKSB7CgkJCXJldHVybiBwMS50b1N0cmluZyhOdW1iZXIocDIpKS50b1VwcGVyQ2FzZSgpOwoJCX0KCQk+CgkJb3BlcmFuZC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIGludGVnZXJTdHJpbmcvMikKCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsInteger(p2)) {
      return p1.toString(Number(p2)).toUpperCase();
    }
    return _adaptToIntegerAndApply_3(_operand, _self, _integerString_2);
  },
], [
  ["integerString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyU3RyaW5nKDEwTCkKCX0=",
  function (_self) {
    return _integerString_2(_self, 10n);
  },
], [
  ["isBitwise"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isByte"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oMEwsIDI1NUwpCgl9",
  function (_self) {
    return _isBetween_3(_self, 0n, 255n);
  },
], [
  ["isDyadicRational"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isEqual", "equalsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIsIEludGVnZXIpIC0+IEJvb2xlYW4gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNJbnRlZ2VyKHAyKSkgewoJCQlyZXR1cm4gcDEgPT09IHAyOwoJCX0KCQk+CgkJb3BlcmFuZC5pc051bWJlciAmIHsKCQkJb3BlcmFuZC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIGlzRXF1YWwvMikKCQl9Cgl9",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsInteger(p2)) {
      return p1 === p2;
    }
    return _ampersand_2(_isNumber_1(_operand), function () {
      return _adaptToIntegerAndApply_3(_operand, _self, _isEqual_2);
    });
  },
], [
  ["isEven"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgJSAyTCkgPSAwTAoJfQ==",
  function (_self) {
    return _equalsSign_2(_percentSign_2(_self, 2n), 0n);
  },
], [
  ["isExact"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isFinite"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isImmediate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isInteger", "isIntegerValuedNumber"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isLess", "lessThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIsIEludGVnZXIpIC0+IEJvb2xlYW4gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNJbnRlZ2VyKHAyKSkgewoJCQlyZXR1cm4gcDEgPCBwMjsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb0ludGVnZXJBbmRBcHBseShzZWxmLCBpc0xlc3MvMikKCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsInteger(p2)) {
      return p1 < p2;
    }
    return _adaptToIntegerAndApply_3(_operand, _self, _isLess_2);
  },
], [
  ["isLessOrEqual", "lessThanSignEqualsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIsIEludGVnZXIpIC0+IEJvb2xlYW4gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNJbnRlZ2VyKHAyKSkgewoJCQlyZXR1cm4gcDEgPD0gcDI7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9JbnRlZ2VyQW5kQXBwbHkoc2VsZiwgaXNMZXNzT3JFcXVhbC8yKQoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsInteger(p2)) {
      return p1 <= p2;
    }
    return _adaptToIntegerAndApply_3(_operand, _self, _isLessOrEqual_2);
  },
], [
  ["isLiteral"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isNaN"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  function (_unused) {
    return false;
  },
], [
  ["isNearInteger"],
  ["unusedSelf", "unusedEpsilon"],
  "eyA6dW51c2VkU2VsZiA6dW51c2VkRXBzaWxvbiB8CgkJdHJ1ZQoJfQ==",
  function (_unusedSelf, _unusedEpsilon) {
    return true;
  },
], [
  ["isOdd"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgJSAyTCkgPSAxTAoJfQ==",
  function (_self) {
    return _equalsSign_2(_percentSign_2(_self, 2n), 1n);
  },
], [
  ["isRational"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isRealValuedNumber"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isRepeatingDecimal"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  function (_unused) {
    return false;
  },
], [
  ["isSimilar", "tilde"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJRmxvYXQoc2VsZikgfiBvcGVyYW5kCgl9",
  function (_self, _operand) {
    return _tilde_2(_Float_1(_self), _operand);
  },
], [
  ["isSmallIntegerValuedNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hYnMgPD0gKDJMIF4gNTNMIC0gMUwpCgl9",
  function (_self) {
    return _lessThanSignEqualsSign_2(
      _abs_1(_self),
      _hyphenMinus_2(_circumflexAccent_2(2n, 53n), 1n),
    );
  },
], [
  ["isTerminatingDecimal"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isVeryClose"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZiA9IGFOdW1iZXIKCX0=",
  function (_self, _aNumber) {
    return _equalsSign_2(_self, _aNumber);
  },
], [
  ["modulo", "mod", "percentSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIsIEludGVnZXIpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNJbnRlZ2VyKHAyKSkgewoJCQlyZXR1cm4gKChwMSAlIHAyKSArIHAyKSAlIHAyOwoJCX0KCQk+CgkJb3BlcmFuZC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIG1vZC8yKQoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsInteger(p2)) {
      return ((p1 % p2) + p2) % p2;
    }
    return _adaptToIntegerAndApply_3(_operand, _self, _mod_2);
  },
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIC0xTAoJfQ==",
  function (_self) {
    return _asterisk_2(_self, -1n);
  },
], [
  ["numberOfDigitsInBase"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYuaW50ZWdlckRpZ2l0cyhyYWRpeCkuc2l6ZQoJfQ==",
  function (_self, _radix) {
    return _size_1(_integerDigits_2(_self, _radix));
  },
], [["numerator"], ["self"], "eyA6c2VsZiB8CgkJc2VsZgoJfQ==", function (_self) {
  return _self;
}], [["one"], ["unused"], "eyA6dW51c2VkIHwKCQkxTAoJfQ==", function (_unused) {
  return 1n;
}], [
  ["plus", "plusSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIsIEludGVnZXIpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNJbnRlZ2VyKHAyKSkgewoJCQlyZXR1cm4gcDEgKyBwMjsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb0ludGVnZXJBbmRBcHBseShzZWxmLCBwbHVzLzIpCgl9",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsInteger(p2)) {
      return p1 + p2;
    }
    return _adaptToIntegerAndApply_3(_operand, _self, _plus_2);
  },
], [
  ["power", "circumflexAccent"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXIuaWYgewoJCQlzZWxmLnJhaXNlZFRvSW50ZWdlcihvcGVyYW5kKQoJCX0gewoJCQlvcGVyYW5kLmFkYXB0VG9JbnRlZ2VyQW5kQXBwbHkoc2VsZiwgcG93ZXIvMikKCQl9Cgl9",
  function (_self, _operand) {
    return _if_3(_isInteger_1(_operand), function () {
      return _raisedToInteger_2(_self, _operand);
    }, function () {
      return _adaptToIntegerAndApply_3(_operand, _self, _power_2);
    });
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZwoJfQ==",
  function (_self) {
    return _storeString_1(_self);
  },
], [
  ["quotient", "truncateQuotient", "solidusSolidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIsIEludGVnZXIpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNJbnRlZ2VyKHAyKSkgewoJCQlyZXR1cm4gcDEgLyBwMjsKCQl9OwoJCT4KCQlvcGVyYW5kLmFkYXB0VG9JbnRlZ2VyQW5kQXBwbHkoc2VsZiwgcXVvdGllbnQvMikKCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsInteger(p2)) {
      return p1 / p2;
    }
    return _adaptToIntegerAndApply_3(_operand, _self, _quotient_2);
  },
], [
  ["radixString"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXJhZGl4U3RyaW5nKAoJCQlTbWFsbEludGVnZXIoc2VsZiksCgkJCVNtYWxsSW50ZWdlcihyYWRpeCkKCQkpCgl9",
  function (_self, _radix) {
    return _radixString_2(_SmallInteger_1(_self), _SmallInteger_1(_radix));
  },
], [
  ["raisedToInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc05lZ2F0aXZlLmlmIHsKCQkJMUwgLyBzZWxmLnJhaXNlZFRvUG9zaXRpdmVJbnRlZ2VyKC1vcGVyYW5kKQoJCX0gewoJCQlzZWxmLnJhaXNlZFRvUG9zaXRpdmVJbnRlZ2VyKG9wZXJhbmQpCgkJfQoJfQ==",
  function (_self, _operand) {
    return _if_3(_isNegative_1(_operand), function () {
      return _solidus_2(
        1n,
        _raisedToPositiveInteger_2(_self, _negate_1(_operand)),
      );
    }, function () {
      return _raisedToPositiveInteger_2(_self, _operand);
    });
  },
], [
  ["raisedToPositiveInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIsIEludGVnZXIpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNJbnRlZ2VyKHAyKSkgewoJCQlyZXR1cm4gcDEgKiogcDI7CgkJfTsKCQk+CgkJc2VsZi5lcnJvcigncmFpc2VkVG9Qb3NpdGl2ZUludGVnZXI6IG5vdCBpbnRlZ2VyJywgW29wZXJhbmRdKQoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsInteger(p2)) {
      return p1 ** p2;
    }
    return _error_3(_self, "raisedToPositiveInteger: not integer", [_operand]);
  },
], [
  ["remainder", "reverseSolidusReverseSolidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIsIEludGVnZXIpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNJbnRlZ2VyKHAyKSkgewoJCQlyZXR1cm4gcDEgJSBwMjsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb0ludGVnZXJBbmRBcHBseShzZWxmLCByZW1haW5kZXIvMikKCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsInteger(p2)) {
      return p1 % p2;
    }
    return _adaptToIntegerAndApply_3(_operand, _self, _remainder_2);
  },
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["signedInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIsIEludGVnZXIpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNJbnRlZ2VyKHAyKSkgewoJCQlyZXR1cm4gQmlnSW50LmFzSW50TihOdW1iZXIocDIpLCBwMSk7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9JbnRlZ2VyQW5kQXBwbHkoc2VsZiwgc2lnbmVkSW50ZWdlci8xKQoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsInteger(p2)) {
      return BigInt.asIntN(Number(p2), p1);
    }
    return _adaptToIntegerAndApply_3(_operand, _self, _signedInteger_1);
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0xpdGVyYWwKCX0=",
  function (_self) {
    return _storeStringLiteral_1(_self);
  },
], [
  ["storeStringLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyU3RyaW5nKDEwKSArKyAnTCcKCX0=",
  function (_self) {
    return _plusSignPlusSign_2(_integerString_2(_self, 10n), "L");
  },
], [
  ["subtract", "hyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIsIEludGVnZXIpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNJbnRlZ2VyKHAyKSkgewoJCQlyZXR1cm4gcDEgLSBwMjsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb0ludGVnZXJBbmRBcHBseShzZWxmLCBzdWJ0cmFjdC8yKQoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsInteger(p2)) {
      return p1 - p2;
    }
    return _adaptToIntegerAndApply_3(_operand, _self, _subtract_2);
  },
], [
  ["times", "asterisk"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIsIEludGVnZXIpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNJbnRlZ2VyKHAyKSkgewoJCQlyZXR1cm4gcDEgKiBwMjsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb0ludGVnZXJBbmRBcHBseShzZWxmLCB0aW1lcy8yKQoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsInteger(p2)) {
      return p1 * p2;
    }
    return _adaptToIntegerAndApply_3(_operand, _self, _times_2);
  },
], [
  ["truncate", "integerPart"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["uncheckedBitAnd"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJcmV0dXJuIHAxICYgcDI7CgkJPgoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return p1 & p2;
  },
], [
  ["uncheckedBitOr"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJcmV0dXJuIHAxIHwgcDI7CgkJPgoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return p1 | p2;
  },
], [
  ["uncheckedBitShiftLeft"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJcmV0dXJuIHAxIDw8IHAyOwoJCT4KCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return p1 << p2;
  },
], [
  ["uncheckedBitShiftRight"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJcmV0dXJuIHAxID4+IHAyOwoJCT4KCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return p1 >> p2;
  },
], [
  ["uncheckedBitXor"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJcmV0dXJuIHAxIF4gcDI7CgkJPgoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return p1 ^ p2;
  },
], [
  ["unsignedInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIsIEludGVnZXIpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNJbnRlZ2VyKHAyKSkgewoJCQlyZXR1cm4gQmlnSW50LmFzVWludE4oTnVtYmVyKHAyKSwgcDEpOwoJCX0KCQk+CgkJb3BlcmFuZC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIHVuc2lnbmVkSW50ZWdlci8xKQoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsInteger(p2)) {
      return BigInt.asUintN(Number(p2), p1);
    }
    return _adaptToIntegerAndApply_3(_operand, _self, _unsignedInteger_1);
  },
], [["zero"], ["unused"], "eyA6dW51c2VkIHwKCQkwTAoJfQ==", function (_unused) {
  return 0n;
}]]);
_declareMethodList_3(["Float"], "Integer", [[
  ["Integer", "L", "floatToInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0Zpbml0ZS5pZiB7CgkJCXNlbGYuaXNTbWFsbEludGVnZXIuaWYgewoJCQkJc2VsZi51bmNoZWNrZWRGbG9hdFRvSW50ZWdlcgoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ2Zsb2F0VG9JbnRlZ2VyOiBub3QgU21hbGxJbnRlZ2VyJykKCQkJfQoJCX0gewoJCQlzZWxmCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isFinite_1(_self), function () {
      return _if_3(_isSmallInteger_1(_self), function () {
        return _uncheckedFloatToInteger_1(_self);
      }, function () {
        return _error_2(_self, "floatToInteger: not SmallInteger");
      });
    }, function () {
      return _self;
    });
  },
], [
  ["uncheckedFloatToInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBJbnRlZ2VyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gQmlnSW50KHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return BigInt(p1);
  },
]]);
_declareMethodList_3(["String"], "Integer", [[
  ["parseDecimalInteger"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlzZWxmLmlzRGVjaW1hbEludGVnZXJTdHJpbmcuaWYgewoJCQlzZWxmLnVuY2hlY2tlZFBhcnNlRGVjaW1hbEludGVnZXIKCQl9IHsKCQkJZWxzZUNsYXVzZSgpCgkJfQoJfQ==",
  function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    );

    return _if_3(_isDecimalIntegerString_1(_self), function () {
      return _uncheckedParseDecimalInteger_1(_self);
    }, function () {
      return _elseClause_0();
    });
  },
], [
  ["parseDecimalInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZURlY2ltYWxJbnRlZ2VyIHsKCQkJc2VsZi5lcnJvcigncGFyc2VEZWNpbWFsSW50ZWdlcjogaW52YWxpZCBpbnB1dCcpCgkJfQoJfQ==",
  function (_self) {
    return _parseDecimalInteger_2(_self, function () {
      return _error_2(_self, "parseDecimalInteger: invalid input");
    });
  },
], [
  ["parseInteger"],
  ["self", "radix", "elseClause/0"],
  "eyA6c2VsZiA6cmFkaXggOmVsc2VDbGF1c2UvMCB8CgkJKHJhZGl4ID0gMTBMKS5pZiB7CgkJCXNlbGYucGFyc2VEZWNpbWFsSW50ZWdlcihlbHNlQ2xhdXNlLzApCgkJfSB7CgkJCWxldCBhbnN3ZXIgPSBzZWxmLnBhcnNlU21hbGxJbnRlZ2VyKHJhZGl4KSB7CgkJCQluaWwKCQkJfTsKCQkJYW5zd2VyLmlmTmlsIHsKCQkJCWVsc2VDbGF1c2UoKQoJCQl9IHsKCQkJCUludGVnZXIoYW5zd2VyKQoJCQl9CgkJfQoJfQ==",
  function (_self, _radix, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _radix, _elseClause_0",
    );

    return _if_3(_equalsSign_2(_radix, 10n), function () {
      return _parseDecimalInteger_2(_self, _elseClause_0);
    }, function () {
      let _answer = _parseSmallInteger_3(_self, _radix, function () {
        return null;
      });
      return _ifNil_3(_answer, function () {
        return _elseClause_0();
      }, function () {
        return _Integer_1(_answer);
      });
    });
  },
], [
  ["parseInteger"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYucGFyc2VJbnRlZ2VyKHJhZGl4KSB7CgkJCXNlbGYuZXJyb3IoJ3BhcnNlSW50ZWdlcjogaW52YWxpZCBpbnB1dCcsIFtyYWRpeF0pCgkJfQoJfQ==",
  function (_self, _radix) {
    return _parseInteger_3(_self, _radix, function () {
      return _error_3(_self, "parseInteger: invalid input", [_radix]);
    });
  },
], [
  ["parseInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZUludGVnZXIoMTBMKQoJfQ==",
  function (_self) {
    return _parseInteger_2(_self, 10n);
  },
], [
  ["parseIntegerLiteral"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlsZXQgbGFzdExldHRlciA9IHNlbGYubGFzdDsKCQkoCgkJCWxhc3RMZXR0ZXIgPSAnTCcgfCB7CgkJCQlsYXN0TGV0dGVyID0gJ2wnCgkJCX0KCQkpLmlmIHsKCQkJc2VsZi5hbGxCdXRMYXN0LnBhcnNlRGVjaW1hbEludGVnZXIoZWxzZUNsYXVzZS8wKQoJCX0gewoJCQllbHNlQ2xhdXNlKCkKCQl9Cgl9",
  function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    );

    let _lastLetter = _last_1(_self);
    return _if_3(
      _verticalLine_2(_equalsSign_2(_lastLetter, "L"), function () {
        return _equalsSign_2(_lastLetter, "l");
      }),
      function () {
        return _parseDecimalInteger_2(_allButLast_1(_self), _elseClause_0);
      },
      function () {
        return _elseClause_0();
      },
    );
  },
], [
  ["parseIntegerLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZUludGVnZXJMaXRlcmFsIHsKCQkJc2VsZi5lcnJvcigncGFyc2VJbnRlZ2VyTGl0ZXJhbDogaW52YWxpZCBpbnB1dCcpCgkJfQoJfQ==",
  function (_self) {
    return _parseIntegerLiteral_2(_self, function () {
      return _error_2(_self, "parseIntegerLiteral: invalid input");
    });
  },
], [
  ["uncheckedParseDecimalInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gSW50ZWdlciAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIEJpZ0ludChwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return BigInt(p1);
  },
]]);
_declareMethodList_3(["List"], "Integer", [[
  ["Integer", "L"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KEludGVnZXIvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _Integer_1);
  },
]]);
