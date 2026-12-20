/*  Requires: RegularExpression String  */

_declareType_6(
  "Float",
  true,
  "Float",
  [
    "@Object",
    "@Copy",
    "@Store",
    "@Json",
    "@Equal",
    "@Compare",
    "@Number",
    "@Binary",
    "@ImplicitInteger",
  ],
  [],
  null,
);
_declareMethodList_3(["Float"], "Float", [[
  ["Float", "F"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["SmallInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NtYWxsSW50ZWdlci5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJc2VsZi5lcnJvcignRmxvYXQ+PlNtYWxsSW50ZWdlcjogbm90IGludGVnZXInKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isSmallInteger_1(_self), function () {
      return _self;
    }, function () {
      return _error_2(_self, "Float>>SmallInteger: not integer");
    });
  },
], [
  ["absoluteValue", "abs"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGguYWJzKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return Math.abs(p1);
  },
], [
  ["adaptToFractionAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihGbG9hdChvcGVyYW5kKSwgc2VsZikKCX0=",
  function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    );

    return _aFunction_2(_Float_1(_operand), _self);
  },
], [
  ["adaptToIntegerAndApply"],
  ["self", "anInteger", "aFunction/2"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphRnVuY3Rpb24vMiB8CgkJYUZ1bmN0aW9uKEZsb2F0KGFuSW50ZWdlciksIHNlbGYpCgl9",
  function (_self, _anInteger, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anInteger, _aFunction_2",
    );

    return _aFunction_2(_Float_1(_anInteger), _self);
  },
], [
  ["assertIsFinite"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJc2VsZi5hc3NlcnQobWVzc2FnZSkgewoJCQlzZWxmLmlzRmluaXRlCgkJfQoJfQ==",
  function (_self, _message) {
    return _assert_3(_self, _message, function () {
      return _isFinite_1(_self);
    });
  },
], [
  ["assertIsSmallInteger"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJc2VsZi5hc3NlcnQobWVzc2FnZSkgewoJCQlzZWxmLmlzU21hbGxJbnRlZ2VyCgkJfQoJfQ==",
  function (_self, _message) {
    return _assert_3(_self, _message, function () {
      return _isSmallInteger_1(_self);
    });
  },
], [
  ["bitAnd"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0Zsb2F0LmlmIHsKCQkJc2VsZi51bmNoZWNrZWRCaXRBbmQob3BlcmFuZCkKCQl9IHsKCQkJb3BlcmFuZC5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoc2VsZiwgYml0QW5kLzIpCgkJfQoJfQ==",
  function (_self, _operand) {
    return _if_3(_isFloat_1(_operand), function () {
      return _uncheckedBitAnd_2(_self, _operand);
    }, function () {
      return _adaptToNumberAndApply_3(_operand, _self, _bitAnd_2);
    });
  },
], [
  ["bitNot"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJaWYgKHNsLmlzSnNCaXR3aXNlRmxvYXQocDEpKSB7CgkJCXJldHVybiB+cDE7CgkJfQoJCT4KCQlzZWxmLmVycm9yKCdiaXROb3Q6IG5vdCBiaXR3aXNlJykKCX0=",
  function (_self) {
    const p1 = _self;
    if (sl.isJsBitwiseFloat(p1)) {
      return ~p1;
    }
    return _error_2(_self, "bitNot: not bitwise");
  },
], [
  ["bitOr"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0Zsb2F0LmlmIHsKCQkJc2VsZi51bmNoZWNrZWRCaXRPcihvcGVyYW5kKQoJCX0gewoJCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBiaXRPci8yKQoJCX0KCX0=",
  function (_self, _operand) {
    return _if_3(_isFloat_1(_operand), function () {
      return _uncheckedBitOr_2(_self, _operand);
    }, function () {
      return _adaptToNumberAndApply_3(_operand, _self, _bitOr_2);
    });
  },
], [
  ["bitShiftLeft", "lessThanSignLessThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0Zsb2F0LmlmIHsKCQkJdW5jaGVja2VkQml0U2hpZnRMZWZ0KHNlbGYsIG9wZXJhbmQpCgkJfSB7CgkJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIGJpdFNoaWZ0TGVmdC8yKQoJCX0KCX0=",
  function (_self, _operand) {
    return _if_3(_isFloat_1(_operand), function () {
      return _uncheckedBitShiftLeft_2(_self, _operand);
    }, function () {
      return _adaptToNumberAndApply_3(_operand, _self, _bitShiftLeft_2);
    });
  },
], [
  ["bitShiftRight", "greaterThanSignGreaterThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0Zsb2F0LmlmIHsKCQkJdW5jaGVja2VkQml0U2hpZnRSaWdodChzZWxmLCBvcGVyYW5kKQoJCX0gewoJCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBiaXRTaGlmdFJpZ2h0LzIpCgkJfQoJfQ==",
  function (_self, _operand) {
    return _if_3(_isFloat_1(_operand), function () {
      return _uncheckedBitShiftRight_2(_self, _operand);
    }, function () {
      return _adaptToNumberAndApply_3(_operand, _self, _bitShiftRight_2);
    });
  },
], [
  ["bitShiftRightUnsigned", "greaterThanSignGreaterThanSignGreaterThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0Zsb2F0LmlmIHsKCQkJdW5jaGVja2VkQml0U2hpZnRSaWdodFVuc2lnbmVkKHNlbGYsIG9wZXJhbmQpCgkJfSB7CgkJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIGJpdFNoaWZ0UmlnaHRVbnNpZ25lZC8yKQoJCX0KCX0=",
  function (_self, _operand) {
    return _if_3(_isFloat_1(_operand), function () {
      return _uncheckedBitShiftRightUnsigned_2(_self, _operand);
    }, function () {
      return _adaptToNumberAndApply_3(
        _operand,
        _self,
        _bitShiftRightUnsigned_2,
      );
    });
  },
], [
  ["bitTest"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmJpdEFuZCgxLjAgPDwgKGFuSW50ZWdlciAtIDEuMCkpICE9IDAuMAoJfQ==",
  function (_self, _anInteger) {
    return _exclamationMarkEqualsSign_2(
      _bitAnd_2(
        _self,
        _lessThanSignLessThanSign_2(1.0, _hyphenMinus_2(_anInteger, 1.0)),
      ),
      0.0,
    );
  },
], [
  ["bitXor"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0Zsb2F0LmlmIHsKCQkJdW5jaGVja2VkQml0WG9yKHNlbGYsIG9wZXJhbmQpCgkJfSB7CgkJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIGJpdFhvci8yKQoJCX0KCX0=",
  function (_self, _operand) {
    return _if_3(_isFloat_1(_operand), function () {
      return _uncheckedBitXor_2(_self, _operand);
    }, function () {
      return _adaptToNumberAndApply_3(_operand, _self, _bitXor_2);
    });
  },
], [
  ["ceiling"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBJbnRlZ2VyfEZsb2F0ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gTnVtYmVyLmlzRmluaXRlKHAxKSA/IEJpZ0ludChNYXRoLmNlaWwocDEpKSA6IHAxOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return Number.isFinite(p1) ? BigInt(Math.ceil(p1)) : p1;
  },
], [
  ["ceilingFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGguY2VpbChwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Math.ceil(p1);
  },
], [
  ["ceilingQuotient"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJKGEgLyBiKS5jZWlsaW5nCgl9",
  function (_a, _b) {
    return _ceiling_1(_solidus_2(_a, _b));
  },
], [
  ["chop"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJKHNlbGYuYWJzIDwgZXBzaWxvbikuaWYgewoJCQkwLjAKCQl9IHsKCQkJc2VsZgoJCX0KCX0=",
  function (_self, _epsilon) {
    return _if_3(_lessThanSign_2(_abs_1(_self), _epsilon), function () {
      return 0.0;
    }, function () {
      return _self;
    });
  },
], [
  ["chop"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaG9wKDEuMEUtMTApCgl9",
  function (_self) {
    return _chop_2(_self, _times_2(1.0, _power_2(10.0, -10.0)));
  },
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmNoZWNrZWRGbG9hdFN0cmluZygxMCkKCX0=",
  function (_self) {
    return _uncheckedFloatString_2(_self, 10n);
  },
], [
  ["continuedFraction"],
  ["self", "limit"],
  "eyA6c2VsZiA6bGltaXQgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgaSA9IHNlbGYuZmxvb3I7CgkJbGV0IGYgPSBzZWxmIC0gaTsKCQl7CgkJCShsaW1pdCA+IDEpICYgewoJCQkJZi5pc1ZlcnlDbG9zZSgwLjApLm5vdAoJCQl9CgkJfS53aGlsZVRydWUgewoJCQlhbnN3ZXIuYWRkIShpLkwpOwoJCQlmIDo9IDEuMCAvIGY7CgkJCWkgOj0gZi5mbG9vcjsKCQkJZiA6PSBmIC0gaTsKCQkJbGltaXQgOj0gbGltaXQgLSAxCgkJfTsKCQlhbnN3ZXIuYWRkIShpLkwpOwoJCWFuc3dlcgoJfQ==",
  function (_self, _limit) {
    let _answer = [];
    let _i = _floor_1(_self);
    let _f = _hyphenMinus_2(_self, _i);
    _whileTrue_2(function () {
      return _ampersand_2(_greaterThanSign_2(_limit, 1n), function () {
        return _not_1(_isVeryClose_2(_f, 0.0));
      });
    }, function () {
      _addInPlace_2(_answer, _L_1(_i));
      _f = _solidus_2(1.0, _f);
      _i = _floor_1(_f);
      _f = _hyphenMinus_2(_f, _i);
      return _limit = _hyphenMinus_2(_limit, 1n);
    });
    _addInPlace_2(_answer, _L_1(_i));
    return _answer;
  },
], [
  ["continuedFraction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb250aW51ZWRGcmFjdGlvbigyNCkKCX0=",
  function (_self) {
    return _continuedFraction_2(_self, 24n);
  },
], [
  ["countLeadingOnes"],
  ["self", "base", "wordSize"],
  "eyA6c2VsZiA6YmFzZSA6d29yZFNpemUgfAoJCXNlbGYuYml0Tm90LmNvdW50TGVhZGluZ1plcm9lcyhiYXNlLCB3b3JkU2l6ZSkKCX0=",
  function (_self, _base, _wordSize) {
    return _countLeadingZeroes_3(_bitNot_1(_self), _base, _wordSize);
  },
], [
  ["countLeadingZeroes"],
  ["self", "base", "wordSize"],
  "eyA6c2VsZiA6YmFzZSA6d29yZFNpemUgfAoJCSgKCQkJYmFzZSA9IDIgJiB7CgkJCQl3b3JkU2l6ZSA9IDMyCgkJCX0KCQkpLmlmIHsKCQkJc2VsZi51bmNoZWNrZWRDb3VudExlYWRpbmdaZXJvZXMKCQl9IHsKCQkJSW50ZWdlcihzZWxmKS5jb3VudExlYWRpbmdaZXJvZXMoYmFzZSwgd29yZFNpemUpCgkJfQoJfQ==",
  function (_self, _base, _wordSize) {
    return _if_3(
      _ampersand_2(_equalsSign_2(_base, 2n), function () {
        return _equalsSign_2(_wordSize, 32n);
      }),
      function () {
        return _uncheckedCountLeadingZeroes_1(_self);
      },
      function () {
        return _countLeadingZeroes_3(_Integer_1(_self), _base, _wordSize);
      },
    );
  },
], [
  ["countTrailingOnes"],
  ["self", "base", "wordSize"],
  "eyA6c2VsZiA6YmFzZSA6d29yZFNpemUgfAoJCXNlbGYuYml0Tm90LmNvdW50VHJhaWxpbmdaZXJvZXMoYmFzZSwgd29yZFNpemUpCgl9",
  function (_self, _base, _wordSize) {
    return _countTrailingZeroes_3(_bitNot_1(_self), _base, _wordSize);
  },
], [
  ["countTrailingZeroes"],
  ["self", "base", "wordSize"],
  "eyA6c2VsZiA6YmFzZSA6d29yZFNpemUgfAoJCSgKCQkJYmFzZSA9IDIgJiB7CgkJCQl3b3JkU2l6ZSA9IDMyCgkJCX0KCQkpLmlmIHsKCQkJc2VsZi51bmNoZWNrZWRDb3VudFRyYWlsaW5nWmVyb2VzCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ2NvdW50VHJhaWxpbmdaZXJvZXMnLCBbYmFzZSwgd29yZFNpemVdKQoJCX0KCX0=",
  function (_self, _base, _wordSize) {
    return _if_3(
      _ampersand_2(_equalsSign_2(_base, 2n), function () {
        return _equalsSign_2(_wordSize, 32n);
      }),
      function () {
        return _uncheckedCountTrailingZeroes_1(_self);
      },
      function () {
        return _error_3(_self, "countTrailingZeroes", [_base, _wordSize]);
      },
    );
  },
], [
  ["cubeRoot"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGguY2JydChwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Math.cbrt(p1);
  },
], [
  ["decimalStringToPrecision"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBJbnRlZ2VyKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNJbnRlZ2VyKHAyKSkgewoJCQlyZXR1cm4gcDEudG9QcmVjaXNpb24oTnVtYmVyKHAyKSk7CgkJfQoJCT4KCQlzZWxmLmVycm9yKCdkZWNpbWFsU3RyaW5nVG9QcmVjaXNpb246IG5vdCBpbnRlZ2VyIHByZWNpc2lvbicsIFtvcGVyYW5kXSkKCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsInteger(p2)) {
      return p1.toPrecision(Number(p2));
    }
    return _error_3(_self, "decimalStringToPrecision: not integer precision", [
      _operand,
    ]);
  },
], [
  ["decimalStringToScale"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBJbnRlZ2VyKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNJbnRlZ2VyKHAyKSkgewoJCQlyZXR1cm4gcDEudG9GaXhlZChOdW1iZXIocDIpKTsKCQl9CgkJPgoJCXNlbGYuZXJyb3IoJ2RlY2ltYWxTdHJpbmdUb1NjYWxlOiBub3QgaW50ZWdlciBwcmVjaXNpb24nLCBbb3BlcmFuZF0pCgl9",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsInteger(p2)) {
      return p1.toFixed(Number(p2));
    }
    return _error_3(_self, "decimalStringToScale: not integer precision", [
      _operand,
    ]);
  },
], [
  ["decimalStringToScaleWithoutPrimitive"],
  ["self", "places"],
  "eyA6c2VsZiA6cGxhY2VzIHwKCQkocGxhY2VzIDw9IDApLmlmIHsKCQkJc2VsZi5yb3VuZC5pbnRlZ2VyU3RyaW5nCgkJfSB7CgkJCWxldCByb3VuZGVyID0gMTAuMCBeIHBsYWNlczsKCQkJbGV0IHJvdW5kID0gc2VsZi5yb3VuZChyb3VuZGVyLnJlY2lwcm9jYWwpOwoJCQlsZXQgcHJlZml4ID0gcm91bmQuaXNOZWdhdGl2ZS5pZiB7ICctJyB9IHsgJycgfTsKCQkJbGV0IHJvdW5kRnJhY3Rpb25QYXJ0ID0gKAoJCQkJcm91bmQuYWJzLmZyYWN0aW9uYWxQYXJ0ICogcm91bmRlcgoJCQkpLnJvdW5kOyAvKiBUcnVuY2F0ZT8gKi8KCQkJWwoJCQkJcHJlZml4LAoJCQkJcm91bmQuYWJzLmludGVnZXJQYXJ0LmludGVnZXJTdHJpbmcsCgkJCQknLicsCgkJCQlyb3VuZEZyYWN0aW9uUGFydC5pbnRlZ2VyU3RyaW5nLnBhZExlZnQoW3BsYWNlc10sICcwJykKCQkJXS5zdHJpbmdDYXRlbmF0ZQoJCX0KCX0=",
  function (_self, _places) {
    return _if_3(_lessThanSignEqualsSign_2(_places, 0n), function () {
      return _integerString_1(_round_1(_self));
    }, function () {
      let _rounder = _circumflexAccent_2(10.0, _places);
      let _round = _round_2(_self, _reciprocal_1(_rounder));
      let _prefix = _if_3(_isNegative_1(_round), function () {
        return "-";
      }, function () {
        return "";
      });
      let _roundFractionPart = _round_1(
        _asterisk_2(_fractionalPart_1(_abs_1(_round)), _rounder),
      );
      return _stringCatenate_1([
        _prefix,
        _integerString_1(_integerPart_1(_abs_1(_round))),
        ".",
        _padLeft_3(_integerString_1(_roundFractionPart), [_places], "0"),
      ]);
    });
  },
], [
  ["denominator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWYgewoJCQkxTAoJCX0gewoJCQlzZWxmLmVycm9yKCdkZW5vbWluYXRvcjogbm90IGludGVnZXIgdmFsdWVkIG51bWJlcicpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isIntegerValuedNumber_1(_self), function () {
      return 1n;
    }, function () {
      return _error_2(_self, "denominator: not integer valued number");
    });
  },
], [
  ["divide", "divideFloat", "solidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNGbG9hdChwMikpIHsKCQkJcmV0dXJuIHAxIC8gcDI7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBkaXZpZGUvMikKCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      return p1 / p2;
    }
    return _adaptToNumberAndApply_3(_operand, _self, _divide_2);
  },
], [
  ["divideFraction"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXR8RnJhY3Rpb24gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNGbG9hdChwMikpIHsKCQkJaWYgKHAxID09PSAwLjApIHsKCQkJCXJldHVybiBJbmZpbml0eTsKCQkJfQoJCQlpZiAoTnVtYmVyLmlzU2FmZUludGVnZXIocDEpICYmIE51bWJlci5pc1NhZmVJbnRlZ2VyKHAyKSkgewoJCQkJcmV0dXJuIF9GcmFjdGlvbl8yKHAxLCBwMik7CgkJCX0KCQkJcmV0dXJuIHAxIC8gcDI7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBkaXZpZGVGcmFjdGlvbi8yKQoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      if (p1 === 0.0) {
        return Infinity;
      }
      if (Number.isSafeInteger(p1) && Number.isSafeInteger(p2)) {
        return _Fraction_2(p1, p2);
      }
      return p1 / p2;
    }
    return _adaptToNumberAndApply_3(_operand, _self, _divideFraction_2);
  },
], [
  ["encodeFloat32"],
  ["self", "littleEndian"],
  "eyA6c2VsZiA6bGl0dGxlRW5kaWFuIHwKCQk8cHJpbWl0aXZlOgkvKiAoRmxvYXQsIEJvb2xlYW4pIC0+IEJ5dGVBcnJheSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfbGl0dGxlRW5kaWFuOwoJCXJldHVybiBzYy5lbmNvZGVGbG9hdDMyKHAxLCBwMik7CgkJPgoJfQ==",
  function (_self, _littleEndian) {
    const p1 = _self;
    const p2 = _littleEndian;
    return sc.encodeFloat32(p1, p2);
  },
], [
  ["encodeFloat64"],
  ["self", "littleEndian"],
  "eyA6c2VsZiA6bGl0dGxlRW5kaWFuIHwKCQk8cHJpbWl0aXZlOgkvKiAoRmxvYXQsIEJvb2xlYW4pIC0+IEJ5dGVBcnJheSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfbGl0dGxlRW5kaWFuOwoJCXJldHVybiBzYy5lbmNvZGVGbG9hdDY0KHAxLCBwMik7CgkJPgoJfQ==",
  function (_self, _littleEndian) {
    const p1 = _self;
    const p2 = _littleEndian;
    return sc.encodeFloat64(p1, p2);
  },
], [
  ["encodeJson", "floatToJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmNoZWNrZWRFbmNvZGVKc29uCgl9",
  function (_self) {
    return _uncheckedEncodeJson_1(_self);
  },
], [
  ["exp"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGguZXhwKHAxKQoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return Math.exp(p1);
  },
], [
  ["factorial", "exclamationMark"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDEuMCArIHNlbGYpLmdhbW1hCgl9",
  function (_self) {
    return _gamma_1(_plusSign_2(1.0, _self));
  },
], [
  ["floatString"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXJhZGl4LmlzSW50ZWdlclZhbHVlZE51bWJlci5pZiB7CgkJCWxldCBhbnN3ZXIgPSBzZWxmLnVuY2hlY2tlZEZsb2F0U3RyaW5nKHJhZGl4KTsKCQkJc2VsZi5pc0llZWVJbnRlZ2VyLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIgOj0gYW5zd2VyICsrICcuMCcKCQkJfTsKCQkJYW5zd2VyCgkJfSB7CgkJCXJhZGl4LmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBmbG9hdFN0cmluZy8yKQoJCX0KCX0=",
  function (_self, _radix) {
    return _if_3(_isIntegerValuedNumber_1(_radix), function () {
      let _answer = _uncheckedFloatString_2(_self, _radix);
      _ifTrue_2(_isIeeeInteger_1(_self), function () {
        return _answer = _plusSignPlusSign_2(_answer, ".0");
      });
      return _answer;
    }, function () {
      return _adaptToNumberAndApply_3(_radix, _self, _floatString_2);
    });
  },
], [
  ["floatString"],
  ["self", "radix", "k"],
  "eyA6c2VsZiA6cmFkaXggOmsgfAoJCWxldCBpID0gc2VsZi5pbnRlZ2VyUGFydDsKCQkoayA8PSAwKS5pZiB7CgkJCWkuaW50ZWdlclN0cmluZyhyYWRpeCkKCQl9IHsKCQkJbGV0IGYgPSBzZWxmIC0gaTsKCQkJJyUuJScuZm9ybWF0KAoJCQkJWwoJCQkJCWkuaW50ZWdlclN0cmluZyhyYWRpeCksCgkJCQkJZi5mbG9hdFN0cmluZyhyYWRpeCkuZHJvcCgyKS50YWtlKGspCgkJCQldCgkJCSkKCQl9Cgl9",
  function (_self, _radix, _k) {
    let _i = _integerPart_1(_self);
    return _if_3(_lessThanSignEqualsSign_2(_k, 0n), function () {
      return _integerString_2(_i, _radix);
    }, function () {
      let _f = _hyphenMinus_2(_self, _i);
      return _format_2("%.%", [
        _integerString_2(_i, _radix),
        _take_2(_drop_2(_floatString_2(_f, _radix), 2n), _k),
      ]);
    });
  },
], [
  ["floor"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBJbnRlZ2VyfEZsb2F0ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gTnVtYmVyLmlzRmluaXRlKHAxKSA/IEJpZ0ludChNYXRoLmZsb29yKHAxKSkgOiBwMTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return Number.isFinite(p1) ? BigInt(Math.floor(p1)) : p1;
  },
], [
  ["floorFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGguZmxvb3IocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return Math.floor(p1);
  },
], [
  ["floorQuotient"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJKGEgLyBiKS5mbG9vcgoJfQ==",
  function (_a, _b) {
    return _floor_1(_solidus_2(_a, _b));
  },
], [
  ["fractionExponent", "frexp"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdFtdICovCgkJY29uc3QgdmFsdWUgPSBfc2VsZjsKCQkvKiBodHRwczovL2Jsb2cuY29kZWZyYXUubmV0LzIwMTQvMDgvZGVjb25zdHJ1Y3RpbmctZmxvYXRzLWZyZXhwLWFuZC1sZGV4cC5odG1sICovCgkJaWYgKHZhbHVlID09PSAwLjApIHsKCQkJcmV0dXJuIFt2YWx1ZSwgMC4wXTsKCQl9CgkJY29uc3QgZGF0YSA9IG5ldyBEYXRhVmlldyhuZXcgQXJyYXlCdWZmZXIoOCkpOwoJCWRhdGEuc2V0RmxvYXQ2NCgwLjAsIHZhbHVlKTsKCQlsZXQgYml0cyA9IChkYXRhLmdldFVpbnQzMigwLjApID4+PiAyMC4wKSAmIDB4N0ZGOwoJCWlmIChiaXRzID09PSAwLjApIHsKCQkJZGF0YS5zZXRGbG9hdDY0KDAuMCwgdmFsdWUgKiBNYXRoLnBvdygyLjAsIDY0LjApKTsKCQkJYml0cyA9ICgoZGF0YS5nZXRVaW50MzIoMC4wKSA+Pj4gMjAuMCkgJiAweDdGRikgLSA2NC4wOwoJCX0KCQlsZXQgZXhwb25lbnQgPSBiaXRzIC0gMTAyMi4wOwoJCWxldCBtYW50aXNzYSA9IF9sZGV4cF8yKHZhbHVlLCAtZXhwb25lbnQpOwoJCXJldHVybiBbbWFudGlzc2EsIGV4cG9uZW50XTsKCQk+Cgl9",
  function (_self) {
    const value = _self;
    /* https://blog.codefrau.net/2014/08/deconstructing-floats-frexp-and-ldexp.html */
    if (value === 0.0) {
      return [value, 0.0];
    }
    const data = new DataView(new ArrayBuffer(8));
    data.setFloat64(0.0, value);
    let bits = (data.getUint32(0.0) >>> 20.0) & 0x7FF;
    if (bits === 0.0) {
      data.setFloat64(0.0, value * Math.pow(2.0, 64.0));
      bits = ((data.getUint32(0.0) >>> 20.0) & 0x7FF) - 64.0;
    }
    let exponent = bits - 1022.0;
    let mantissa = _ldexp_2(value, -exponent);
    return [mantissa, exponent];
  },
], [
  ["fractionalPart"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxICUgMS4wOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1 % 1.0;
  },
], [
  ["hypotenuse"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNGbG9hdChwMikpIHsKCQkJcmV0dXJuIE1hdGguaHlwb3QocDEsIHAyKTsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIGh5cG90ZW51c2UvMikKCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      return Math.hypot(p1, p2);
    }
    return _adaptToNumberAndApply_3(_operand, _self, _hypotenuse_2);
  },
], [
  ["i32BitRotateLeft"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNCaXR3aXNlRmxvYXQocDEpICYmIHNsLmlzSnNCaXR3aXNlRmxvYXQocDIpKSB7CgkJCXJldHVybiAocDEgPDwgcDIpIHwgKHAxID4+PiAoMzIuMCAtIHAyKSk7CgkJfQoJCT4KCQlzZWxmLmVycm9yKCdGbG9hdD4+aTMyQml0Um90YXRlTGVmdCcsIFtvcGVyYW5kXSkKCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsBitwiseFloat(p1) && sl.isJsBitwiseFloat(p2)) {
      return (p1 << p2) | (p1 >>> (32.0 - p2));
    }
    return _error_3(_self, "Float>>i32BitRotateLeft", [_operand]);
  },
], [
  ["i32BitRotateRight"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNCaXR3aXNlRmxvYXQocDEpICYmIHNsLmlzSnNCaXR3aXNlRmxvYXQocDIpKSB7CgkJCXJldHVybiAocDEgPj4gcDIpIHwgKHAxIDw8ICgzMi4wIC0gcDIpKTsKCQl9CgkJPgoJCXNlbGYuZXJyb3IoJ0Zsb2F0Pj5pMzJCaXRSb3RhdGVSaWdodCcsIFtvcGVyYW5kXSkKCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsBitwiseFloat(p1) && sl.isJsBitwiseFloat(p2)) {
      return (p1 >> p2) | (p1 << (32.0 - p2));
    }
    return _error_3(_self, "Float>>i32BitRotateRight", [_operand]);
  },
], [
  ["i32Plus"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJKGEgKyBiKS53cmFwRXhjbHVzaXZlKC0yMTQ3NDgzNjQ4LjAsIDIxNDc0ODM2NDcuMCArIDEuMCkKCX0=",
  function (_a, _b) {
    return _wrapExclusive_3(
      _plusSign_2(_a, _b),
      -2147483648.0,
      _plusSign_2(2147483647.0, 1.0),
    );
  },
], [
  ["i32Times"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJcmV0dXJuIE1hdGguaW11bChwMSwgcDIpOwoJCT4KCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return Math.imul(p1, p2);
  },
], [
  ["ieeeRemainder"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJdW5jaGVja2VkSWVlZVJlbWFpbmRlcihzZWxmLCBGbG9hdChvcGVyYW5kKSkKCX0=",
  function (_self, _operand) {
    return _uncheckedIeeeRemainder_2(_self, _Float_1(_operand));
  },
], [
  ["ifNaN"],
  ["self", "whenNaN/0", "whenNotNaN/1"],
  "eyA6c2VsZiA6d2hlbk5hTi8wIDp3aGVuTm90TmFOLzEgfAoJCXNlbGYuaXNOYU4uaWYgewoJCQl3aGVuTmFOKCkKCQl9IHsKCQkJd2hlbk5vdE5hTihzZWxmKQoJCX0KCX0=",
  function (_self, _whenNaN_0, _whenNotNaN_1) {
    sl.splArityCheck(
      _whenNaN_0,
      0,
      "Function definition: _self, _whenNaN_0, _whenNotNaN_1",
    );
    sl.splArityCheck(
      _whenNotNaN_1,
      1,
      "Function definition: _self, _whenNaN_0, _whenNotNaN_1",
    );

    return _if_3(_isNaN_1(_self), function () {
      return _whenNaN_0();
    }, function () {
      return _whenNotNaN_1(_self);
    });
  },
], [
  ["integerChop"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJbGV0IG5lYXJlc3RJbnRlZ2VyID0gc2VsZi5yb3VuZDsKCQkoKHNlbGYgLSBuZWFyZXN0SW50ZWdlcikuYWJzIDwgZXBzaWxvbikuaWYgewoJCQluZWFyZXN0SW50ZWdlcgoJCX0gewoJCQlzZWxmCgkJfQoJfQ==",
  function (_self, _epsilon) {
    let _nearestInteger = _round_1(_self);
    return _if_3(
      _lessThanSign_2(_abs_1(_hyphenMinus_2(_self, _nearestInteger)), _epsilon),
      function () {
        return _nearestInteger;
      },
      function () {
        return _self;
      },
    );
  },
], [
  ["integerChop"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyQ2hvcCgxRS0xMCkKCX0=",
  function (_self) {
    return _integerChop_2(_self, _times_2(1n, _power_2(10n, -10n)));
  },
], [
  ["integerPart", "truncate"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBJbnRlZ2VyfEZsb2F0ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gTnVtYmVyLmlzRmluaXRlKHAxKSA/IEJpZ0ludChNYXRoLnRydW5jKHAxKSkgOiBwMTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return Number.isFinite(p1) ? BigInt(Math.trunc(p1)) : p1;
  },
], [
  ["integerSquareRoot", "isqrt"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zcXJ0LmZsb29yCgl9",
  function (_self) {
    return _floor_1(_sqrt_1(_self));
  },
], [
  ["isBitwise"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gc2wuaXNKc0JpdHdpc2VGbG9hdChwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return sl.isJsBitwiseFloat(p1);
  },
], [
  ["isByte"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NtYWxsSW50ZWdlciAmIHsKCQkJc2VsZi5pc0JldHdlZW4oMC4wLCAyNTUuMCkKCQl9Cgl9",
  function (_self) {
    return _ampersand_2(_isSmallInteger_1(_self), function () {
      return _isBetween_3(_self, 0.0, 255.0);
    });
  },
], [
  ["isCloseBy"],
  ["self", "aNumber", "epsilon"],
  "eyA6c2VsZiA6YU51bWJlciA6ZXBzaWxvbiB8CgkJYU51bWJlci5pc051bWJlci5ub3QuaWYgewoJCQlmYWxzZQoJCX0gewoJCQkoc2VsZiA9IDAuMCkuaWYgewoJCQkJYU51bWJlci5hYnMgPCBlcHNpbG9uCgkJCX0gewoJCQkJKGFOdW1iZXIgPSAwLjApLmlmIHsKCQkJCQlzZWxmLmFicyA8IGVwc2lsb24KCQkJCX0gewoJCQkJCWxldCBvdGhlciA9IEZsb2F0KGFOdW1iZXIpOwoJCQkJCXNlbGYgPSBvdGhlciB8IHsKCQkJCQkJbGV0IHogPSBzZWxmLmFiczsKCQkJCQkJKHogPCBlcHNpbG9uKS5pZiB7CgkJCQkJCQlvdGhlci5hYnMgPCBlcHNpbG9uCgkJCQkJCX0gewoJCQkJCQkJKHNlbGYgLSBvdGhlcikuYWJzIC8gKHoubWF4KG90aGVyLmFicykpIDwgZXBzaWxvbgoJCQkJCQl9CgkJCQkJfQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self, _aNumber, _epsilon) {
    return _if_3(_not_1(_isNumber_1(_aNumber)), function () {
      return false;
    }, function () {
      return _if_3(_equalsSign_2(_self, 0.0), function () {
        return _lessThanSign_2(_abs_1(_aNumber), _epsilon);
      }, function () {
        return _if_3(_equalsSign_2(_aNumber, 0.0), function () {
          return _lessThanSign_2(_abs_1(_self), _epsilon);
        }, function () {
          let _other = _Float_1(_aNumber);
          return _verticalLine_2(_equalsSign_2(_self, _other), function () {
            let _z = _abs_1(_self);
            return _if_3(_lessThanSign_2(_z, _epsilon), function () {
              return _lessThanSign_2(_abs_1(_other), _epsilon);
            }, function () {
              return _lessThanSign_2(
                _solidus_2(
                  _abs_1(_hyphenMinus_2(_self, _other)),
                  _max_2(_z, _abs_1(_other)),
                ),
                _epsilon,
              );
            });
          });
        });
      });
    });
  },
], [
  ["isEqual", "equalsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfb3BlcmFuZDsKCQlpZiAoc2wuaXNKc0Zsb2F0KHAyKSkgewoJCQlyZXR1cm4gcDEgPT09IHAyOwoJCX0KCQk+CgkJb3BlcmFuZC5pc051bWJlciAmIHsKCQkJb3BlcmFuZC5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoc2VsZiwgaXNFcXVhbC8yKQoJCX0KCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      return p1 === p2;
    }
    return _ampersand_2(_isNumber_1(_operand), function () {
      return _adaptToNumberAndApply_3(_operand, _self, _isEqual_2);
    });
  },
], [
  ["isEven"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlpZiAoTnVtYmVyLmlzSW50ZWdlcihwMSkpIHsKCQkJaWYgKCFOdW1iZXIuaXNTYWZlSW50ZWdlcihwMSkpIHsKCQkJCXRocm93IG5ldyBFcnJvcignRmxvYXQ+PmlzRXZlbjogbm90IFNtYWxsSW50ZWdlcicpOwoJCQl9OwoJCQlyZXR1cm4gKHAxICUgMi4wKSA9PT0gMC4wOwoJCX0KCQk+CgkJZmFsc2UKCX0=",
  function (_self) {
    const p1 = _self;
    if (Number.isInteger(p1)) {
      if (!Number.isSafeInteger(p1)) {
        throw new Error("Float>>isEven: not SmallInteger");
      }
      return (p1 % 2.0) === 0.0;
    }
    return false;
  },
], [
  ["isFinite", "isRealValuedNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gTnVtYmVyLmlzRmluaXRlKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return Number.isFinite(p1);
  },
], [
  ["isIeeeInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gTnVtYmVyLmlzSW50ZWdlcihwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Number.isInteger(p1);
  },
], [
  ["isImmediate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isIntegerValuedNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gTnVtYmVyLmlzU2FmZUludGVnZXIocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return Number.isSafeInteger(p1);
  },
], [
  ["isLess", "lessThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfb3BlcmFuZDsKCQlpZiAoc2wuaXNKc0Zsb2F0KHAyKSkgewoJCQlyZXR1cm4gcDEgPCBwMjsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIGlzTGVzcy8yKQoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      return p1 < p2;
    }
    return _adaptToNumberAndApply_3(_operand, _self, _isLess_2);
  },
], [
  ["isLessOrEqual", "lessThanSignEqualsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfb3BlcmFuZDsKCQlpZiAoc2wuaXNKc0Zsb2F0KHAyKSkgewoJCQlyZXR1cm4gcDEgPD0gcDI7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBpc0xlc3NPckVxdWFsLzIpCgl9",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      return p1 <= p2;
    }
    return _adaptToNumberAndApply_3(_operand, _self, _isLessOrEqual_2);
  },
], [["isLiteral"], ["self"], "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==", function (_self) {
  return true;
}], [
  ["isNaN"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gTnVtYmVyLmlzTmFOKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return Number.isNaN(p1);
  },
], [
  ["isNearInteger"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJKHNlbGYgLSBzZWxmLnJvdW5kKS5hYnMgPCBlcHNpbG9uCgl9",
  function (_self, _epsilon) {
    return _lessThanSign_2(
      _abs_1(_hyphenMinus_2(_self, _round_1(_self))),
      _epsilon,
    );
  },
], [
  ["isNegativeZero"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gT2JqZWN0LmlzKHAxLCAtMC4wKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return Object.is(p1, -0.0);
  },
], [
  ["isOdd"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlpZiAoTnVtYmVyLmlzSW50ZWdlcihwMSkpIHsKCQkJaWYgKCFOdW1iZXIuaXNTYWZlSW50ZWdlcihwMSkpIHsKCQkJCXRocm93IG5ldyBFcnJvcignaXNPZGQ6IE5vdCBTbWFsbEludGVnZXInKTsKCQkJfTsKCQkJcmV0dXJuIE1hdGguYWJzKHAxICUgMi4wKSA9PT0gMS4wOwoJCX0KCQk+CgkJZmFsc2UKCX0=",
  function (_self) {
    const p1 = _self;
    if (Number.isInteger(p1)) {
      if (!Number.isSafeInteger(p1)) {
        throw new Error("isOdd: Not SmallInteger");
      }
      return Math.abs(p1 % 2.0) === 1.0;
    }
    return false;
  },
], [
  ["isRational"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIKCX0=",
  function (_self) {
    return _isIntegerValuedNumber_1(_self);
  },
], [
  ["isSmallInteger", "isSmallIntegerValuedNumber", "isExact"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogc2VsZi5hYnMgPD0gOV8wMDdfMTk5XzI1NF83NDBfOTkxICovCgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gTnVtYmVyLmlzU2FmZUludGVnZXIocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return Number.isSafeInteger(p1);
  },
], [
  ["loadExponent", "ldexp"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBJbnRlZ2VyKSAtPiBGbG9hdCAqLwoJCWxldCBtYW50aXNzYSA9IF9zZWxmOwoJCWxldCBleHBvbmVudCA9IE51bWJlcihfb3BlcmFuZCk7CgkJLyogaHR0cHM6Ly9ibG9nLmNvZGVmcmF1Lm5ldC8yMDE0LzA4L2RlY29uc3RydWN0aW5nLWZsb2F0cy1mcmV4cC1hbmQtbGRleHAuaHRtbCAqLwoJCWxldCBzdGVwcyA9IE1hdGgubWluKDMuMCwgTWF0aC5jZWlsKE1hdGguYWJzKGV4cG9uZW50KSAvIDEwMjMuMCkpOwoJCWxldCByZXN1bHQgPSBtYW50aXNzYTsKCQlmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHsKCQkJcmVzdWx0ICo9IE1hdGgucG93KDIuMCwgTWF0aC5mbG9vcigoZXhwb25lbnQgKyBpKSAvIHN0ZXBzKSk7CgkJfQoJCXJldHVybiByZXN1bHQ7CgkJPgoJfQ==",
  function (_self, _operand) {
    let mantissa = _self;
    let exponent = Number(_operand);
    /* https://blog.codefrau.net/2014/08/deconstructing-floats-frexp-and-ldexp.html */
    let steps = Math.min(3.0, Math.ceil(Math.abs(exponent) / 1023.0));
    let result = mantissa;
    for (let i = 0; i < steps; i++) {
      result *= Math.pow(2.0, Math.floor((exponent + i) / steps));
    }
    return result;
  },
], [
  ["log"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJaWYgKHAxID49IDAuMCkgewoJCQlyZXR1cm4gTWF0aC5sb2cocDEpOwoJCX0KCQk+CgkJQ29tcGxleChzZWxmLCAwLjApLmxvZwoJfQ==",
  function (_self) {
    const p1 = _self;
    if (p1 >= 0.0) {
      return Math.log(p1);
    }
    return _log_1(_Complex_2(_self, 0.0));
  },
], [
  ["log"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJcmV0dXJuIE1hdGgubG9nKHAxKSAvIE1hdGgubG9nKE51bWJlcihwMikpOwoJCT4KCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return Math.log(p1) / Math.log(Number(p2));
  },
], [
  ["log10"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGgubG9nMTAocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return Math.log10(p1);
  },
], [
  ["log2"],
  ["self"],
  "eyA6c2VsZiB8CS8qIChGbG9hdCkgLT4gRmxvYXQgKi8KCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGgubG9nMihwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Math.log2(p1);
  },
], [
  ["mantissaExponent"],
  ["x", "b"],
  "eyA6eCA6YiB8CgkJbGV0IGkgPSB4LmludGVnZXJQYXJ0OwoJCWxldCBrID0gaS5pbnRlZ2VyTGVuZ3RoKGIpOwoJCVsKCQkJeCAvIChiIF4gayksCgkJCWsKCQldCgl9",
  function (_x, _b) {
    let _i = _integerPart_1(_x);
    let _k = _integerLength_2(_i, _b);
    return [_solidus_2(_x, _circumflexAccent_2(_b, _k)), _k];
  },
], [
  ["maximum", "max"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNGbG9hdChwMikpIHsKCQkJcmV0dXJuIE1hdGgubWF4KHAxLCBwMik7CgkJfQoJCT4KCQltYXhpbXVtKG9wZXJhbmQsIHNlbGYpCgl9",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      return Math.max(p1, p2);
    }
    return _maximum_2(_operand, _self);
  },
], [
  ["minimum", "min"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNGbG9hdChwMikpIHsKCQkJcmV0dXJuIE1hdGgubWluKHAxLCBwMik7CgkJfQoJCT4KCQltaW5pbXVtKG9wZXJhbmQsIHNlbGYpCgl9",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      return Math.min(p1, p2);
    }
    return _minimum_2(_operand, _self);
  },
], [
  ["minkowskiQuestionMark"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHkgPSAoeCAvIDEuMCkuZmxvb3JGbG9hdDsKCQlsZXQgcCA9IHggJSAxLjA7CgkJbGV0IHEgPSAxLjAgLSBwOwoJCWxldCBkID0gMC41OwoJCXsKCQkJeSArIGQgPiB5CgkJfS53aGlsZVRydWUgewoJCQkocCA8IHEpLmlmIHsKCQkJCXEgOj0gcSAtIHAKCQkJfSB7CgkJCQlwIDo9IHAgLSBxOwoJCQkJeSA6PSB5ICsgZAoJCQl9OwoJCQlkIDo9IGQgLyAyLjAKCQl9OwoJCXkKCX0=",
  function (_x) {
    let _y = _floorFloat_1(_solidus_2(_x, 1.0));
    let _p = _percentSign_2(_x, 1.0);
    let _q = _hyphenMinus_2(1.0, _p);
    let _d = 0.5;
    _whileTrue_2(function () {
      return _greaterThanSign_2(_plusSign_2(_y, _d), _y);
    }, function () {
      _if_3(_lessThanSign_2(_p, _q), function () {
        return _q = _hyphenMinus_2(_q, _p);
      }, function () {
        _p = _hyphenMinus_2(_p, _q);
        return _y = _plusSign_2(_y, _d);
      });
      return _d = _solidus_2(_d, 2.0);
    });
    return _y;
  },
], [
  ["modulo", "mod", "percentSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNGbG9hdChwMikpIHsKCQkJcmV0dXJuICgocDEgJSBwMikgKyBwMikgJSBwMjsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIG1vZC8yKQoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      return ((p1 % p2) + p2) % p2;
    }
    return _adaptToNumberAndApply_3(_operand, _self, _mod_2);
  },
], [
  ["newtonRaphsonMethod"],
  ["epsilon", "tolerance", "iterationCount", "x0", "f/1", "fPrime/1"],
  "eyA6ZXBzaWxvbiA6dG9sZXJhbmNlIDppdGVyYXRpb25Db3VudCA6eDAgOmYvMSA6ZlByaW1lLzEgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlpdGVyYXRpb25Db3VudC50aW1lc1JlcGVhdCB7CgkJCQlsZXQgeSA9IGYoeDApOwoJCQkJbGV0IHlQcmltZSA9IGZQcmltZSh4MCk7CgkJCQlsZXQgeDEgPSAoeVByaW1lLmFicyA+IGVwc2lsb24pLmlmIHsKCQkJCQl4MCAtICh5IC8geVByaW1lKQoJCQkJfSB7CgkJCQkJzrUuZXJyb3IoJ25ld3RvblJhcGhzb25NZXRob2Q6IHkgPCDOtScsIFt0b2xlcmFuY2UsIGl0ZXJhdGlvbkNvdW50XSkKCQkJCX07CgkJCQkoKHgxIC0geDApLmFicyA8PSB0b2xlcmFuY2UpLmlmVHJ1ZSB7CgkJCQkJeDEucmV0dXJuCgkJCQl9OwoJCQkJeDAgOj0geDEKCQkJfTsKCQkJJ25ld3RvblJhcGhzb25NZXRob2Q6IGZhaWxlZCB0byBjb252ZXJnZScuZXJyb3IKCQl9Cgl9",
  function (_epsilon, _tolerance, _iterationCount, _x0, _f_1, _fPrime_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _epsilon, _tolerance, _iterationCount, _x0, _f_1, _fPrime_1",
    );
    sl.splArityCheck(
      _fPrime_1,
      1,
      "Function definition: _epsilon, _tolerance, _iterationCount, _x0, _f_1, _fPrime_1",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _timesRepeat_2(_iterationCount, function () {
        let _y = _f_1(_x0);
        let _yPrime = _fPrime_1(_x0);
        let _x1 = _if_3(
          _greaterThanSign_2(_abs_1(_yPrime), _epsilon),
          function () {
            return _hyphenMinus_2(_x0, _solidus_2(_y, _yPrime));
          },
          function () {
            return _error_3(_ε, "newtonRaphsonMethod: y < ε", [
              _tolerance,
              _iterationCount,
            ]);
          },
        );
        _ifTrue_2(
          _lessThanSignEqualsSign_2(
            _abs_1(_hyphenMinus_2(_x1, _x0)),
            _tolerance,
          ),
          function () {
            return _return_1(_x1);
          },
        );
        return _x0 = _x1;
      });
      return _error_1("newtonRaphsonMethod: failed to converge");
    });
  },
], [
  ["nthRoot"],
  ["self", "aPositiveInteger"],
  "eyA6c2VsZiA6YVBvc2l0aXZlSW50ZWdlciB8CgkJKAoJCQlhUG9zaXRpdmVJbnRlZ2VyLmlzSW50ZWdlclZhbHVlZE51bWJlci5ub3QgfCB7CgkJCQlhUG9zaXRpdmVJbnRlZ2VyLmlzTmVnYXRpdmUKCQkJfQoJCSkuaWZUcnVlIHsKCQkJJ250aFJvb3Q6IG9ubHkgZGVmaW5lZCBmb3IgcG9zaXRpdmUgaW50ZWdlcnMnLmVycm9yCgkJfTsKCQlzZWxmLmlzTmVnYXRpdmUuaWYgewoJCQlhUG9zaXRpdmVJbnRlZ2VyLmlzT2RkLmlmIHsKCQkJCShzZWxmLm5lZ2F0ZSBeICgxLjAgLyBhUG9zaXRpdmVJbnRlZ2VyKSkubmVnYXRlCgkJCX0gewoJCQkJJ250aFJvb3Q6IG5lZ2F0aXZlIG51bWJlcnMgZG8gbm90IGhhdmUgZXZlbiByb290cy4nLmVycm9yCgkJCX0KCQl9IHsKCQkJc2VsZiBeICgxLjAgLyBhUG9zaXRpdmVJbnRlZ2VyKQoJCX0KCX0=",
  function (_self, _aPositiveInteger) {
    _ifTrue_2(
      _verticalLine_2(
        _not_1(_isIntegerValuedNumber_1(_aPositiveInteger)),
        function () {
          return _isNegative_1(_aPositiveInteger);
        },
      ),
      function () {
        return _error_1("nthRoot: only defined for positive integers");
      },
    );
    return _if_3(_isNegative_1(_self), function () {
      return _if_3(_isOdd_1(_aPositiveInteger), function () {
        return _negate_1(
          _circumflexAccent_2(
            _negate_1(_self),
            _solidus_2(1.0, _aPositiveInteger),
          ),
        );
      }, function () {
        return _error_1("nthRoot: negative numbers do not have even roots.");
      });
    }, function () {
      return _circumflexAccent_2(_self, _solidus_2(1.0, _aPositiveInteger));
    });
  },
], [
  ["numerator"],
  ["self"],
  "eyA6c2VsZiB8CgkJSW50ZWdlcihzZWxmKQoJfQ==",
  function (_self) {
    return _Integer_1(_self);
  },
], [["one"], ["unused"], "eyA6dW51c2VkIHwKCQkxLjAKCX0=", function (_unused) {
  return 1.0;
}], [
  ["plus", "plusSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNGbG9hdChwMikpIHsKCQkJcmV0dXJuIHAxICsgcDI7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBwbHVzLzIpCgl9",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      return p1 + p2;
    }
    return _adaptToNumberAndApply_3(_operand, _self, _plus_2);
  },
], [
  ["power", "circumflexAccent"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0Zsb2F0LmlmIHsKCQkJb3BlcmFuZC5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWYgewoJCQkJc2VsZi5yYWlzZWRUb0ludGVnZXIoCgkJCQkJSW50ZWdlcihvcGVyYW5kKQoJCQkJKQoJCQl9IHsKCQkJCXNlbGYuaXNOZWdhdGl2ZS5pZiB7CgkJCQkJQ29tcGxleChzZWxmLCAwLjApIF4gb3BlcmFuZAoJCQkJfSB7CgkJCQkJc2VsZi5yYWlzZWRUb0Zsb2F0KG9wZXJhbmQpCgkJCQl9CgkJCX0KCQl9IHsKCQkJb3BlcmFuZC5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoc2VsZiwgcG93ZXIvMikKCQl9Cgl9",
  function (_self, _operand) {
    return _if_3(_isFloat_1(_operand), function () {
      return _if_3(_isIntegerValuedNumber_1(_operand), function () {
        return _raisedToInteger_2(_self, _Integer_1(_operand));
      }, function () {
        return _if_3(_isNegative_1(_self), function () {
          return _circumflexAccent_2(_Complex_2(_self, 0.0), _operand);
        }, function () {
          return _raisedToFloat_2(_self, _operand);
        });
      });
    }, function () {
      return _adaptToNumberAndApply_3(_operand, _self, _power_2);
    });
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mbG9hdFN0cmluZygxMEwpCgl9",
  function (_self) {
    return _floatString_2(_self, 10n);
  },
], [
  ["printStringToAtMostPlaces"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmlzSW50ZWdlclZhbHVlZE51bWJlci5pZiB7CgkJCXNlbGYucHJpbnRTdHJpbmcKCQl9IHsKCQkJc2VsZi5kZWNpbWFsU3RyaW5nVG9TY2FsZShhbkludGVnZXIpCgkJfQoJfQ==",
  function (_self, _anInteger) {
    return _if_3(_isIntegerValuedNumber_1(_self), function () {
      return _printString_1(_self);
    }, function () {
      return _decimalStringToScale_2(_self, _anInteger);
    });
  },
], [
  ["printStringWithCommas"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS50b0xvY2FsZVN0cmluZygnZW4tVVMnKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.toLocaleString("en-US");
  },
], [
  ["quotientFloat"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5xdW90aWVudEJ5KG9wZXJhbmQsIHRydW5jYXRlRmxvYXQvMSkKCX0=",
  function (_self, _operand) {
    return _quotientBy_3(_self, _operand, _truncateFloat_1);
  },
], [
  ["radixString"],
  ["self", "radix"],
  "eyA6c2VsZiBTbWFsbEludGVnZXIgOnJhZGl4IFNtYWxsSW50ZWdlciB8CgkJKHJhZGl4ID0gMTBMKS5pZiB7CgkJCXNlbGYucHJpbnRTdHJpbmcKCQl9IHsKCQkJbGV0IHVuc2lnbmVkQW5zd2VyID0gJyViJScuZm9ybWF0KAoJCQkJWwoJCQkJCXJhZGl4LmludGVnZXJTdHJpbmcoMTBMKSwKCQkJCQlzZWxmLmFicy5pbnRlZ2VyU3RyaW5nKHJhZGl4KQoJCQkJXQoJCQkpOwoJCQlzZWxmLmlzTmVnYXRpdmUuaWYgewoJCQkJJy0nICsrIHVuc2lnbmVkQW5zd2VyCgkJCX0gewoJCQkJdW5zaWduZWRBbnN3ZXIKCQkJfQoJCX0KCX0=",
  function (_self, _radix) {
    _self = _SmallInteger_1(_self);
    _radix = _SmallInteger_1(_radix);
    return _if_3(_equalsSign_2(_radix, 10n), function () {
      return _printString_1(_self);
    }, function () {
      let _unsignedAnswer = _format_2("%b%", [
        _integerString_2(_radix, 10n),
        _integerString_2(_abs_1(_self), _radix),
      ]);
      return _if_3(_isNegative_1(_self), function () {
        return _plusSignPlusSign_2("-", _unsignedAnswer);
      }, function () {
        return _unsignedAnswer;
      });
    });
  },
], [
  ["raisedToFloat"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNGbG9hdChwMikpIHsKCQkJcmV0dXJuIE1hdGgucG93KHAxLCBwMik7CgkJfQoJCT4KCQknRmxvYXQ+PnJhaXNlZFRvRmxvYXQ6IG5vdCBGbG9hdCcuZXJyb3IKCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      return Math.pow(p1, p2);
    }
    return _error_1("Float>>raisedToFloat: not Float");
  },
], [
  ["raisedToPositiveInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCBTbWFsbEludGVnZXIgfAoJCXNlbGYudW5jaGVja2VkUG93ZXIob3BlcmFuZCkKCX0=",
  function (_self, _operand) {
    _operand = _SmallInteger_1(_operand);
    return _uncheckedPower_2(_self, _operand);
  },
], [
  ["randomReal"],
  ["max", "shape"],
  "eyA6bWF4IDpzaGFwZSB8CgkJc3lzdGVtLnJhbmRvbVJlYWwoWzAsIG1heF0sIHNoYXBlKQoJfQ==",
  function (_max, _shape) {
    return _randomReal_3(_system, [0n, _max], _shape);
  },
], [
  ["randomReal"],
  ["max"],
  "eyA6bWF4IHwKCQlzeXN0ZW0ucmFuZG9tUmVhbChbMCwgbWF4XSwgW10pCgl9",
  function (_max) {
    return _randomReal_3(_system, [0n, _max], []);
  },
], [
  ["randomRealBipolar"],
  ["max"],
  "eyA6bWF4IHwKCQlzeXN0ZW0ucmFuZG9tUmVhbChbbWF4Lm5lZ2F0ZSwgbWF4XSwgW10pCgl9",
  function (_max) {
    return _randomReal_3(_system, [_negate_1(_max), _max], []);
  },
], [
  ["randomSmallIntegerBipolar"],
  ["max"],
  "eyA6bWF4IHwKCQlzeXN0ZW0ucmFuZG9tU21hbGxJbnRlZ2VyKFttYXgubmVnYXRlLCBtYXhdLCBbXSkKCX0=",
  function (_max) {
    return _randomSmallInteger_3(_system, [_negate_1(_max), _max], []);
  },
], [
  ["realDigits"],
  ["self", "base", "size"],
  "eyA6c2VsZiA6YmFzZSA6c2l6ZSB8CgkJKGJhc2UgIT0gMTApLmlmIHsKCQkJc2VsZi5lcnJvcignRmxvYXQ+PnJlYWxEaWdpdHM6IG5vdCBpbXBsZW1lbnRlZCB1bmxlc3MgYmFzZT0xMCcpCgkJfSB7CgkJCWxldCB4ID0gc2VsZi5hYnM7CgkJCSh4ID0gMCkuaWYgewoJCQkJW0xpc3Qoc2l6ZSwgMC4wKSwgMS4wXQoJCQl9IHsKCQkJCWxldCBleHBvbmVudCA9ICh4LmxvZzEwICsgMS4wKS5yb3VuZDsKCQkJCVsKCQkJCQkoCgkJCQkJCSh4ICogKDEwLjAgXiAoc2l6ZSAtIGV4cG9uZW50KSkpCgkJCQkJCS5yb3VuZAoJCQkJCQkuaW50ZWdlckRpZ2l0cygxMEwsIHNpemUpCgkJCQkJKSwKCQkJCQlleHBvbmVudAoJCQkJXQoJCQl9CgkJfQoJfQ==",
  function (_self, _base, _size) {
    return _if_3(_exclamationMarkEqualsSign_2(_base, 10n), function () {
      return _error_2(
        _self,
        "Float>>realDigits: not implemented unless base=10",
      );
    }, function () {
      let _x = _abs_1(_self);
      return _if_3(_equalsSign_2(_x, 0n), function () {
        return [_List_2(_size, 0.0), 1.0];
      }, function () {
        let _exponent = _round_1(_plusSign_2(_log10_1(_x), 1.0));
        return [
          _integerDigits_3(
            _round_1(
              _asterisk_2(
                _x,
                _circumflexAccent_2(10.0, _hyphenMinus_2(_size, _exponent)),
              ),
            ),
            10n,
            _size,
          ),
          _exponent,
        ];
      });
    });
  },
], [
  ["realExponent"],
  ["x", "b"],
  "eyA6eCA6YiB8CgkJeC5hYnMubG9nKGIpCgl9",
  function (_x, _b) {
    return _log_2(_abs_1(_x), _b);
  },
], [
  ["remainder", "reverseSolidusReverseSolidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNGbG9hdChwMikpIHsKCQkJcmV0dXJuIHAxICUgcDI7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCByZW1haW5kZXIvMikKCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      return p1 % p2;
    }
    return _adaptToNumberAndApply_3(_operand, _self, _remainder_2);
  },
], [
  ["replaceNaN"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJeC5pc05hTi5pZiB7CgkJCXkKCQl9IHsKCQkJeAoJCX0KCX0=",
  function (_x, _y) {
    return _if_3(_isNaN_1(_x), function () {
      return _y;
    }, function () {
      return _x;
    });
  },
], [
  ["round"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBJbnRlZ2VyfEZsb2F0ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gTnVtYmVyLmlzRmluaXRlKHAxKSA/IEJpZ0ludChNYXRoLnJvdW5kKHAxKSkgOiBwMTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return Number.isFinite(p1) ? BigInt(Math.round(p1)) : p1;
  },
], [
  ["roundFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGgucm91bmQocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return Math.round(p1);
  },
], [
  ["roundTiesEven"],
  ["n"],
  "eyA6biB8CgkJKG4uZnJhY3Rpb25hbFBhcnQuYWJzID0gMC41KS5pZiB7CgkJCTJMICogKG4gLyAyLjApLnJvdW5kCgkJfSB7CgkJCW4ucm91bmQKCQl9Cgl9",
  function (_n) {
    return _if_3(
      _equalsSign_2(_abs_1(_fractionalPart_1(_n)), 0.5),
      function () {
        return _asterisk_2(2n, _round_1(_solidus_2(_n, 2.0)));
      },
      function () {
        return _round_1(_n);
      },
    );
  },
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["sign"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGguc2lnbihwMSk7CgkJPgoJCS8qCgkJKHNlbGYgPCAwKS5pZiB7CgkJCS0xCgkJfSB7CgkJCShzZWxmID4gMCkuaWYgewoJCQkJMQoJCQl9IHsKCQkJCTAKCQkJfQoJCX0KCQkqLwoJfQ==",
  function (_self) {
    const p1 = _self;
    return Math.sign(p1);
  },
], [
  ["signExponentMantissa"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogRmxvYXQgLT4gRmxvYXRbXSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgZmxvYXRBcnJheSA9IG5ldyBGbG9hdDY0QXJyYXkoMSk7CgkJY29uc3QgYnl0ZUFycmF5ID0gbmV3IFVpbnQ4QXJyYXkoZmxvYXRBcnJheS5idWZmZXIpOwoJCWZsb2F0QXJyYXlbMF0gPSBwMTsKCQljb25zdCBzaWduID0gYnl0ZUFycmF5WzddID4+IDc7CgkJY29uc3QgZXhwb25lbnQgPSAoKGJ5dGVBcnJheVs3XSAmIDB4N2YpIDw8IDQgfCBieXRlQXJyYXlbNl0gPj4gNCkgLSAweDNmZjsKCQlieXRlQXJyYXlbN10gPSAweDNmOwoJCWJ5dGVBcnJheVs2XSB8PSAweGYwOwoJCXJldHVybiBbc2lnbiwgZXhwb25lbnQsIGZsb2F0QXJyYXlbMF1dOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    const floatArray = new Float64Array(1);
    const byteArray = new Uint8Array(floatArray.buffer);
    floatArray[0] = p1;
    const sign = byteArray[7] >> 7;
    const exponent = ((byteArray[7] & 0x7f) << 4 | byteArray[6] >> 4) - 0x3ff;
    byteArray[7] = 0x3f;
    byteArray[6] |= 0xf0;
    return [sign, exponent, floatArray[0]];
  },
], [
  ["signedPower", "circumflexAccentAsterisk"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNGbG9hdChwMikpIHsKCQkJaWYgKHAxIDwgMCkgewoJCQkJcmV0dXJuIDAuMCAtIE1hdGgucG93KDAuMCAtIHAxLCBwMik7CgkJCX0gewoJCQkJcmV0dXJuIE1hdGgucG93KHAxLCBwMik7CgkJCX0KCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIHNpZ25lZFBvd2VyLzIpCgl9",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      if (p1 < 0) {
        return 0.0 - Math.pow(0.0 - p1, p2);
      }
      {
        return Math.pow(p1, p2);
      }
    }
    return _adaptToNumberAndApply_3(_operand, _self, _signedPower_2);
  },
], [
  ["squareRoot", "sqrt"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc05lZ2F0aXZlLmlmIHsKCQkJQ29tcGxleChzZWxmLCAwLjApLnNxcnQKCQl9IHsKCQkJc2VsZi51bmNoZWNrZWRTcXVhcmVSb290CgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isNegative_1(_self), function () {
      return _sqrt_1(_Complex_2(_self, 0.0));
    }, function () {
      return _uncheckedSquareRoot_1(_self);
    });
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmludFN0cmluZwoJfQ==",
  function (_self) {
    return _printString_1(_self);
  },
], [
  ["subtract", "hyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNGbG9hdChwMikpIHsKCQkJcmV0dXJuIHAxIC0gcDI7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBzdWJ0cmFjdC8yKQoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      return p1 - p2;
    }
    return _adaptToNumberAndApply_3(_operand, _self, _subtract_2);
  },
], [
  ["surd"],
  ["x", "n"],
  "eyA6eCA6biB8CgkJKHggPCAwKS5pZiB7CgkJCTAgLSBzdXJkKDAgLSB4LCBuKQoJCX0gewoJCQl4IF4gRmxvYXQoMSAvIG4pCgkJfQoJfQ==",
  function (_x, _n) {
    return _if_3(_lessThanSign_2(_x, 0n), function () {
      return _hyphenMinus_2(0n, _surd_2(_hyphenMinus_2(0n, _x), _n));
    }, function () {
      return _circumflexAccent_2(_x, _Float_1(_solidus_2(1n, _n)));
    });
  },
], [
  ["times", "asterisk"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNGbG9hdChwMikpIHsKCQkJcmV0dXJuIHAxICogcDI7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCB0aW1lcy8yKQoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsFloat(p2)) {
      return p1 * p2;
    }
    return _adaptToNumberAndApply_3(_operand, _self, _times_2);
  },
], [
  ["truncateFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBJbnRlZ2VyfEZsb2F0ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gTWF0aC50cnVuYyhwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Math.trunc(p1);
  },
], [
  ["uncheckedBitAnd"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNCaXR3aXNlRmxvYXQocDEpICYmIHNsLmlzSnNCaXR3aXNlRmxvYXQocDIpKSB7CgkJCXJldHVybiBwMSAmIHAyOwoJCX0KCQk+CgkJc2VsZi5lcnJvcignRmxvYXQ+PmJpdEFuZDogbm90IGJpdHdpc2UnLCBbb3BlcmFuZF0pCgl9",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsBitwiseFloat(p1) && sl.isJsBitwiseFloat(p2)) {
      return p1 & p2;
    }
    return _error_3(_self, "Float>>bitAnd: not bitwise", [_operand]);
  },
], [
  ["uncheckedBitOr"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNCaXR3aXNlRmxvYXQocDEpICYmIHNsLmlzSnNCaXR3aXNlRmxvYXQocDIpKSB7CgkJCXJldHVybiBwMSB8IHAyOwoJCX0KCQk+CgkJc2VsZi5lcnJvcignRmxvYXQ+PmJpdE9yOiBub3QgYml0d2lzZScsIFtvcGVyYW5kXSkKCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsBitwiseFloat(p1) && sl.isJsBitwiseFloat(p2)) {
      return p1 | p2;
    }
    return _error_3(_self, "Float>>bitOr: not bitwise", [_operand]);
  },
], [
  ["uncheckedBitShiftLeft"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNCaXR3aXNlRmxvYXQocDEpICYmIHNsLmlzSnNCaXR3aXNlRmxvYXQocDIpKSB7CgkJCXJldHVybiBwMSA8PCBwMjsKCQl9CgkJPgoJCXNlbGYuZXJyb3IoJ0Zsb2F0Pj5iaXRTaGlmdExlZnQ6IG5vdCBiaXR3aXNlJywgW29wZXJhbmRdKQoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsBitwiseFloat(p1) && sl.isJsBitwiseFloat(p2)) {
      return p1 << p2;
    }
    return _error_3(_self, "Float>>bitShiftLeft: not bitwise", [_operand]);
  },
], [
  ["uncheckedBitShiftRight"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNCaXR3aXNlRmxvYXQocDEpICYmIHNsLmlzSnNCaXR3aXNlRmxvYXQocDIpKSB7CgkJCXJldHVybiBwMSA+PiBwMjsKCQl9CgkJPgoJCXNlbGYuZXJyb3IoJ0Zsb2F0Pj5iaXRTaGlmdFJpZ2h0OiBub3QgYml0d2lzZScsIFtvcGVyYW5kXSkKCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsBitwiseFloat(p1) && sl.isJsBitwiseFloat(p2)) {
      return p1 >> p2;
    }
    return _error_3(_self, "Float>>bitShiftRight: not bitwise", [_operand]);
  },
], [
  ["uncheckedBitShiftRightUnsigned"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNCaXR3aXNlRmxvYXQocDEpICYmIHNsLmlzSnNCaXR3aXNlRmxvYXQocDIpKSB7CgkJCXJldHVybiBwMSA+Pj4gcDI7CgkJfQoJCT4KCQlzZWxmLmVycm9yKCdGbG9hdD4+Yml0U2hpZnRSaWdodFVuc2lnbmVkOiBub3QgYml0d2lzZScsIFtvcGVyYW5kXSkKCX0=",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsBitwiseFloat(p1) && sl.isJsBitwiseFloat(p2)) {
      return p1 >>> p2;
    }
    return _error_3(_self, "Float>>bitShiftRightUnsigned: not bitwise", [
      _operand,
    ]);
  },
], [
  ["uncheckedBitXor"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKHNsLmlzSnNCaXR3aXNlRmxvYXQocDEpICYmIHNsLmlzSnNCaXR3aXNlRmxvYXQocDIpKSB7CgkJCXJldHVybiBwMSBeIHAyOwoJCX0KCQk+CgkJc2VsZi5lcnJvcignRmxvYXQ+PmJpdFhvcjogbm90IGJpdHdpc2UnLCBbb3BlcmFuZF0pCgl9",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (sl.isJsBitwiseFloat(p1) && sl.isJsBitwiseFloat(p2)) {
      return p1 ^ p2;
    }
    return _error_3(_self, "Float>>bitXor: not bitwise", [_operand]);
  },
], [
  ["uncheckedCountLeadingZeroes"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJaWYgKHNsLmlzSnNCaXR3aXNlRmxvYXQocDEpKSB7CgkJCXJldHVybiBNYXRoLmNsejMyKHAxKTsKCQl9CgkJPgoJCXNlbGYuZXJyb3IoJ0Zsb2F0Pj51bmNoZWNrZWRDb3VudExlYWRpbmdaZXJvZXMnKQoJfQ==",
  function (_self) {
    const p1 = _self;
    if (sl.isJsBitwiseFloat(p1)) {
      return Math.clz32(p1);
    }
    return _error_2(_self, "Float>>uncheckedCountLeadingZeroes");
  },
], [
  ["uncheckedCountTrailingZeroes"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWxldCBwMSA9IF9zZWxmOwoJCXAxID4+Pj0gMC4wOwoJCWlmIChwMSA9PT0gMC4wKSB7CgkJCXJldHVybiAzMi4wOwoJCX0KCQlwMSAmPSAtcDE7CgkJcmV0dXJuIDMxLjAgLSBNYXRoLmNsejMyKHAxKTsKCQk+Cgl9",
  function (_self) {
    let p1 = _self;
    p1 >>>= 0.0;
    if (p1 === 0.0) {
      return 32.0;
    }
    p1 &= -p1;
    return 31.0 - Math.clz32(p1);
  },
], [
  ["uncheckedDivide"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJcmV0dXJuIHAxIC8gcDI7CgkJPgoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return p1 / p2;
  },
], [
  ["uncheckedFloatString"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBJbnRlZ2VyKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJaWYgKE9iamVjdC5pcyhwMSwgLTAuMCkpIHsKCQkJcmV0dXJuICItMCIKCQl9OwoJCWlmIChOdW1iZXIuaXNGaW5pdGUocDEpKSB7CgkJCXJldHVybiBwMS50b1N0cmluZyhOdW1iZXIocDIpKS50b1VwcGVyQ2FzZSgpOwoJCX07CgkJcmV0dXJuIHAxLnRvU3RyaW5nKCk7CgkJPgoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    if (Object.is(p1, -0.0)) {
      return "-0";
    }
    if (Number.isFinite(p1)) {
      return p1.toString(Number(p2)).toUpperCase();
    }
    return p1.toString();
  },
], [
  ["uncheckedIeeeRemainder"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBkaXZpZGVuZCA9IF9zZWxmOwoJCWNvbnN0IGRpdmlzb3IgPSBfb3BlcmFuZDsKCQlpZiAoT2JqZWN0LmlzKGRpdmlzb3IsIDAuMCkKCQkJfHwgIU51bWJlci5pc0Zpbml0ZShkaXZpZGVuZCkKCQkJfHwgTnVtYmVyLmlzTmFOKGRpdmlkZW5kKQoJCQl8fCBOdW1iZXIuaXNOYU4oZGl2aXNvcikKCQkpIHsKCQkJcmV0dXJuIE5hTjsKCQl9CgkJaWYgKCFOdW1iZXIuaXNGaW5pdGUoZGl2aXNvcikKCQkJfHwgT2JqZWN0LmlzKGRpdmlkZW5kLCAwLjApCgkJKSB7CgkJCXJldHVybiBkaXZpZGVuZDsKCQl9CgkJY29uc3QgZXhhY3RRdW90aWVudCA9IGRpdmlkZW5kIC8gZGl2aXNvcjsKCQlsZXQgcm91bmRlZFF1b3RpZW50ID0gTWF0aC5yb3VuZChleGFjdFF1b3RpZW50KTsKCQlpZiAoTWF0aC5hYnMoZXhhY3RRdW90aWVudCAtIHJvdW5kZWRRdW90aWVudCkgPT09IDAuNSkgewoJCQlpZiAocm91bmRlZFF1b3RpZW50ICUgMi4wICE9PSAwLjApIHsKCQkJCXJvdW5kZWRRdW90aWVudCA9IHJvdW5kZWRRdW90aWVudCArIChleGFjdFF1b3RpZW50ID4gcm91bmRlZFF1b3RpZW50ID8gMS4wIDogLTEuMCk7CgkJCX0KCQl9CgkJY29uc3QgcmVtYWluZGVyID0gZGl2aWRlbmQgLSAoZGl2aXNvciAqIHJvdW5kZWRRdW90aWVudCk7CgkJcmV0dXJuIHJlbWFpbmRlcjsKCQk+Cgl9",
  function (_self, _operand) {
    const dividend = _self;
    const divisor = _operand;
    if (
      Object.is(divisor, 0.0) ||
      !Number.isFinite(dividend) ||
      Number.isNaN(dividend) ||
      Number.isNaN(divisor)
    ) {
      return NaN;
    }
    if (
      !Number.isFinite(divisor) ||
      Object.is(dividend, 0.0)
    ) {
      return dividend;
    }
    const exactQuotient = dividend / divisor;
    let roundedQuotient = Math.round(exactQuotient);
    if (Math.abs(exactQuotient - roundedQuotient) === 0.5) {
      if (roundedQuotient % 2.0 !== 0.0) {
        roundedQuotient = roundedQuotient +
          (exactQuotient > roundedQuotient ? 1.0 : -1.0);
      }
    }
    const remainder = dividend - (divisor * roundedQuotient);
    return remainder;
  },
], [
  ["uncheckedPower"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0LCBGbG9hdCkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJcmV0dXJuIE1hdGgucG93KHAxLCBwMik7CgkJPgoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return Math.pow(p1, p2);
  },
], [
  ["uncheckedSquareRoot"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIE1hdGguc3FydChwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Math.sqrt(p1);
  },
], [
  ["unsigned32BitWordList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEZsb2F0KSAtPiBGbG9hdFtdICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBmNjQgPSBuZXcgRmxvYXQ2NEFycmF5KDEpOwoJCWNvbnN0IHUzMiA9IG5ldyBVaW50MzJBcnJheShmNjQuYnVmZmVyKTsKCQlmNjRbMF0gPSBwMTsKCQlyZXR1cm4gW3UzMlswXSwgdTMyWzFdXTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    const f64 = new Float64Array(1);
    const u32 = new Uint32Array(f64.buffer);
    f64[0] = p1;
    return [u32[0], u32[1]];
  },
], [
  ["xorShift32"],
  ["n", "shape"],
  "eyA6biA6c2hhcGUgfAoJCWxldCBrID0gc2hhcGUucHJvZHVjdDsKCQlbMTNMLCAxN0wsIDVMXS54b3JTaGlmdDMyLm5lc3RMaXN0KG4sIGspLnJlc2hhcGUoc2hhcGUpCgl9",
  function (_n, _shape) {
    let _k = _product_1(_shape);
    return _reshape_2(
      _nestList_3(_xorShift32_1([13n, 17n, 5n]), _n, _k),
      _shape,
    );
  },
], [["zero"], ["unused"], "eyA6dW51c2VkIHwKCQkwLjAKCX0=", function (_unused) {
  return 0.0;
}]]);
_declareMethodList_3(["@Collection"], "Float", [[
  ["isNaN"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGlzTmFOLzEpCgl9",
  function (_self) {
    return _collect_2(_self, _isNaN_1);
  },
]]);
_declareMethodList_3(["String"], "Float", [[
  ["isRadixIntegerString"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYuaXNFbXB0eS5pZiB7CgkJCWZhbHNlCgkJfSB7CgkJCXJhZGl4LmNhc2VPZigKCQkJCVsKCQkJCQkyTCAtPiB7CgkJCQkJCXNlbGYubWF0Y2hlc1JlZ3VsYXJFeHByZXNzaW9uKCdeWzAtMSstXSskJykKCQkJCQl9LAoJCQkJCTRMIC0+IHsKCQkJCQkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bMC0zKy1dKyQnKQoJCQkJCX0sCgkJCQkJOEwgLT4gewoJCQkJCQlzZWxmLm1hdGNoZXNSZWd1bGFyRXhwcmVzc2lvbignXlswLTcrLV0rJCcpCgkJCQkJfSwKCQkJCQkxMEwgLT4gewoJCQkJCQlzZWxmLm1hdGNoZXNSZWd1bGFyRXhwcmVzc2lvbignXlswLTkrLV0rJCcpCgkJCQkJfSwKCQkJCQkxNkwgLT4gewoJCQkJCQlzZWxmLm1hdGNoZXNSZWd1bGFyRXhwcmVzc2lvbignXlswLTlBLUZhLWYrLV0rJCcpCgkJCQkJfQoJCQkJXQoJCQkpIHsKCQkJCWxldCBjID0gc2VsZi5jaGFyYWN0ZXJzOwoJCQkJKAoJCQkJCWNbMV0gPSAnLScgfCB7CgkJCQkJCWNbMV0gPSAnKycKCQkJCQl9CgkJCQkpLmlmVHJ1ZSB7CgkJCQkJYy5yZW1vdmVBdCEoMSkKCQkJCX07CgkJCQljLmNvbGxlY3QoZGlnaXRWYWx1ZS8xKS5hbGxUcnVlIHsgOmVhY2ggfAoJCQkJCWVhY2ggPj0gMEwgJiB7CgkJCQkJCWVhY2ggPCByYWRpeAoJCQkJCX0KCQkJCX0KCQkJfQoJCX0KCX0=",
  function (_self, _radix) {
    return _if_3(_isEmpty_1(_self), function () {
      return false;
    }, function () {
      return _caseOf_3(_radix, [
        _hyphenMinusGreaterThanSign_2(2n, function () {
          return _matchesRegularExpression_2(_self, "^[0-1+-]+$");
        }),
        _hyphenMinusGreaterThanSign_2(4n, function () {
          return _matchesRegularExpression_2(_self, "^[0-3+-]+$");
        }),
        _hyphenMinusGreaterThanSign_2(8n, function () {
          return _matchesRegularExpression_2(_self, "^[0-7+-]+$");
        }),
        _hyphenMinusGreaterThanSign_2(10n, function () {
          return _matchesRegularExpression_2(_self, "^[0-9+-]+$");
        }),
        _hyphenMinusGreaterThanSign_2(16n, function () {
          return _matchesRegularExpression_2(_self, "^[0-9A-Fa-f+-]+$");
        }),
      ], function () {
        let _c = _characters_1(_self);
        _ifTrue_2(
          _verticalLine_2(_equalsSign_2(_at_2(_c, 1n), "-"), function () {
            return _equalsSign_2(_at_2(_c, 1n), "+");
          }),
          function () {
            return _removeAtInPlace_2(_c, 1n);
          },
        );
        return _allTrue_2(_collect_2(_c, _digitValue_1), function (_each) {
          return _ampersand_2(
            _greaterThanSignEqualsSign_2(_each, 0n),
            function () {
              return _lessThanSign_2(_each, _radix);
            },
          );
        });
      });
    });
  },
], [
  ["parseDecimalNumeral"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlzZWxmLmlzRGVjaW1hbE51bWVyYWxTdHJpbmcuaWYgewoJCQlzZWxmLnVuY2hlY2tlZFBhcnNlRmxvYXQKCQl9IHsKCQkJZWxzZUNsYXVzZSgpCgkJfQoJfQ==",
  function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    );

    return _if_3(_isDecimalNumeralString_1(_self), function () {
      return _uncheckedParseFloat_1(_self);
    }, function () {
      return _elseClause_0();
    });
  },
], [
  ["parseDecimalNumeral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZURlY2ltYWxOdW1lcmFsIHsKCQkJc2VsZi5lcnJvcigncGFyc2VEZWNpbWFsTnVtZXJhbDogaW52YWxpZCBpbnB1dCcpCgkJfQoJfQ==",
  function (_self) {
    return _parseDecimalNumeral_2(_self, function () {
      return _error_2(_self, "parseDecimalNumeral: invalid input");
    });
  },
], [
  ["parseFloat"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlzZWxmLmlzRmxvYXRTdHJpbmcuaWYgewoJCQlzZWxmLnVuY2hlY2tlZFBhcnNlRmxvYXQKCQl9IHsKCQkJZWxzZUNsYXVzZSgpCgkJfQoJfQ==",
  function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    );

    return _if_3(_isFloatString_1(_self), function () {
      return _uncheckedParseFloat_1(_self);
    }, function () {
      return _elseClause_0();
    });
  },
], [
  ["parseFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZUZsb2F0IHsKCQkJc2VsZi5lcnJvcigncGFyc2VGbG9hdDogaW52YWxpZCBpbnB1dCcpCgkJfQoJfQ==",
  function (_self) {
    return _parseFloat_2(_self, function () {
      return _error_2(_self, "parseFloat: invalid input");
    });
  },
], [
  ["parseScientificNotation"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlzZWxmLmlzU2NpZW50aWZpY05vdGF0aW9uU3RyaW5nLmlmIHsKCQkJc2VsZi51bmNoZWNrZWRQYXJzZUZsb2F0CgkJfSB7CgkJCWVsc2VDbGF1c2UoKQoJCX0KCX0=",
  function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    );

    return _if_3(_isScientificNotationString_1(_self), function () {
      return _uncheckedParseFloat_1(_self);
    }, function () {
      return _elseClause_0();
    });
  },
], [
  ["parseScientificNotation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZVNjaWVudGlmaWNOb3RhdGlvbiB7CgkJCXNlbGYuZXJyb3IoJ3BhcnNlU2NpZW50aWZpY05vdGF0aW9uOiBpbnZhbGlkIGlucHV0JykKCQl9Cgl9",
  function (_self) {
    return _parseScientificNotation_2(_self, function () {
      return _error_2(_self, "parseScientificNotation: invalid input");
    });
  },
], [
  ["parseSexagesimal"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYuc3BsaXRPbignOycpOwoJCWxldCBbcCwgcV0gPSBbYSwgYl0uY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5zcGxpdE9uKCcsJykuY29sbGVjdChwYXJzZURlY2ltYWxJbnRlZ2VyLzEpCgkJfTsKCQlsZXQgW20sIG5dID0gW3AsIHFdLmNvbGxlY3Qoc2l6ZS8xKTsKCQkocCAqICg2MEwgXiAobSAtIDFMKS50b0J5KDBMLCAtMUwpKSkuc3VtICsgKHEgLyAoNjBMIF4gMUwudG8obikpKS5zdW0KCX0=",
  function (_self) {
    let __SplVar1 = _assertIsOfSize_2(_splitOn_2(_self, ";"), 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let __SplVar2 = _assertIsOfSize_2(
      _collect_2([_a, _b], function (_each) {
        return _collect_2(_splitOn_2(_each, ","), _parseDecimalInteger_1);
      }),
      2n,
    );
    let _p = _at_2(__SplVar2, 1n);
    let _q = _at_2(__SplVar2, 2n);
    let __SplVar3 = _assertIsOfSize_2(_collect_2([_p, _q], _size_1), 2n);
    let _m = _at_2(__SplVar3, 1n);
    let _n = _at_2(__SplVar3, 2n);
    return _plusSign_2(
      _sum_1(
        _asterisk_2(
          _p,
          _circumflexAccent_2(60n, _toBy_3(_hyphenMinus_2(_m, 1n), 0n, -1n)),
        ),
      ),
      _sum_1(_solidus_2(_q, _circumflexAccent_2(60n, _to_2(1n, _n)))),
    );
  },
], [
  ["parseSmallInteger"],
  ["self", "radix", "elseClause/0"],
  "eyA6c2VsZiA6cmFkaXggOmVsc2VDbGF1c2UvMCB8CgkJcmFkaXguaXNJbnRlZ2VyVmFsdWVkTnVtYmVyLmlmIHsKCQkJKAoJCQkJcmFkaXguaXNCZXR3ZWVuKDFMLCAzNkwpICYgewoJCQkJCXNlbGYuaXNSYWRpeEludGVnZXJTdHJpbmcocmFkaXgpCgkJCQl9CgkJCSkuaWYgewoJCQkJbGV0IGFuc3dlciA9IHNlbGYudW5jaGVja2VkUGFyc2VTbWFsbEludGVnZXIocmFkaXgpOwoJCQkJYW5zd2VyLmlzU21hbGxJbnRlZ2VyLmlmIHsKCQkJCQlhbnN3ZXIKCQkJCX0gewoJCQkJCWVsc2VDbGF1c2UoKQoJCQkJfQoJCQl9IHsKCQkJCWVsc2VDbGF1c2UoKQoJCQl9CgkJfSB7CgkJCWVsc2VDbGF1c2UoKQoJCX0KCX0=",
  function (_self, _radix, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _radix, _elseClause_0",
    );

    return _if_3(_isIntegerValuedNumber_1(_radix), function () {
      return _if_3(
        _ampersand_2(_isBetween_3(_radix, 1n, 36n), function () {
          return _isRadixIntegerString_2(_self, _radix);
        }),
        function () {
          let _answer = _uncheckedParseSmallInteger_2(_self, _radix);
          return _if_3(_isSmallInteger_1(_answer), function () {
            return _answer;
          }, function () {
            return _elseClause_0();
          });
        },
        function () {
          return _elseClause_0();
        },
      );
    }, function () {
      return _elseClause_0();
    });
  },
], [
  ["parseSmallInteger"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYucGFyc2VTbWFsbEludGVnZXIocmFkaXgpIHsKCQkJc2VsZi5lcnJvcigncGFyc2VTbWFsbEludGVnZXI6IGludmFsaWQgaW5wdXQnLCBbcmFkaXhdKQoJCX0KCX0=",
  function (_self, _radix) {
    return _parseSmallInteger_3(_self, _radix, function () {
      return _error_3(_self, "parseSmallInteger: invalid input", [_radix]);
    });
  },
], [
  ["uncheckedParseFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBOdW1iZXIucGFyc2VGbG9hdChwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Number.parseFloat(p1);
  },
], [
  ["uncheckedParseSmallInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgSW50ZWdlcikgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJcmV0dXJuIE51bWJlci5wYXJzZUludChwMSwgTnVtYmVyKHAyKSk7CgkJPgoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return Number.parseInt(p1, Number(p2));
  },
]]);
_declareMethodList_3(["List"], "Float", [[
  ["fromSignExponentMantissa"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtzLCBlLCBtXSA9IHNlbGY7CgkJKC0xTCBeIHMpICogRmxvYXQoMkwgXiBlKSAqIG0KCX0=",
  function (_self) {
    let __SplVar4 = _assertIsOfSize_2(_self, 3n);
    let _s = _at_2(__SplVar4, 1n);
    let _e = _at_2(__SplVar4, 2n);
    let _m = _at_2(__SplVar4, 3n);
    return _asterisk_2(
      _asterisk_2(
        _circumflexAccent_2(-1n, _s),
        _Float_1(_circumflexAccent_2(2n, _e)),
      ),
      _m,
    );
  },
]]);
