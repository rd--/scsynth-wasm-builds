/*  Requires: List Float String  */

_declareType_6(
  "Integer",
  true,
  "Integer",
  [
    "@Object",
    "@Copy",
    "@Store",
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCU51bWJlcihfc2VsZikKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.float(
      Number(_self),
    );
  }, ["self"]),
], [
  ["Integer", "L"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["SmallInteger", "integerToSmallInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NtYWxsSW50ZWdlclZhbHVlZE51bWJlci5pZiB7CgkJCUZsb2F0KHNlbGYpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0ludGVnZXI+PlNtYWxsSW50ZWdlcjogbm90IHNtYWxsIGludGVnZXInKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSmallIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Float_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Integer>>SmallInteger: not small integer");
      }, []),
    );
  }, ["self"]),
], [
  ["adaptToNumberAndApply"],
  ["self", "aNumber", "aFunction/2"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzIgfAoJCS8qIE1vZGVsOiBTbWFsbEludGVnZXIgfCBJbnRlZ2VyICovCgkJYUZ1bmN0aW9uKGFOdW1iZXIsIEZsb2F0KHNlbGYpKQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aNumber, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_aNumber, _Float_1(_self));
  }, ["self", "aNumber", "aFunction/2"]),
], [
  ["bitAnd"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZiAoc2wuaXNJbnRlZ2VyKF9vcGVyYW5kKSkgewoJCQlyZXR1cm4gc2wuaW50ZWdlcigKCQkJCV9zZWxmICYgX29wZXJhbmQKCQkJKTsKCQl9OwoJCT4KCQlvcGVyYW5kLmFkYXB0VG9JbnRlZ2VyQW5kQXBwbHkoc2VsZiwgYml0QW5kLzIpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return sl.integer(
        _self & _operand,
      );
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _bitAnd_2);
  }, ["self", "operand"]),
], [
  ["bitNot"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaW50ZWdlcigKCQkJfl9zZWxmCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.integer(
      ~_self,
    );
  }, ["self"]),
], [
  ["bitOr"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0ludGVnZXIoX29wZXJhbmQpKSB7CgkJCXJldHVybiBzbC5pbnRlZ2VyKAoJCQkJX3NlbGYgfCBfb3BlcmFuZAoJCQkpOwoJCX0KCQk+CgkJb3BlcmFuZC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIGJpdE9yLzIpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return sl.integer(
        _self | _operand,
      );
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _bitOr_2);
  }, ["self", "operand"]),
], [
  ["bitShiftLeft", "lessThanSignLessThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJLyogTW9kZWw6IFNtYWxsSW50ZWdlciB8IEludGVnZXIgKi8KCQk8cHJpbWl0aXZlOgoJCWlmKHNsLmlzSW50ZWdlcihfb3BlcmFuZCkpIHsKCQkJcmV0dXJuIHNsLmludGVnZXIoCgkJCQlfc2VsZiA8PCBfb3BlcmFuZAoJCQkpOwoJCX0KCQk+CgkJb3BlcmFuZC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIGJpdFNoaWZ0TGVmdC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return sl.integer(
        _self << _operand,
      );
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _bitShiftLeft_2);
  }, ["self", "operand"]),
], [
  ["bitShiftRight", "greaterThanSignGreaterThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJLyogTW9kZWw6IFNtYWxsSW50ZWdlciB8IEludGVnZXIgKi8KCQk8cHJpbWl0aXZlOgoJCWlmKHNsLmlzSW50ZWdlcihfb3BlcmFuZCkpIHsKCQkJcmV0dXJuIHNsLmludGVnZXIoCgkJCQlfc2VsZiA+PiBfb3BlcmFuZAoJCQkpOwoJCX0KCQk+CgkJb3BlcmFuZC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIGJpdFNoaWZ0UmlnaHQvMikKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return sl.integer(
        _self >> _operand,
      );
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _bitShiftRight_2);
  }, ["self", "operand"]),
], [
  ["bitXor"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0ludGVnZXIoX29wZXJhbmQpKSB7CgkJCXJldHVybiBzbC5pbnRlZ2VyKAoJCQkJX3NlbGYgXiBfb3BlcmFuZAoJCQkpOwoJCX0KCQk+CgkJb3BlcmFuZC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIGJpdFhvci8yKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return sl.integer(
        _self ^ _operand,
      );
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _bitXor_2);
  }, ["self", "operand"]),
], [
  ["ceiling"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["ceilingQuotient"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJKGIgPCAwTCkuaWZUcnVlIHsKCQkJYSA6PSAtYTsKCQkJYiA6PSAtYgoJCX07CgkJbGV0IHEgPSBhIC8vIGI7CgkJbGV0IHIgPSBhIFxcIGI7CgkJKHIgPiAwTCkuaWYgewoJCQlxICsgMUwKCQl9IHsKCQkJcQoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    _ifTrue_2(
      _lessThanSign_2(_b, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        _a = _negate_1(_a);
        return _b = _negate_1(_b);
      }, []),
    );
    let _q = _solidusSolidus_2(_a, _b);
    let _r = _reverseSolidusReverseSolidus_2(_a, _b);
    return _if_3(
      _greaterThanSign_2(_r, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_q, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _q;
      }, []),
    );
  }, ["a", "b"]),
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyU3RyaW5nKDEwKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerString_2(_self, 10n);
  }, ["self"]),
], [
  ["countLeadingZeroes"],
  ["self", "base", "wordSize"],
  "eyA6c2VsZiA6YmFzZSA6d29yZFNpemUgfAoJCXNlbGYuaW50ZWdlckRpZ2l0cyhiYXNlLCB3b3JkU2l6ZSkudGFrZVdoaWxlKGlzWmVyby8xKS5zaXplCgl9",
  sl.annotateFunction(function (_self, _base, _wordSize) {
    /* Statements */
    return _size_1(
      _takeWhile_2(_integerDigits_3(_self, _base, _wordSize), _isZero_1),
    );
  }, ["self", "base", "wordSize"]),
], [
  ["decimalPeriod"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkwTAoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 0n;
  }, ["unused"]),
], [
  ["demoteInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NtYWxsSW50ZWdlclZhbHVlZE51bWJlci5pZiB7CgkJCUZsb2F0KHNlbGYpCgkJfSB7CgkJCXNlbGYKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSmallIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Float_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self"]),
], [
  ["denominator"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1n;
  }, ["self"]),
], [
  ["divide", "solidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJLyogTW9kZWw6IFNtYWxsSW50ZWdlciB8IEludGVnZXIgKi8KCQlvcGVyYW5kLmlzSW50ZWdlci5pZiB7CgkJCUZyYWN0aW9uKAoJCQkJc2VsZiwKCQkJCW9wZXJhbmQKCQkJKQoJCX0gewoJCQlvcGVyYW5kLmFkYXB0VG9JbnRlZ2VyQW5kQXBwbHkoc2VsZiwgZGl2aWRlLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _Fraction_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_operand, _self, _divide_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["floor"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["floorLog"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCShzZWxmIDw9IDBMKS5pZiB7CgkJCXNlbGYuZXJyb3IoJ0ludGVnZXI+PmZsb29yTG9nOiBpcyBvbmx5IGRlZmluZWQgZm9yIHggPiAwJywgW3JhZGl4XSkKCQl9IHsKCQkJc2VsZi5udW1iZXJPZkRpZ2l0c0luQmFzZShyYWRpeCkgLSAxTAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Integer>>floorLog: is only defined for x > 0", [
          _radix,
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_numberOfDigitsInBase_2(_self, _radix), 1n);
      }, []),
    );
  }, ["self", "radix"]),
], [
  ["floorQuotient"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbGV0IHEgPSBhIC8vIGI7CgkJbGV0IHIgPSBhIFxcIGI7CgkJKAoJCQlyICE9IDBMICYgewoJCQkJKChyIDwgMEwpICE9IChiIDwgMEwpKQoJCQl9CgkJKS5pZiAgewoJCQlxIC0gMUwKCQl9IHsKCQkJcQoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let _q = _solidusSolidus_2(_a, _b);
    let _r = _reverseSolidusReverseSolidus_2(_a, _b);
    return _if_3(
      _ampersand_2(
        _exclamationMarkEqualsSign_2(_r, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return (_exclamationMarkEqualsSign_2(
            _lessThanSign_2(_r, 0n),
            _lessThanSign_2(_b, 0n),
          ));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_q, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _q;
      }, []),
    );
  }, ["a", "b"]),
], [
  ["highBitOfInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCWxldCByZWFsTGVuZ3RoID0gc2VsZi5kaWdpdExlbmd0aDsKCQkJbGV0IGxhc3REaWdpdCA9IHNlbGYuZGlnaXRBdChyZWFsTGVuZ3RoKTsKCQkJewoJCQkJbGFzdERpZ2l0ID0gMEwKCQkJfS53aGlsZVRydWUgewoJCQkJcmVhbExlbmd0aCA6PSByZWFsTGVuZ3RoIC0gMUw7CgkJCQkocmVhbExlbmd0aCA9IDBMKS5pZlRydWUgewoJCQkJCTBMLnJldHVybgoJCQkJfQoJCQl9OwoJCQlsYXN0RGlnaXQuaGlnaEJpdE9mQnl0ZSArICg4TCAqIChyZWFsTGVuZ3RoIC0gMUwpKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      let _realLength = _digitLength_1(_self);
      let _lastDigit = _digitAt_2(_self, _realLength);
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_lastDigit, 0n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _realLength = _hyphenMinus_2(_realLength, 1n);
          return _ifTrue_2(
            _equalsSign_2(_realLength, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(0n);
            }, []),
          );
        }, []),
      );
      return _plusSign_2(
        _highBitOfByte_1(_lastDigit),
        _asterisk_2(8n, _hyphenMinus_2(_realLength, 1n)),
      );
    }, ["return/1"]));
  }, ["self"]),
], [
  ["integerChop"],
  ["self", "unused"],
  "eyA6c2VsZiA6dW51c2VkIHwKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _unused) {
    /* Statements */
    return _self;
  }, ["self", "unused"]),
], [
  ["integerChop"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["integerDigits"],
  ["self", "base", "numberOfDigits"],
  "eyA6c2VsZiA6YmFzZSA6bnVtYmVyT2ZEaWdpdHMgfAoJCXNlbGYuaW50ZWdlckRpZ2l0c0RpcmVjdEZvcm0oYmFzZSwgbnVtYmVyT2ZEaWdpdHMpCgl9",
  sl.annotateFunction(function (_self, _base, _numberOfDigits) {
    /* Statements */
    return _integerDigitsDirectForm_3(_self, _base, _numberOfDigits);
  }, ["self", "base", "numberOfDigits"]),
], [
  ["integerDigits"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXJhZGl4LmlzSW50ZWdlclZhbHVlZE51bWJlci5pZiB7CgkJCXJhZGl4LmlzQmV0d2VlbigyTCwgMzZMKS5pZiB7CgkJCQlzZWxmLmFicy5pbnRlZ2VyU3RyaW5nKHJhZGl4KS5jaGFyYWN0ZXJzLmRpZ2l0VmFsdWUKCQkJfSB7CgkJCQlyYWRpeC5jYXNlT2YoCgkJCQkJWwoJCQkJCQktMkwgLT4geyBzZWxmLm5lZ2FiaW5hcnlFeHBhbnNpb24gfSwKCQkJCQkJMUwgLT4geyBzZWxmLnVuYXJ5RXhwYW5zaW9uIH0KCQkJCQldCgkJCQkpIHsKCQkJCQlpbnRlZ2VyRGlnaXRzRGlyZWN0Rm9ybShzZWxmLCByYWRpeCkKCQkJCX0KCQkJfQoJCX0gewoJCQlyYWRpeC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIGludGVnZXJEaWdpdHMvMikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_radix),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isBetween_3(_radix, 2n, 36n),
          sl.annotateFunction(function () {
            /* Statements */
            return _digitValue_1(
              _characters_1(_integerString_2(_abs_1(_self), _radix)),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _caseOf_3(
              _radix,
              [
                _hyphenMinusGreaterThanSign_2(
                  -2n,
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _negabinaryExpansion_1(_self);
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  1n,
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _unaryExpansion_1(_self);
                  }, []),
                ),
              ],
              sl.annotateFunction(function () {
                /* Statements */
                return _integerDigitsDirectForm_2(_self, _radix);
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_radix, _self, _integerDigits_2);
      }, []),
    );
  }, ["self", "radix"]),
], [
  ["integerDigits"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyRGlnaXRzKDEwTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerDigits_2(_self, 10n);
  }, ["self"]),
], [
  ["integerDigitsDirectForm"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuaW50ZWdlckRpZ2l0c0RpcmVjdEZvcm1SZXZlcnNlRG8oYmFzZSkgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGRGaXJzdCEoZWFjaCkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    let _answer = [];
    _integerDigitsDirectFormReverseDo_3(
      _self,
      _base,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addFirstInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self", "base"]),
], [
  ["integerDigitsDirectForm"],
  ["self", "base", "numDigits"],
  "eyA6c2VsZiA6YmFzZSA6bnVtRGlnaXRzIHwKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi5pbnRlZ2VyRGlnaXRzRGlyZWN0Rm9ybVJldmVyc2VEbyhiYXNlLCBudW1EaWdpdHMpIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkRmlyc3QhKGVhY2gpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _base, _numDigits) {
    /* Statements */
    let _answer = [];
    _integerDigitsDirectFormReverseDo_4(
      _self,
      _base,
      _numDigits,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addFirstInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self", "base", "numDigits"]),
], [
  ["integerDigitsDirectFormReverseDo"],
  ["self", "base", "aFunction/1"],
  "eyA6c2VsZiA6YmFzZSA6YUZ1bmN0aW9uLzEgfAoJCWxldCB4ID0gc2VsZi5hYnM7CgkJewoJCQl4ID4gMEwKCQl9LndoaWxlVHJ1ZSB7CgkJCWFGdW5jdGlvbih4ICUgYmFzZSk7CgkJCXggOj0geCAvLyBiYXNlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _base, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _base, _aFunction_1",
    ); /* Statements */
    let _x = _abs_1(_self);
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_x, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _aFunction_1(_percentSign_2(_x, _base));
        return _x = _solidusSolidus_2(_x, _base);
      }, []),
    );
  }, ["self", "base", "aFunction/1"]),
], [
  ["integerDigitsDirectFormReverseDo"],
  ["self", "base", "numberOfDigits", "aFunction/1"],
  "eyA6c2VsZiA6YmFzZSA6bnVtYmVyT2ZEaWdpdHMgOmFGdW5jdGlvbi8xIHwKCQlsZXQgeCA9IHNlbGYuYWJzOwoJCW51bWJlck9mRGlnaXRzLnRpbWVzUmVwZWF0IHsKCQkJYUZ1bmN0aW9uKHggJSBiYXNlKTsKCQkJeCA6PSB4IC8vIGJhc2UKCQl9Cgl9",
  sl.annotateFunction(function (_self, _base, _numberOfDigits, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _base, _numberOfDigits, _aFunction_1",
    ); /* Statements */
    let _x = _abs_1(_self);
    return _timesRepeat_2(
      _numberOfDigits,
      sl.annotateFunction(function () {
        /* Statements */
        _aFunction_1(_percentSign_2(_x, _base));
        return _x = _solidusSolidus_2(_x, _base);
      }, []),
    );
  }, ["self", "base", "numberOfDigits", "aFunction/1"]),
], [
  ["integerLength"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYuaXNaZXJvLmlmIHsKCQkJMEwKCQl9IHsKCQkJc2VsZi5hYnMuaW50ZWdlclN0cmluZyhyYWRpeCkuc2l6ZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _size_1(_integerString_2(_abs_1(_self), _radix));
      }, []),
    );
  }, ["self", "radix"]),
], [
  ["integerLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyTGVuZ3RoKDEwTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerLength_2(_self, 10n);
  }, ["self"]),
], [
  ["integerLengthDirectForm"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYuaXNaZXJvLmlmIHsKCQkJMEwKCQl9IHsKCQkJbGV0IG4gPSAxTDsKCQkJbGV0IG0gPSBzZWxmLmFiczsKCQkJewoJCQkJbSA+PSAocmFkaXggXiBuKQoJCQl9LndoaWxlVHJ1ZSB7CgkJCQluIDo9IG4gKyAxTAoJCQl9OwoJCQluCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = 1n;
        let _m = _abs_1(_self);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _m,
              _circumflexAccent_2(_radix, _n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _n = _plusSign_2(_n, 1n);
          }, []),
        );
        return _n;
      }, []),
    );
  }, ["self", "radix"]),
], [
  ["integerSquareRoot", "isqrt"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQkvKiBodHRwczovL2dpdGh1Yi5jb20vQWlzc2UtMjU4L2JpZ2ludC1pc3FydCAqLwoJCWlmIChfc2VsZiA8IDJuKSB7CgkJCXJldHVybiBzbC5pbnRlZ2VyKF9zZWxmKTsKCQl9CgkJaWYgKF9zZWxmIDwgMTZuKSB7CgkJCXJldHVybiBzbC5pbnRlZ2VyKE1hdGguc3FydChOdW1iZXIoX3NlbGYpKSB8IDAuMCk7CgkJfQoJCWxldCB4MCwgeDE7CgkJaWYgKF9zZWxmIDwgNDUwMzU5OTYyNzM3MDQ5Nm4pIHsKCQkJeDEgPSBCaWdJbnQoTWF0aC5zcXJ0KE51bWJlcihfc2VsZikpIHwgMC4wKSAtIDNuOwoJCX0gZWxzZSB7CgkJCWNvbnN0IHZsZW4gPSBfc2VsZi50b1N0cmluZygpLmxlbmd0aDsKCQkJaWYgKCEodmxlbiAmIDEpKSB7CgkJCQl4MSA9IDEwbiAqKiAoQmlnSW50KHZsZW4gLyAyKSk7CgkJCX0gZWxzZSB7CgkJCQl4MSA9IDRuICogMTBuICoqIChCaWdJbnQoKHZsZW4gLyAyKSB8IDApKTsKCQkJfQoJCX0KCQlkbyB7CgkJCXgwID0geDE7CgkJCXgxID0gKChfc2VsZiAvIHgwKSArIHgwKSA+PiAxbjsKCQl9IHdoaWxlICgoeDAgIT09IHgxICYmIHgwICE9PSAoeDEgLSAxbikpKTsKCQlyZXR1cm4gc2wuaW50ZWdlcih4MCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    if (_self < 2n) {
      return sl.integer(_self);
    }
    if (_self < 16n) {
      return sl.integer(Math.sqrt(Number(_self)) | 0.0);
    }
    let x0, x1;
    if (_self < 4503599627370496n) {
      x1 = BigInt(Math.sqrt(Number(_self)) | 0.0) - 3n;
    } else {
      const vlen = _self.toString().length;
      if (!(vlen & 1)) {
        x1 = 10n ** (BigInt(vlen / 2));
      } else {
        x1 = 4n * 10n ** (BigInt((vlen / 2) | 0));
      }
    }
    do {
      x0 = x1;
      x1 = ((_self / x0) + x0) >> 1n;
    } while ((x0 !== x1 && x0 !== (x1 - 1n)));
    return sl.integer(x0);
  }, ["self"]),
], [
  ["integerString"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXJhZGl4LmlzSW50ZWdlclZhbHVlZE51bWJlci5pZiB7CgkJCXNlbGYudW5jaGVja2VkSW50ZWdlclN0cmluZyhyYWRpeCkKCQl9IHsKCQkJcmFkaXguYWRhcHRUb0ludGVnZXJBbmRBcHBseShzZWxmLCBpbnRlZ2VyU3RyaW5nLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_radix),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedIntegerString_2(_self, _radix);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_radix, _self, _integerString_2);
      }, []),
    );
  }, ["self", "radix"]),
], [
  ["integerString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyU3RyaW5nKDEwTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerString_2(_self, 10n);
  }, ["self"]),
], [
  ["isBitwise"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isByte"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oMEwsIDI1NUwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isBetween_3(_self, 0n, 255n);
  }, ["self"]),
], [
  ["isDyadicRational"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isEqual", "equalsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZiAoc2wuaXNJbnRlZ2VyKF9vcGVyYW5kKSkgewoJCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJCV9zZWxmID09PSBfb3BlcmFuZAoJCQkpOwoJCX07CgkJPgoJCW9wZXJhbmQuaXNOdW1iZXIgJiB7CgkJCW9wZXJhbmQuYWRhcHRUb0ludGVnZXJBbmRBcHBseShzZWxmLCBpc0VxdWFsLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return sl.boolean(
        _self === _operand,
      );
    }
    /* Statements */
    return _ampersand_2(
      _isNumber_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_operand, _self, _isEqual_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["isEven"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgJSAyTCkgPSAwTAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_percentSign_2(_self, 2n), 0n);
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
  ["isFinite"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isImmediate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkvKiBNb2RlbDogU21hbGxJbnRlZ2VyIHwgSW50ZWdlciAqLwoJCXRydWUKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isInteger", "isIntegerValuedNumber"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isLess", "lessThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZiAoc2wuaXNJbnRlZ2VyKF9vcGVyYW5kKSkgewoJCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJCV9zZWxmIDwgX29wZXJhbmQKCQkJKTsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb0ludGVnZXJBbmRBcHBseShzZWxmLCBpc0xlc3MvMikKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return sl.boolean(
        _self < _operand,
      );
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _isLess_2);
  }, ["self", "operand"]),
], [
  ["isLessOrEqual", "lessThanSignEqualsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0ludGVnZXIoX29wZXJhbmQpKSB7CgkJCXJldHVybiBfc2VsZiA8PSBfb3BlcmFuZDsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb0ludGVnZXJBbmRBcHBseShzZWxmLCBpc0xlc3NPckVxdWFsLzIpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return _self <= _operand;
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _isLessOrEqual_2);
  }, ["self", "operand"]),
], [
  ["isLiteral"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isNaN"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
], [
  ["isNearInteger"],
  ["unusedSelf", "unusedEpsilon"],
  "eyA6dW51c2VkU2VsZiA6dW51c2VkRXBzaWxvbiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_unusedSelf, _unusedEpsilon) {
    /* Statements */
    return true;
  }, ["unusedSelf", "unusedEpsilon"]),
], [
  ["isOdd"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgJSAyTCkgPSAxTAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_percentSign_2(_self, 2n), 1n);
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
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
], [
  ["isSimilar", "tilde"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJRmxvYXQoc2VsZikgfiBvcGVyYW5kCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _tilde_2(_Float_1(_self), _operand);
  }, ["self", "operand"]),
], [
  ["isSmallIntegerValuedNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hYnMgPD0gKDJMIF4gNTNMIC0gMUwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lessThanSignEqualsSign_2(
      _abs_1(_self),
      _hyphenMinus_2(_circumflexAccent_2(2n, 53n), 1n),
    );
  }, ["self"]),
], [
  ["isTerminatingDecimal"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isVeryClose"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZiA9IGFOdW1iZXIKCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _equalsSign_2(_self, _aNumber);
  }, ["self", "aNumber"]),
], [
  ["mod", "percentSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQkvKiBNb2RlbDogU21hbGxJbnRlZ2VyIHwgSW50ZWdlciAqLwoJCWlmIChzbC5pc0ludGVnZXIoX29wZXJhbmQpKSB7CgkJCXJldHVybiBzbC5pbnRlZ2VyKAoJCQkJKChfc2VsZiAlIF9vcGVyYW5kKSArIF9vcGVyYW5kKSAlIF9vcGVyYW5kCgkJCSk7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9JbnRlZ2VyQW5kQXBwbHkoc2VsZiwgbW9kLzIpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return sl.integer(
        ((_self % _operand) + _operand) % _operand,
      );
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _mod_2);
  }, ["self", "operand"]),
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIC0xTAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, -1n);
  }, ["self"]),
], [
  ["numberOfDigitsInBase"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYuaW50ZWdlckRpZ2l0cyhyYWRpeCkuc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _size_1(_integerDigits_2(_self, _radix));
  }, ["self", "radix"]),
], [
  ["numerator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["one"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkxTAoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 1n;
  }, ["unused"]),
], [
  ["plus", "plusSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQkvKiBNb2RlbDogU21hbGxJbnRlZ2VyIHwgSW50ZWdlciAqLwoJCWlmIChzbC5pc0ludGVnZXIoX29wZXJhbmQpKSB7CgkJCXJldHVybiBzbC5pbnRlZ2VyKAoJCQkJX3NlbGYgKyBfb3BlcmFuZAoJCQkpOwoJCX0KCQk+CgkJb3BlcmFuZC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIHBsdXMvMikKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return sl.integer(
        _self + _operand,
      );
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _plus_2);
  }, ["self", "operand"]),
], [
  ["power", "circumflexAccent"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXIuaWYgewoJCQlzZWxmLnJhaXNlZFRvSW50ZWdlcihvcGVyYW5kKQoJCX0gewoJCQlvcGVyYW5kLmFkYXB0VG9JbnRlZ2VyQW5kQXBwbHkoc2VsZiwgcG93ZXIvMikKCQl9Cgl9",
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
        return _adaptToIntegerAndApply_3(_operand, _self, _power_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeString_1(_self);
  }, ["self"]),
], [
  ["quotient", "truncateQuotient", "solidusSolidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQkvKiBNb2RlbDogU21hbGxJbnRlZ2VyIHwgSW50ZWdlciAqLwoJCWlmIChzbC5pc0ludGVnZXIoX29wZXJhbmQpKSB7CgkJCXJldHVybiBzbC5pbnRlZ2VyKAoJCQkJX3NlbGYgLyBfb3BlcmFuZAoJCQkpOwoJCX07CgkJPgoJCW9wZXJhbmQuYWRhcHRUb0ludGVnZXJBbmRBcHBseShzZWxmLCBxdW90aWVudC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return sl.integer(
        _self / _operand,
      );
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _quotient_2);
  }, ["self", "operand"]),
], [
  ["radixString"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXJhZGl4U3RyaW5nKAoJCQlTbWFsbEludGVnZXIoc2VsZiksCgkJCVNtYWxsSW50ZWdlcihyYWRpeCkKCQkpCgl9",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _radixString_2(_SmallInteger_1(_self), _SmallInteger_1(_radix));
  }, ["self", "radix"]),
], [
  ["raisedToInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc05lZ2F0aXZlLmlmIHsKCQkJMUwgLyBzZWxmLnJhaXNlZFRvUG9zaXRpdmVJbnRlZ2VyKC1vcGVyYW5kKQoJCX0gewoJCQlzZWxmLnJhaXNlZFRvUG9zaXRpdmVJbnRlZ2VyKG9wZXJhbmQpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isNegative_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          1n,
          _raisedToPositiveInteger_2(_self, _negate_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _raisedToPositiveInteger_2(_self, _operand);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["raisedToPositiveInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0ludGVnZXIuaWYgewoJCQlzZWxmLnVuY2hlY2tlZFJhaXNlZFRvUG9zaXRpdmVJbnRlZ2VyKG9wZXJhbmQpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ3JhaXNlZFRvUG9zaXRpdmVJbnRlZ2VyOiBub3QgaW50ZWdlcicsIFtvcGVyYW5kXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isInteger_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedRaisedToPositiveInteger_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "raisedToPositiveInteger: not integer", [
          _operand,
        ]);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["remainder", "reverseSolidusReverseSolidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQkvKiBNb2RlbDogU21hbGxJbnRlZ2VyIHwgSW50ZWdlciAqLwoJCWlmIChzbC5pc0ludGVnZXIoX29wZXJhbmQpKSB7CgkJCXJldHVybiBzbC5pbnRlZ2VyKAoJCQkJX3NlbGYgJSBfb3BlcmFuZAoJCQkpOwoJCX0KCQk+CgkJb3BlcmFuZC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIHJlbWFpbmRlci8yKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return sl.integer(
        _self % _operand,
      );
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _remainder_2);
  }, ["self", "operand"]),
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["signedInteger"],
  ["self", "bitCount"],
  "eyA6c2VsZiA6Yml0Q291bnQgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNsLmludGVnZXIoCgkJCUJpZ0ludC5hc0ludE4oCgkJCQlzbC50b0Zsb2F0KF9iaXRDb3VudCksCgkJCQlfc2VsZgoJCQkpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _bitCount) {
    /* Primitive */
    return sl.integer(
      BigInt.asIntN(
        sl.toFloat(_bitCount),
        _self,
      ),
    );
  }, ["self", "bitCount"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0xpdGVyYWwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringLiteral_1(_self);
  }, ["self"]),
], [
  ["storeStringLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyU3RyaW5nKDEwKSArKyAnTCcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSignPlusSign_2(_integerString_2(_self, 10n), "L");
  }, ["self"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQkvKiBNb2RlbDogU21hbGxJbnRlZ2VyIHwgSW50ZWdlciAqLwoJCWlmIChzbC5pc0ludGVnZXIoX29wZXJhbmQpKSB7CgkJCXJldHVybiBzbC5pbnRlZ2VyKAoJCQkJX3NlbGYgLSBfb3BlcmFuZAoJCQkpOwoJCX0KCQk+CgkJb3BlcmFuZC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIHN1YnRyYWN0LzIpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return sl.integer(
        _self - _operand,
      );
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _subtract_2);
  }, ["self", "operand"]),
], [
  ["times", "asterisk"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQkvKiBNb2RlbDogU21hbGxJbnRlZ2VyIHwgSW50ZWdlciAqLwoJCWlmIChzbC5pc0ludGVnZXIoX29wZXJhbmQpKSB7CgkJCXJldHVybiBzbC5pbnRlZ2VyKAoJCQkJX3NlbGYgKiBfb3BlcmFuZAoJCQkpOwoJCX0KCQk+CgkJb3BlcmFuZC5hZGFwdFRvSW50ZWdlckFuZEFwcGx5KHNlbGYsIHRpbWVzLzIpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isInteger(_operand)) {
      return sl.integer(
        _self * _operand,
      );
    }
    /* Statements */
    return _adaptToIntegerAndApply_3(_operand, _self, _times_2);
  }, ["self", "operand"]),
], [
  ["truncate", "integerPart"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["uncheckedGcd"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlsZXQgYSA9IF9zZWxmOwoJCWxldCBiID0gX29wZXJhbmQ7CgkJd2hpbGUgKGIgIT09IDBuKSB7CgkJCWNvbnN0IHIgPSBhICUgYjsKCQkJYSA9IGI7CgkJCWIgPSByOwoJCX0KCQlyZXR1cm4gc2wuaW50ZWdlcihhKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    let a = _self;
    let b = _operand;
    while (b !== 0n) {
      const r = a % b;
      a = b;
      b = r;
    }
    return sl.integer(a);
  }, ["self", "operand"]),
], [
  ["uncheckedIntegerString"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNsLnN0cmluZygKCQkJX3NlbGYudG9TdHJpbmcoCgkJCQlzbC50b0Zsb2F0KF9yYWRpeCkKCQkJKS50b1VwcGVyQ2FzZSgpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _radix) {
    /* Primitive */
    return sl.string(
      _self.toString(
        sl.toFloat(_radix),
      ).toUpperCase(),
    );
  }, ["self", "radix"]),
], [
  ["uncheckedRaisedToInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaW50ZWdlcigKCQkJX3NlbGYgKiogX29wZXJhbmQKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    return sl.integer(
      _self ** _operand,
    );
  }, ["self", "operand"]),
], [
  ["uncheckedRaisedToPositiveInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaW50ZWdlcigKCQkJX3NlbGYgKiogX29wZXJhbmQKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    return sl.integer(
      _self ** _operand,
    );
  }, ["self", "operand"]),
], [
  ["uncheckedRemainder"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaW50ZWdlcigKCQkJX3NlbGYgJSBfb3BlcmFuZAoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    return sl.integer(
      _self % _operand,
    );
  }, ["self", "operand"]),
], [
  ["unsignedInteger"],
  ["self", "bitCount"],
  "eyA6c2VsZiA6Yml0Q291bnQgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNsLmludGVnZXIoCgkJCUJpZ0ludC5hc1VpbnROKAoJCQkJc2wudG9GbG9hdChfYml0Q291bnQpLAoJCQkJX3NlbGYKCQkJKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _bitCount) {
    /* Primitive */
    return sl.integer(
      BigInt.asUintN(
        sl.toFloat(_bitCount),
        _self,
      ),
    );
  }, ["self", "bitCount"]),
], [
  ["zero"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkwTAoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 0n;
  }, ["unused"]),
]]);
_declareMethodList_3(["Float"], "Integer", [[
  ["Integer", "L", "floatToInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0Zpbml0ZS5pZiB7CgkJCXNlbGYuaXNTbWFsbEludGVnZXIuaWYgewoJCQkJc2VsZi51bmNoZWNrZWRGbG9hdFRvSW50ZWdlcgoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ0ludGVnZXI6IG5vdCBTbWFsbEludGVnZXInKQoJCQl9CgkJfSB7CgkJCXNlbGYKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isFinite_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isSmallInteger_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedFloatToInteger_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "Integer: not SmallInteger");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self"]),
], [
  ["uncheckedFloatToInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaW50ZWdlcigKCQkJX3NlbGYKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.integer(
      _self,
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Integer", [[
  ["parseDecimalInteger"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlzZWxmLmlzRGVjaW1hbEludGVnZXJTdHJpbmcuaWYgewoJCQlzZWxmLnVuY2hlY2tlZFBhcnNlRGVjaW1hbEludGVnZXIKCQl9IHsKCQkJZWxzZUNsYXVzZSgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isDecimalIntegerString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedParseDecimalInteger_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
], [
  ["parseDecimalInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZURlY2ltYWxJbnRlZ2VyIHsKCQkJc2VsZi5lcnJvcigncGFyc2VEZWNpbWFsSW50ZWdlcjogaW52YWxpZCBpbnB1dCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseDecimalInteger_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseDecimalInteger: invalid input");
      }, []),
    );
  }, ["self"]),
], [
  ["parseInteger"],
  ["self", "radix", "elseClause/0"],
  "eyA6c2VsZiA6cmFkaXggOmVsc2VDbGF1c2UvMCB8CgkJKHJhZGl4ID0gMTBMKS5pZiB7CgkJCXNlbGYucGFyc2VEZWNpbWFsSW50ZWdlcihlbHNlQ2xhdXNlLzApCgkJfSB7CgkJCWxldCBhbnN3ZXIgPSBzZWxmLnBhcnNlU21hbGxJbnRlZ2VyKHJhZGl4LCB7IG5pbCB9KTsKCQkJYW5zd2VyLmlmTmlsIHsKCQkJCWVsc2VDbGF1c2UoKQoJCQl9IHsKCQkJCUludGVnZXIoYW5zd2VyKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _radix, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _radix, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _equalsSign_2(_radix, 10n),
      sl.annotateFunction(function () {
        /* Statements */
        return _parseDecimalInteger_2(_self, _elseClause_0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _parseSmallInteger_3(
          _self,
          _radix,
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
        );
        return _ifNil_3(
          _answer,
          sl.annotateFunction(function () {
            /* Statements */
            return _elseClause_0();
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Integer_1(_answer);
          }, []),
        );
      }, []),
    );
  }, ["self", "radix", "elseClause/0"]),
], [
  ["parseInteger"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYucGFyc2VJbnRlZ2VyKHJhZGl4KSB7CgkJCXNlbGYuZXJyb3IoJ3BhcnNlSW50ZWdlcjogaW52YWxpZCBpbnB1dCcsIFtyYWRpeF0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _parseInteger_3(
      _self,
      _radix,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "parseInteger: invalid input", [_radix]);
      }, []),
    );
  }, ["self", "radix"]),
], [
  ["parseInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZUludGVnZXIoMTBMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseInteger_2(_self, 10n);
  }, ["self"]),
], [
  ["parseIntegerLiteral"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlsZXQgbGFzdExldHRlciA9IHNlbGYubGFzdDsKCQkoCgkJCWxhc3RMZXR0ZXIgPSAnTCcgfCB7CgkJCQlsYXN0TGV0dGVyID0gJ2wnCgkJCX0KCQkpLmlmIHsKCQkJc2VsZi5hbGxCdXRMYXN0LnBhcnNlRGVjaW1hbEludGVnZXIoZWxzZUNsYXVzZS8wKQoJCX0gewoJCQllbHNlQ2xhdXNlKCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    ); /* Statements */
    let _lastLetter = _last_1(_self);
    return _if_3(
      _verticalLine_2(
        _equalsSign_2(_lastLetter, "L"),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_lastLetter, "l");
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _parseDecimalInteger_2(_allButLast_1(_self), _elseClause_0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
], [
  ["parseIntegerLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZUludGVnZXJMaXRlcmFsIHsKCQkJc2VsZi5lcnJvcigncGFyc2VJbnRlZ2VyTGl0ZXJhbDogaW52YWxpZCBpbnB1dCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseIntegerLiteral_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseIntegerLiteral: invalid input");
      }, []),
    );
  }, ["self"]),
], [
  ["uncheckedParseDecimalInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaW50ZWdlcigKCQkJQmlnSW50KF9zZWxmKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.integer(
      BigInt(_self),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Integer", [[
  ["Integer", "L"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KEludGVnZXIvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _Integer_1);
  }, ["self"]),
]]);
