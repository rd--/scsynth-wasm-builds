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
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["SmallInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NtYWxsSW50ZWdlci5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJc2VsZi5lcnJvcignRmxvYXQ+PlNtYWxsSW50ZWdlcjogbm90IGludGVnZXInKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSmallInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Float>>SmallInteger: not integer");
      }, []),
    );
  }, ["self"]),
], [
  ["absoluteValue", "abs"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCU1hdGguYWJzKF9zZWxmKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.float(
      Math.abs(_self),
    );
  }, ["self"]),
], [
  ["adaptToFractionAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihGbG9hdChvcGVyYW5kKSwgc2VsZikKCX0=",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_Float_1(_operand), _self);
  }, ["self", "operand", "aFunction/2"]),
], [
  ["adaptToIntegerAndApply"],
  ["self", "anInteger", "aFunction/2"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphRnVuY3Rpb24vMiB8CgkJYUZ1bmN0aW9uKEZsb2F0KGFuSW50ZWdlciksIHNlbGYpCgl9",
  sl.annotateFunction(function (_self, _anInteger, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anInteger, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_Float_1(_anInteger), _self);
  }, ["self", "anInteger", "aFunction/2"]),
], [
  ["assertIsFinite"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJc2VsZi5hc3NlcnQobWVzc2FnZSkgewoJCQlzZWxmLmlzRmluaXRlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    return _assert_3(
      _self,
      _message,
      sl.annotateFunction(function () {
        /* Statements */
        return _isFinite_1(_self);
      }, []),
    );
  }, ["self", "message"]),
], [
  ["assertIsInteger", "assertIsSmallInteger"],
  ["self", "message"],
  "eyA6c2VsZiA6bWVzc2FnZSB8CgkJc2VsZi5hc3NlcnQobWVzc2FnZSkgewoJCQlzZWxmLmlzU21hbGxJbnRlZ2VyCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    return _assert_3(
      _self,
      _message,
      sl.annotateFunction(function () {
        /* Statements */
        return _isSmallInteger_1(_self);
      }, []),
    );
  }, ["self", "message"]),
], [
  ["bitAnd"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZighc2wuaXNCaXR3aXNlRmxvYXQoX3NlbGYpKSB7CgkJCXRocm93IG5ldyBFcnJvcignRmxvYXQ+PmJpdEFuZDogbm90IGJpdHdpc2UnKQoJCX07CgkJaWYoc2wuaXNCaXR3aXNlRmxvYXQoX29wZXJhbmQpKSB7CgkJCXJldHVybiBzbC5mbG9hdCgKCQkJCV9zZWxmICYgX29wZXJhbmQKCQkJKTsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIGJpdEFuZC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (!sl.isBitwiseFloat(_self)) {
      throw new Error("Float>>bitAnd: not bitwise");
    }
    if (sl.isBitwiseFloat(_operand)) {
      return sl.float(
        _self & _operand,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _bitAnd_2);
  }, ["self", "operand"]),
], [
  ["bitNot"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0JpdHdpc2VGbG9hdChfc2VsZikpIHsKCQkJcmV0dXJuIHNsLmZsb2F0KAoJCQkJfl9zZWxmCgkJCSk7CgkJfQoJCT4KCQlzZWxmLmVycm9yKCdiaXROb3Q6IG5vdCBiaXR3aXNlJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    if (sl.isBitwiseFloat(_self)) {
      return sl.float(
        ~_self,
      );
    }
    /* Statements */
    return _error_2(_self, "bitNot: not bitwise");
  }, ["self"]),
], [
  ["bitOr"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0JpdHdpc2VGbG9hdChfc2VsZikgJiYgc2wuaXNCaXR3aXNlRmxvYXQoX29wZXJhbmQpKSB7CgkJCXJldHVybiBzbC5mbG9hdCgKCQkJCV9zZWxmIHwgX29wZXJhbmQKCQkJKTsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIGJpdE9yLzIpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isBitwiseFloat(_self) && sl.isBitwiseFloat(_operand)) {
      return sl.float(
        _self | _operand,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _bitOr_2);
  }, ["self", "operand"]),
], [
  ["bitShiftLeft", "lessThanSignLessThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0JpdHdpc2VGbG9hdChfc2VsZikgJiYgc2wuaXNCaXR3aXNlRmxvYXQoX29wZXJhbmQpKSB7CgkJCXJldHVybiBzbC5mbG9hdCgKCQkJCV9zZWxmIDw8IF9vcGVyYW5kCgkJCSk7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBiaXRTaGlmdExlZnQvMikKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isBitwiseFloat(_self) && sl.isBitwiseFloat(_operand)) {
      return sl.float(
        _self << _operand,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _bitShiftLeft_2);
  }, ["self", "operand"]),
], [
  ["bitShiftRight", "greaterThanSignGreaterThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZighc2wuaXNCaXR3aXNlRmxvYXQoX3NlbGYpKSB7CgkJCXRocm93IG5ldyBFcnJvcignRmxvYXQ+PmJpdFNoaWZ0UmlnaHQ6IG5vdCBiaXR3aXNlJykKCQl9OwoJCWlmKHNsLmlzQml0d2lzZUZsb2F0KF9vcGVyYW5kKSkgewoJCQlyZXR1cm4gc2wuZmxvYXQoCgkJCQlfc2VsZiA+PiBfb3BlcmFuZAoJCQkpOwoJCX0KCQk+CgkJb3BlcmFuZC5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoc2VsZiwgYml0U2hpZnRMZWZ0LzIpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (!sl.isBitwiseFloat(_self)) {
      throw new Error("Float>>bitShiftRight: not bitwise");
    }
    if (sl.isBitwiseFloat(_operand)) {
      return sl.float(
        _self >> _operand,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _bitShiftLeft_2);
  }, ["self", "operand"]),
], [
  ["bitShiftRightUnsigned", "greaterThanSignGreaterThanSignGreaterThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZighc2wuaXNCaXR3aXNlRmxvYXQoX3NlbGYpKSB7CgkJCXRocm93IG5ldyBFcnJvcignRmxvYXQ+PmJpdFNoaWZ0UmlnaHRVbnNpZ25lZDogbm90IGJpdHdpc2UnKQoJCX07CgkJaWYoc2wuaXNCaXR3aXNlRmxvYXQoX29wZXJhbmQpKSB7CgkJCXJldHVybiBzbC5mbG9hdCgKCQkJCV9zZWxmID4+PiBfb3BlcmFuZAoJCQkpOwoJCX0KCQk+CgkJb3BlcmFuZC5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoc2VsZiwgYml0U2hpZnRSaWdodFVuc2lnbmVkLzIpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (!sl.isBitwiseFloat(_self)) {
      throw new Error("Float>>bitShiftRightUnsigned: not bitwise");
    }
    if (sl.isBitwiseFloat(_operand)) {
      return sl.float(
        _self >>> _operand,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _bitShiftRightUnsigned_2);
  }, ["self", "operand"]),
], [
  ["bitTest"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmJpdEFuZCgxLjAgPDwgKGFuSW50ZWdlciAtIDEuMCkpICE9IDAuMAoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _exclamationMarkEqualsSign_2(
      _bitAnd_2(
        _self,
        _lessThanSignLessThanSign_2(1.0, _hyphenMinus_2(_anInteger, 1.0)),
      ),
      0.0,
    );
  }, ["self", "anInteger"]),
], [
  ["bitXor"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZighc2wuaXNCaXR3aXNlRmxvYXQoX3NlbGYpKSB7CgkJCXRocm93IG5ldyBFcnJvcignRmxvYXQ+PmJpdFhvcjogbm90IGJpdHdpc2UnKQoJCX07CgkJaWYoc2wuaXNCaXR3aXNlRmxvYXQoX29wZXJhbmQpKSB7CgkJCXJldHVybiBzbC5mbG9hdCgKCQkJCV9zZWxmIF4gX29wZXJhbmQKCQkJKTsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIGJpdFhvci8yKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (!sl.isBitwiseFloat(_self)) {
      throw new Error("Float>>bitXor: not bitwise");
    }
    if (sl.isBitwiseFloat(_operand)) {
      return sl.float(
        _self ^ _operand,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _bitXor_2);
  }, ["self", "operand"]),
], [
  ["ceiling"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gTnVtYmVyLmlzRmluaXRlKF9zZWxmKQoJCT8gc2wuaW50ZWdlcigKCQkJTWF0aC5jZWlsKF9zZWxmKQoJCSkKCQk6IHNsLmZsb2F0KAoJCQlfc2VsZgoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isFinite(_self)
      ? sl.integer(
        Math.ceil(_self),
      )
      : sl.float(
        _self,
      );
  }, ["self"]),
], [
  ["ceilingFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCU1hdGguY2VpbChfc2VsZikKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.float(
      Math.ceil(_self),
    );
  }, ["self"]),
], [
  ["ceilingQuotient"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJKGEgLyBiKS5jZWlsaW5nCgl9",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _ceiling_1(_solidus_2(_a, _b));
  }, ["a", "b"]),
], [
  ["chop"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJKHNlbGYuYWJzIDwgZXBzaWxvbikuaWYgewoJCQkwLjAKCQl9IHsKCQkJc2VsZgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_abs_1(_self), _epsilon),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.0;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self", "epsilon"]),
], [
  ["chop"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaG9wKDEuMEUtMTApCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _chop_2(_self, _times_2(1.0, _power_2(10.0, -10.0)));
  }, ["self"]),
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmNoZWNrZWRGbG9hdFN0cmluZygxMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedFloatString_2(_self, 10n);
  }, ["self"]),
], [
  ["continuedFraction"],
  ["self", "limit"],
  "eyA6c2VsZiA6bGltaXQgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgaSA9IHNlbGYuZmxvb3I7CgkJbGV0IGYgPSBzZWxmIC0gaTsKCQl7CgkJCShsaW1pdCA+IDEpICYgewoJCQkJZi5pc1ZlcnlDbG9zZSgwLjApLm5vdAoJCQl9CgkJfS53aGlsZVRydWUgewoJCQlhbnN3ZXIuYWRkIShpLkwpOwoJCQlmIDo9IDEuMCAvIGY7CgkJCWkgOj0gZi5mbG9vcjsKCQkJZiA6PSBmIC0gaTsKCQkJbGltaXQgOj0gbGltaXQgLSAxCgkJfTsKCQlhbnN3ZXIuYWRkIShpLkwpOwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _limit) {
    /* Statements */
    let _answer = [];
    let _i = _floor_1(_self);
    let _f = _hyphenMinus_2(_self, _i);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _greaterThanSign_2(_limit, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _not_1(_isVeryClose_2(_f, 0.0));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, _L_1(_i));
        _f = _solidus_2(1.0, _f);
        _i = _floor_1(_f);
        _f = _hyphenMinus_2(_f, _i);
        return _limit = _hyphenMinus_2(_limit, 1n);
      }, []),
    );
    _addInPlace_2(_answer, _L_1(_i));
    return _answer;
  }, ["self", "limit"]),
], [
  ["continuedFraction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb250aW51ZWRGcmFjdGlvbigyNCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _continuedFraction_2(_self, 24n);
  }, ["self"]),
], [
  ["countLeadingOnes"],
  ["self", "base", "wordSize"],
  "eyA6c2VsZiA6YmFzZSA6d29yZFNpemUgfAoJCXNlbGYuYml0Tm90LmNvdW50TGVhZGluZ1plcm9lcyhiYXNlLCB3b3JkU2l6ZSkKCX0=",
  sl.annotateFunction(function (_self, _base, _wordSize) {
    /* Statements */
    return _countLeadingZeroes_3(_bitNot_1(_self), _base, _wordSize);
  }, ["self", "base", "wordSize"]),
], [
  ["countLeadingZeroes"],
  ["self", "base", "wordSize"],
  "eyA6c2VsZiA6YmFzZSA6d29yZFNpemUgfAoJCSgKCQkJYmFzZSA9IDIgJiB7CgkJCQl3b3JkU2l6ZSA9IDMyCgkJCX0KCQkpLmlmIHsKCQkJc2VsZi51bmNoZWNrZWRDb3VudExlYWRpbmdaZXJvZXMKCQl9IHsKCQkJSW50ZWdlcihzZWxmKS5jb3VudExlYWRpbmdaZXJvZXMoYmFzZSwgd29yZFNpemUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _base, _wordSize) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _equalsSign_2(_base, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_wordSize, 32n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedCountLeadingZeroes_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _countLeadingZeroes_3(_Integer_1(_self), _base, _wordSize);
      }, []),
    );
  }, ["self", "base", "wordSize"]),
], [
  ["countTrailingOnes"],
  ["self", "base", "wordSize"],
  "eyA6c2VsZiA6YmFzZSA6d29yZFNpemUgfAoJCXNlbGYuYml0Tm90LmNvdW50VHJhaWxpbmdaZXJvZXMoYmFzZSwgd29yZFNpemUpCgl9",
  sl.annotateFunction(function (_self, _base, _wordSize) {
    /* Statements */
    return _countTrailingZeroes_3(_bitNot_1(_self), _base, _wordSize);
  }, ["self", "base", "wordSize"]),
], [
  ["countTrailingZeroes"],
  ["self", "base", "wordSize"],
  "eyA6c2VsZiA6YmFzZSA6d29yZFNpemUgfAoJCSgKCQkJYmFzZSA9IDIgJiB7CgkJCQl3b3JkU2l6ZSA9IDMyCgkJCX0KCQkpLmlmIHsKCQkJc2VsZi51bmNoZWNrZWRDb3VudFRyYWlsaW5nWmVyb2VzCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ2NvdW50VHJhaWxpbmdaZXJvZXMnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _base, _wordSize) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _equalsSign_2(_base, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_wordSize, 32n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedCountTrailingZeroes_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "countTrailingZeroes");
      }, []),
    );
  }, ["self", "base", "wordSize"]),
], [
  ["cubeRoot"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCU1hdGguY2JydChfc2VsZikKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.float(
      Math.cbrt(_self),
    );
  }, ["self"]),
], [
  ["decimalStringToPrecision"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IGFGbG9hdCA9IHNsLnRvRmxvYXQoX2FuSW50ZWdlcik7CgkJaWYoc2wuaXNTbWFsbEludGVnZXIoYUZsb2F0KSkgewoJCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQkJX3NlbGYudG9QcmVjaXNpb24oYUZsb2F0KQoJCQkpOwoJCX0KCQk+CgkJc2VsZi5lcnJvcignZGVjaW1hbFN0cmluZ1RvUHJlY2lzaW9uOiBub3QgaW50ZWdlciBwcmVjaXNpb24nLCBbYW5JbnRlZ2VyXSkKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    const aFloat = sl.toFloat(_anInteger);
    if (sl.isSmallInteger(aFloat)) {
      return sl.string(
        _self.toPrecision(aFloat),
      );
    }
    /* Statements */
    return _error_3(_self, "decimalStringToPrecision: not integer precision", [
      _anInteger,
    ]);
  }, ["self", "anInteger"]),
], [
  ["decimalStringToScale"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IGFGbG9hdCA9IHNsLnRvRmxvYXQoX2FuSW50ZWdlcik7CgkJaWYoc2wuaXNTbWFsbEludGVnZXIoYUZsb2F0KSkgewoJCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQkJX3NlbGYudG9GaXhlZChhRmxvYXQpCgkJCSk7CgkJfQoJCT4KCQlzZWxmLmVycm9yKCdkZWNpbWFsU3RyaW5nVG9TY2FsZTogbm90IGludGVnZXIgcHJlY2lzaW9uJywgW2FuSW50ZWdlcl0pCgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    const aFloat = sl.toFloat(_anInteger);
    if (sl.isSmallInteger(aFloat)) {
      return sl.string(
        _self.toFixed(aFloat),
      );
    }
    /* Statements */
    return _error_3(_self, "decimalStringToScale: not integer precision", [
      _anInteger,
    ]);
  }, ["self", "anInteger"]),
], [
  ["decimalStringToScaleWithoutPrimitive"],
  ["self", "places"],
  "eyA6c2VsZiA6cGxhY2VzIHwKCQkocGxhY2VzIDw9IDApLmlmIHsKCQkJc2VsZi5yb3VuZC5pbnRlZ2VyU3RyaW5nCgkJfSB7CgkJCWxldCByb3VuZGVyID0gMTAuMCBeIHBsYWNlczsKCQkJbGV0IHJvdW5kID0gc2VsZi5yb3VuZChyb3VuZGVyLnJlY2lwcm9jYWwpOwoJCQlsZXQgcHJlZml4ID0gcm91bmQuaXNOZWdhdGl2ZS5pZiB7ICctJyB9IHsgJycgfTsKCQkJbGV0IHJvdW5kRnJhY3Rpb25QYXJ0ID0gKHJvdW5kLmFicy5mcmFjdGlvbmFsUGFydCAqIHJvdW5kZXIpLnJvdW5kOyAvKiB0cnVuY2F0ZT8gKi8KCQkJWwoJCQkJcHJlZml4LAoJCQkJcm91bmQuYWJzLmludGVnZXJQYXJ0LmludGVnZXJTdHJpbmcsCgkJCQknLicsCgkJCQlyb3VuZEZyYWN0aW9uUGFydC5pbnRlZ2VyU3RyaW5nLnBhZExlZnQoW3BsYWNlc10sICcwJykKCQkJXS5zdHJpbmdDYXRlbmF0ZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _places) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_places, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _integerString_1(_round_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _rounder = _circumflexAccent_2(10.0, _places);
        let _round = _round_2(_self, _reciprocal_1(_rounder));
        let _prefix = _if_3(
          _isNegative_1(_round),
          sl.annotateFunction(function () {
            /* Statements */
            return "-";
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return "";
          }, []),
        );
        let _roundFractionPart = _round_1(
          _asterisk_2(_fractionalPart_1(_abs_1(_round)), _rounder),
        );
        return _stringCatenate_1([
          _prefix,
          _integerString_1(_integerPart_1(_abs_1(_round))),
          ".",
          _padLeft_3(_integerString_1(_roundFractionPart), [_places], "0"),
        ]);
      }, []),
    );
  }, ["self", "places"]),
], [
  ["denominator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWYgewoJCQkxTAoJCX0gewoJCQlzZWxmLmVycm9yKCdkZW5vbWluYXRvcjogbm90IGludGVnZXIgdmFsdWVkIG51bWJlcicpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "denominator: not integer valued number");
      }, []),
    );
  }, ["self"]),
], [
  ["divide", "divideFloat", "solidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0Zsb2F0KF9vcGVyYW5kKSkgewoJCQlyZXR1cm4gc2wuZmxvYXQoCgkJCQlfc2VsZiAvIF9vcGVyYW5kCgkJCSk7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBkaXZpZGUvMikKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return sl.float(
        _self / _operand,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _divide_2);
  }, ["self", "operand"]),
], [
  ["divideFraction"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0Zsb2F0KF9vcGVyYW5kKSkgewoJCQlpZihfb3BlcmFuZCA9PT0gMC4wKSB7CgkJCQlyZXR1cm4gc2wuZmxvYXQoCgkJCQkJSW5maW5pdHkKCQkJCSk7CgkJCX0KCQkJaWYoTnVtYmVyLmlzU2FmZUludGVnZXIoX3NlbGYpICYmIE51bWJlci5pc1NhZmVJbnRlZ2VyKF9vcGVyYW5kKSkgewoJCQkJcmV0dXJuIF9GcmFjdGlvbl8yKAoJCQkJCXNsLmludGVnZXIoX3NlbGYpLAoJCQkJCXNsLmludGVnZXIoX29wZXJhbmQpCgkJCQkpOwoJCQl9CgkJCXJldHVybiBzbC5mbG9hdCgKCQkJCV9zZWxmIC8gX29wZXJhbmQKCQkJKTsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIGRpdmlkZUZyYWN0aW9uLzIpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      if (_operand === 0.0) {
        return sl.float(
          Infinity,
        );
      }
      if (Number.isSafeInteger(_self) && Number.isSafeInteger(_operand)) {
        return _Fraction_2(
          sl.integer(_self),
          sl.integer(_operand),
        );
      }
      return sl.float(
        _self / _operand,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _divideFraction_2);
  }, ["self", "operand"]),
], [
  ["encodeJson", "floatToJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmNoZWNrZWRFbmNvZGVKc29uCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedEncodeJson_1(_self);
  }, ["self"]),
], [
  ["exp"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCU1hdGguZXhwKF9zZWxmKQoJCSkKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.float(
      Math.exp(_self),
    );
  }, ["self"]),
], [
  ["factorial", "exclamationMark"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDEuMCArIHNlbGYpLmdhbW1hCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _gamma_1(_plusSign_2(1.0, _self));
  }, ["self"]),
], [
  ["floatString"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXJhZGl4LmlzSW50ZWdlclZhbHVlZE51bWJlci5pZiB7CgkJCWxldCBhbnN3ZXIgPSBzZWxmLnVuY2hlY2tlZEZsb2F0U3RyaW5nKHJhZGl4KTsKCQkJc2VsZi5pc0llZWVJbnRlZ2VyLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIgOj0gYW5zd2VyICsrICcuMCcKCQkJfTsKCQkJYW5zd2VyCgkJfSB7CgkJCXJhZGl4LmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBmbG9hdFN0cmluZy8yKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_radix),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _uncheckedFloatString_2(_self, _radix);
        _ifTrue_2(
          _isIeeeInteger_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _answer = _plusSignPlusSign_2(_answer, ".0");
          }, []),
        );
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_radix, _self, _floatString_2);
      }, []),
    );
  }, ["self", "radix"]),
], [
  ["floatString"],
  ["self", "radix", "k"],
  "eyA6c2VsZiA6cmFkaXggOmsgfAoJCWxldCBpID0gc2VsZi5pbnRlZ2VyUGFydDsKCQkoayA8PSAwKS5pZiB7CgkJCWkuaW50ZWdlclN0cmluZyhyYWRpeCkKCQl9IHsKCQkJbGV0IGYgPSBzZWxmIC0gaTsKCQkJJyUuJScuZm9ybWF0KAoJCQkJWwoJCQkJCWkuaW50ZWdlclN0cmluZyhyYWRpeCksCgkJCQkJZi5mbG9hdFN0cmluZyhyYWRpeCkuZHJvcCgyKS50YWtlKGspCgkJCQldCgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _radix, _k) {
    /* Statements */
    let _i = _integerPart_1(_self);
    return _if_3(
      _lessThanSignEqualsSign_2(_k, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _integerString_2(_i, _radix);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _f = _hyphenMinus_2(_self, _i);
        return _format_2("%.%", [
          _integerString_2(_i, _radix),
          _take_2(_drop_2(_floatString_2(_f, _radix), 2n), _k),
        ]);
      }, []),
    );
  }, ["self", "radix", "k"]),
], [
  ["floor"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gTnVtYmVyLmlzRmluaXRlKF9zZWxmKQoJCT8gc2wuaW50ZWdlcihNYXRoLmZsb29yKF9zZWxmKSkKCQk6IHNsLmZsb2F0KF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isFinite(_self)
      ? sl.integer(Math.floor(_self))
      : sl.float(_self);
  }, ["self"]),
], [
  ["floorFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCU1hdGguZmxvb3IoX3NlbGYpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.float(
      Math.floor(_self),
    );
  }, ["self"]),
], [
  ["floorQuotient"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJKGEgLyBiKS5mbG9vcgoJfQ==",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _floor_1(_solidus_2(_a, _b));
  }, ["a", "b"]),
], [
  ["fractionExponent", "frexp"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogaHR0cHM6Ly9ibG9nLmNvZGVmcmF1Lm5ldC8yMDE0LzA4L2RlY29uc3RydWN0aW5nLWZsb2F0cy1mcmV4cC1hbmQtbGRleHAuaHRtbCAqLwoJCTxwcmltaXRpdmU6CgkJY29uc3QgdmFsdWUgPSBfc2VsZjsKCQlpZiAodmFsdWUgPT09IDApIHsKCQkJcmV0dXJuIFt2YWx1ZSwgMF07CgkJfQoJCWNvbnN0IGRhdGEgPSBuZXcgRGF0YVZpZXcobmV3IEFycmF5QnVmZmVyKDgpKTsKCQlkYXRhLnNldEZsb2F0NjQoMCwgdmFsdWUpOwoJCWxldCBiaXRzID0gKGRhdGEuZ2V0VWludDMyKDApID4+PiAyMCkgJiAweDdGRjsKCQlpZiAoYml0cyA9PT0gMCkgewoJCQlkYXRhLnNldEZsb2F0NjQoMCwgdmFsdWUgKiBNYXRoLnBvdygyLCA2NCkpOwoJCQliaXRzID0gKChkYXRhLmdldFVpbnQzMigwKSA+Pj4gMjApICYgMHg3RkYpIC0gNjQ7CgkJfQoJCWxldCBleHBvbmVudCA9IGJpdHMgLSAxMDIyOwoJCWxldCBtYW50aXNzYSA9IF9sZGV4cF8yKHZhbHVlLCAtZXhwb25lbnQpOwoJCXJldHVybiBzbC5mbG9hdExpc3QoCgkJCVttYW50aXNzYSwgZXhwb25lbnRdCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const value = _self;
    if (value === 0) {
      return [value, 0];
    }
    const data = new DataView(new ArrayBuffer(8));
    data.setFloat64(0, value);
    let bits = (data.getUint32(0) >>> 20) & 0x7FF;
    if (bits === 0) {
      data.setFloat64(0, value * Math.pow(2, 64));
      bits = ((data.getUint32(0) >>> 20) & 0x7FF) - 64;
    }
    let exponent = bits - 1022;
    let mantissa = _ldexp_2(value, -exponent);
    return sl.floatList(
      [mantissa, exponent],
    );
  }, ["self"]),
], [
  ["fractionalPart"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCV9zZWxmICUgMS4wCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.float(
      _self % 1.0,
    );
  }, ["self"]),
], [
  ["hypotenuse"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0Zsb2F0KF9vcGVyYW5kKSkgewoJCQlyZXR1cm4gc2wuZmxvYXQoCgkJCQlNYXRoLmh5cG90KF9zZWxmLCBfb3BlcmFuZCkKCQkJKTsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIGh5cG90ZW51c2UvMikKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return sl.float(
        Math.hypot(_self, _operand),
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _hypotenuse_2);
  }, ["self", "operand"]),
], [
  ["i32BitRotateLeft"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBhRmxvYXQgPSBzbC50b0Zsb2F0KF9vcGVyYW5kKTsKCQlpZihzbC5pc0JpdHdpc2UoX3NlbGYpICYmIHNsLmlzQml0d2lzZShhRmxvYXQpKSB7CgkJCXJldHVybiBzbC5mbG9hdCgKCQkJCShfc2VsZiA8PCBhRmxvYXQpIHwgKF9zZWxmID4+PiAoMzIgLSBhRmxvYXQpKQoJCQkpOwoJCX0KCQk+CgkJc2VsZi5lcnJvcignRmxvYXQ+PmkzMkJpdFJvdGF0ZUxlZnQnLCBbYW5JbnRlZ2VyXSkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const aFloat = sl.toFloat(_operand);
    if (sl.isBitwise(_self) && sl.isBitwise(aFloat)) {
      return sl.float(
        (_self << aFloat) | (_self >>> (32 - aFloat)),
      );
    }
    /* Statements */
    return _error_3(_self, "Float>>i32BitRotateLeft", [_anInteger]);
  }, ["self", "operand"]),
], [
  ["i32BitRotateRight"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBhRmxvYXQgPSBzbC50b0Zsb2F0KF9vcGVyYW5kKTsKCQlpZihzbC5pc0JpdHdpc2UoX3NlbGYpICYmIHNsLmlzQml0d2lzZShhRmxvYXQpKSB7CgkJCXJldHVybiBzbC5mbG9hdCgKCQkJCShfc2VsZiA+PiBhRmxvYXQpIHwgKF9zZWxmIDw8ICgzMiAtIGFGbG9hdCkpCgkJCSk7CgkJfQoJCT4KCQlzZWxmLmVycm9yKCdGbG9hdD4+aTMyQml0Um90YXRlUmlnaHQnLCBbYW5JbnRlZ2VyXSkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const aFloat = sl.toFloat(_operand);
    if (sl.isBitwise(_self) && sl.isBitwise(aFloat)) {
      return sl.float(
        (_self >> aFloat) | (_self << (32 - aFloat)),
      );
    }
    /* Statements */
    return _error_3(_self, "Float>>i32BitRotateRight", [_anInteger]);
  }, ["self", "operand"]),
], [
  ["i32Plus"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJKGEgKyBiKS53cmFwRXhjbHVzaXZlKC0yMTQ3NDgzNjQ4LCAyMTQ3NDgzNjQ3ICsgMSkKCX0=",
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    return _wrapExclusive_3(
      _plusSign_2(_a, _b),
      -2147483648n,
      _plusSign_2(2147483647n, 1n),
    );
  }, ["a", "b"]),
], [
  ["i32Times"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJLyoKCQk8cHJpbWl0aXZlOgoJCXJldHVybiAoKF9tICYgMHhmZmZmKSAqIF9uKSArICgoKChfbSA+Pj4gMTYpICogX24pICYgMHhmZmZmKSA8PCAxNik7CgkJPgoJCSovCgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCU1hdGguaW11bChfbSwgX24pCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_m, _n) {
    /* Primitive */
    return sl.float(
      Math.imul(_m, _n),
    );
  }, ["m", "n"]),
], [
  ["ieeeRemainder"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJdW5jaGVja2VkSWVlZVJlbWFpbmRlcihzZWxmLCBGbG9hdChvcGVyYW5kKSkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _uncheckedIeeeRemainder_2(_self, _Float_1(_operand));
  }, ["self", "operand"]),
], [
  ["ifNaN"],
  ["self", "whenNaN/0", "whenNotNaN/1"],
  "eyA6c2VsZiA6d2hlbk5hTi8wIDp3aGVuTm90TmFOLzEgfAoJCXNlbGYuaXNOYU4uaWYgewoJCQl3aGVuTmFOKCkKCQl9IHsKCQkJd2hlbk5vdE5hTihzZWxmKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _whenNaN_0, _whenNotNaN_1) {
    sl.splArityCheck(
      _whenNaN_0,
      0,
      "Function definition: _self, _whenNaN_0, _whenNotNaN_1",
    );
    sl.splArityCheck(
      _whenNotNaN_1,
      1,
      "Function definition: _self, _whenNaN_0, _whenNotNaN_1",
    ); /* Statements */
    return _if_3(
      _isNaN_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _whenNaN_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _whenNotNaN_1(_self);
      }, []),
    );
  }, ["self", "whenNaN/0", "whenNotNaN/1"]),
], [
  ["integerChop"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJbGV0IG5lYXJlc3RJbnRlZ2VyID0gc2VsZi5yb3VuZDsKCQkoKHNlbGYgLSBuZWFyZXN0SW50ZWdlcikuYWJzIDwgZXBzaWxvbikuaWYgewoJCQluZWFyZXN0SW50ZWdlcgoJCX0gewoJCQlzZWxmCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    let _nearestInteger = _round_1(_self);
    return _if_3(
      _lessThanSign_2(_abs_1(_hyphenMinus_2(_self, _nearestInteger)), _epsilon),
      sl.annotateFunction(function () {
        /* Statements */
        return _nearestInteger;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
    );
  }, ["self", "epsilon"]),
], [
  ["integerChop"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyQ2hvcCgxRS0xMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerChop_2(_self, _times_2(1n, _power_2(10n, -10n)));
  }, ["self"]),
], [
  ["integerPart", "truncate"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gTnVtYmVyLmlzRmluaXRlKF9zZWxmKQoJCT8gc2wuaW50ZWdlcihNYXRoLnRydW5jKF9zZWxmKSkKCQk6IHNsLmZsb2F0KF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isFinite(_self)
      ? sl.integer(Math.trunc(_self))
      : sl.float(_self);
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
  ["isBitwise"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJc2wuaXNCaXR3aXNlKF9zZWxmKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.boolean(
      sl.isBitwise(_self),
    );
  }, ["self"]),
], [
  ["isByte"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NtYWxsSW50ZWdlciAmIHsKCQkJc2VsZi5pc0JldHdlZW4oMC4wLCAyNTUuMCkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isSmallInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isBetween_3(_self, 0.0, 255.0);
      }, []),
    );
  }, ["self"]),
], [
  ["isCloseBy"],
  ["self", "aNumber", "epsilon"],
  "eyA6c2VsZiA6YU51bWJlciA6ZXBzaWxvbiB8CgkJYU51bWJlci5pc051bWJlci5ub3QuaWYgewoJCQlmYWxzZQoJCX0gewoJCQkoc2VsZiA9IDAuMCkuaWYgewoJCQkJYU51bWJlci5hYnMgPCBlcHNpbG9uCgkJCX0gewoJCQkJKGFOdW1iZXIgPSAwLjApLmlmIHsKCQkJCQlzZWxmLmFicyA8IGVwc2lsb24KCQkJCX0gewoJCQkJCWxldCBvdGhlciA9IEZsb2F0KGFOdW1iZXIpOwoJCQkJCXNlbGYgPSBvdGhlciB8IHsKCQkJCQkJbGV0IHogPSBzZWxmLmFiczsKCQkJCQkJKHogPCBlcHNpbG9uKS5pZiB7CgkJCQkJCQlvdGhlci5hYnMgPCBlcHNpbG9uCgkJCQkJCX0gewoJCQkJCQkJKHNlbGYgLSBvdGhlcikuYWJzIC8gKHoubWF4KG90aGVyLmFicykpIDwgZXBzaWxvbgoJCQkJCQl9CgkJCQkJfQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber, _epsilon) {
    /* Statements */
    return _if_3(
      _not_1(_isNumber_1(_aNumber)),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_self, 0.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_abs_1(_aNumber), _epsilon);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_aNumber, 0.0),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSign_2(_abs_1(_self), _epsilon);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _other = _Float_1(_aNumber);
                return _verticalLine_2(
                  _equalsSign_2(_self, _other),
                  sl.annotateFunction(function () {
                    /* Statements */
                    let _z = _abs_1(_self);
                    return _if_3(
                      _lessThanSign_2(_z, _epsilon),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _lessThanSign_2(_abs_1(_other), _epsilon);
                      }, []),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _lessThanSign_2(
                          _solidus_2(
                            _abs_1(_hyphenMinus_2(_self, _other)),
                            _max_2(_z, _abs_1(_other)),
                          ),
                          _epsilon,
                        );
                      }, []),
                    );
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "aNumber", "epsilon"]),
], [
  ["isEqual", "equalsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZiAoc2wuaXNGbG9hdChfb3BlcmFuZCkpIHsKCQkJcmV0dXJuIHNsLmJvb2xlYW4oCgkJCQlfc2VsZiA9PT0gX29wZXJhbmQKCQkJKTsKCQl9OwoJCT4KCQlvcGVyYW5kLmlzTnVtYmVyICYgewoJCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBpc0VxdWFsLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return sl.boolean(
        _self === _operand,
      );
    }
    /* Statements */
    return _ampersand_2(
      _isNumber_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _isEqual_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["isEven"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlpZihOdW1iZXIuaXNJbnRlZ2VyKF9zZWxmKSkgewoJCQlpZighTnVtYmVyLmlzU2FmZUludGVnZXIoX3NlbGYpKSB7CgkJCQl0aHJvdyBuZXcgRXJyb3IoJ2lzRXZlbjogdW5zYWZlJyk7CgkJCX07CgkJCXJldHVybiBzbC5ib29sZWFuKAoJCQkJKF9zZWxmICUgMi4wKSA9PT0gMC4wCgkJCSk7CgkJfTsKCQlyZXR1cm4gZmFsc2U7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    if (Number.isInteger(_self)) {
      if (!Number.isSafeInteger(_self)) {
        throw new Error("isEven: unsafe");
      }
      return sl.boolean(
        (_self % 2.0) === 0.0,
      );
    }
    return false;
  }, ["self"]),
], [
  ["isFinite", "isRealValuedNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJTnVtYmVyLmlzRmluaXRlKF9zZWxmKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.boolean(
      Number.isFinite(_self),
    );
  }, ["self"]),
], [
  ["isIeeeInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJTnVtYmVyLmlzSW50ZWdlcihfc2VsZikKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.boolean(
      Number.isInteger(_self),
    );
  }, ["self"]),
], [
  ["isImmediate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isIntegerValuedNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJTnVtYmVyLmlzU2FmZUludGVnZXIoX3NlbGYpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.boolean(
      Number.isSafeInteger(_self),
    );
  }, ["self"]),
], [
  ["isLess", "lessThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0Zsb2F0KF9vcGVyYW5kKSkgewoJCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJCV9zZWxmIDwgX29wZXJhbmQKCQkJKTsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIGlzTGVzcy8yKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return sl.boolean(
        _self < _operand,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _isLess_2);
  }, ["self", "operand"]),
], [
  ["isLessOrEqual", "lessThanSignEqualsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0Zsb2F0KF9vcGVyYW5kKSkgewoJCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJCV9zZWxmIDw9IF9vcGVyYW5kCgkJCSk7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBpc0xlc3NPckVxdWFsLzIpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return sl.boolean(
        _self <= _operand,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _isLessOrEqual_2);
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
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJTnVtYmVyLmlzTmFOKF9zZWxmKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.boolean(
      Number.isNaN(_self),
    );
  }, ["self"]),
], [
  ["isNearInteger"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJKHNlbGYgLSBzZWxmLnJvdW5kKS5hYnMgPCBlcHNpbG9uCgl9",
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    return _lessThanSign_2(
      _abs_1(_hyphenMinus_2(_self, _round_1(_self))),
      _epsilon,
    );
  }, ["self", "epsilon"]),
], [
  ["isNegativeZero"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJT2JqZWN0LmlzKF9zZWxmLCAtMC4wKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.boolean(
      Object.is(_self, -0.0),
    );
  }, ["self"]),
], [
  ["isOdd"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlpZihOdW1iZXIuaXNJbnRlZ2VyKF9zZWxmKSkgewoJCQlpZighTnVtYmVyLmlzU2FmZUludGVnZXIoX3NlbGYpKSB7CgkJCQl0aHJvdyBuZXcgRXJyb3IoJ2lzT2RkOiB1bnNhZmUnKTsKCQkJfTsKCQkJcmV0dXJuIHNsLmJvb2xlYW4oCgkJCQlNYXRoLmFicyhfc2VsZiAlIDIuMCkgPT09IDEuMAoJCQkpOwoJCX07CgkJcmV0dXJuIGZhbHNlOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    if (Number.isInteger(_self)) {
      if (!Number.isSafeInteger(_self)) {
        throw new Error("isOdd: unsafe");
      }
      return sl.boolean(
        Math.abs(_self % 2.0) === 1.0,
      );
    }
    return false;
  }, ["self"]),
], [
  ["isRational"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumber_1(_self);
  }, ["self"]),
], [
  ["isSmallInteger", "isSmallIntegerValuedNumber", "isExact"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogc2VsZi5hYnMgPD0gOV8wMDdfMTk5XzI1NF83NDBfOTkxICovCgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJTnVtYmVyLmlzU2FmZUludGVnZXIoX3NlbGYpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.boolean(
      Number.isSafeInteger(_self),
    );
  }, ["self"]),
], [
  ["loadExponent", "ldexp"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJLyogaHR0cHM6Ly9ibG9nLmNvZGVmcmF1Lm5ldC8yMDE0LzA4L2RlY29uc3RydWN0aW5nLWZsb2F0cy1mcmV4cC1hbmQtbGRleHAuaHRtbCAqLwoJCTxwcmltaXRpdmU6CgkJbGV0IG1hbnRpc3NhID0gX3NlbGY7CgkJbGV0IGV4cG9uZW50ID0gc2wudG9GbG9hdChfb3BlcmFuZCk7CgkJbGV0IHN0ZXBzID0gTWF0aC5taW4oMy4wLCBNYXRoLmNlaWwoTWF0aC5hYnMoZXhwb25lbnQpIC8gMTAyMy4wKSk7CgkJbGV0IHJlc3VsdCA9IG1hbnRpc3NhOwoJCWZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykgewoJCQlyZXN1bHQgKj0gTWF0aC5wb3coMi4wLCBNYXRoLmZsb29yKChleHBvbmVudCArIGkpIC8gc3RlcHMpKTsKCQl9CgkJcmV0dXJuIHNsLmZsb2F0KHJlc3VsdCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    let mantissa = _self;
    let exponent = sl.toFloat(_operand);
    let steps = Math.min(3.0, Math.ceil(Math.abs(exponent) / 1023.0));
    let result = mantissa;
    for (let i = 0; i < steps; i++) {
      result *= Math.pow(2.0, Math.floor((exponent + i) / steps));
    }
    return sl.float(result);
  }, ["self", "operand"]),
], [
  ["log"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlpZihfc2VsZiA+PSAwLjApIHsKCQkJcmV0dXJuIHNsLmZsb2F0KAoJCQkJTWF0aC5sb2coX3NlbGYpCgkJCSk7CgkJfQoJCT4KCQlDb21wbGV4KHNlbGYsIDAuMCkubG9nCgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    if (_self >= 0.0) {
      return sl.float(
        Math.log(_self),
      );
    }
    /* Statements */
    return _log_1(_Complex_2(_self, 0.0));
  }, ["self"]),
], [
  ["log"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCU1hdGgubG9nKF9zZWxmKSAvIE1hdGgubG9nKHNsLnRvRmxvYXQoX2Jhc2UpKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _base) {
    /* Primitive */
    return sl.float(
      Math.log(_self) / Math.log(sl.toFloat(_base)),
    );
  }, ["self", "base"]),
], [
  ["log10"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCU1hdGgubG9nMTAoX3NlbGYpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.float(
      Math.log10(_self),
    );
  }, ["self"]),
], [
  ["log2"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCU1hdGgubG9nMihfc2VsZikKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.float(
      Math.log2(_self),
    );
  }, ["self"]),
], [
  ["mantissaExponent"],
  ["x", "b"],
  "eyA6eCA6YiB8CgkJbGV0IGkgPSB4LmludGVnZXJQYXJ0OwoJCWxldCBrID0gaS5pbnRlZ2VyTGVuZ3RoKGIpOwoJCVsKCQkJeCAvIChiIF4gayksCgkJCWsKCQldCgl9",
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    let _i = _integerPart_1(_x);
    let _k = _integerLength_2(_i, _b);
    return [_solidus_2(_x, _circumflexAccent_2(_b, _k)), _k];
  }, ["x", "b"]),
], [
  ["maximum", "max"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0Zsb2F0KF9vcGVyYW5kKSkgewoJCQlyZXR1cm4gc2wuZmxvYXQoCgkJCQlNYXRoLm1heChfc2VsZiwgX29wZXJhbmQpCgkJCSk7CgkJfQoJCT4KCQltYXhpbXVtKG9wZXJhbmQsIHNlbGYpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return sl.float(
        Math.max(_self, _operand),
      );
    }
    /* Statements */
    return _maximum_2(_operand, _self);
  }, ["self", "operand"]),
], [
  ["minimum", "min"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0Zsb2F0KF9vcGVyYW5kKSkgewoJCQlyZXR1cm4gc2wuZmxvYXQoCgkJCQlNYXRoLm1pbihfc2VsZiwgX29wZXJhbmQpCgkJCSk7CgkJfQoJCT4KCQltaW5pbXVtKG9wZXJhbmQsIHNlbGYpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return sl.float(
        Math.min(_self, _operand),
      );
    }
    /* Statements */
    return _minimum_2(_operand, _self);
  }, ["self", "operand"]),
], [
  ["minkowskiQuestionMark"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHkgPSAoeCAvIDEuMCkuZmxvb3JGbG9hdDsKCQlsZXQgcCA9IHggJSAxLjA7CgkJbGV0IHEgPSAxLjAgLSBwOwoJCWxldCBkID0gMC41OwoJCXsKCQkJeSArIGQgPiB5CgkJfS53aGlsZVRydWUgewoJCQkocCA8IHEpLmlmIHsKCQkJCXEgOj0gcSAtIHAKCQkJfSB7CgkJCQlwIDo9IHAgLSBxOwoJCQkJeSA6PSB5ICsgZAoJCQl9OwoJCQlkIDo9IGQgLyAyLjAKCQl9OwoJCXkKCX0=",
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _y = _floorFloat_1(_solidus_2(_x, 1.0));
    let _p = _percentSign_2(_x, 1.0);
    let _q = _hyphenMinus_2(1.0, _p);
    let _d = 0.5;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_plusSign_2(_y, _d), _y);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _if_3(
          _lessThanSign_2(_p, _q),
          sl.annotateFunction(function () {
            /* Statements */
            return _q = _hyphenMinus_2(_q, _p);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _p = _hyphenMinus_2(_p, _q);
            return _y = _plusSign_2(_y, _d);
          }, []),
        );
        return _d = _solidus_2(_d, 2.0);
      }, []),
    );
    return _y;
  }, ["x"]),
], [
  ["mod", "percentSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0Zsb2F0KF9vcGVyYW5kKSkgewoJCQlyZXR1cm4gc2wuZmxvYXQoCgkJCQkoKF9zZWxmICUgX29wZXJhbmQpICsgX29wZXJhbmQpICUgX29wZXJhbmQKCQkJKTsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIG1vZC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return sl.float(
        ((_self % _operand) + _operand) % _operand,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _mod_2);
  }, ["self", "operand"]),
], [
  ["newtonRaphsonMethod"],
  ["epsilon", "tolerance", "iterationCount", "x0", "f/1", "fPrime/1"],
  "eyA6ZXBzaWxvbiA6dG9sZXJhbmNlIDppdGVyYXRpb25Db3VudCA6eDAgOmYvMSA6ZlByaW1lLzEgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlpdGVyYXRpb25Db3VudC50aW1lc1JlcGVhdCB7CgkJCQlsZXQgeSA9IGYoeDApOwoJCQkJbGV0IHlQcmltZSA9IGZQcmltZSh4MCk7CgkJCQlsZXQgeDEgPSAoeVByaW1lLmFicyA+IGVwc2lsb24pLmlmIHsKCQkJCQl4MCAtICh5IC8geVByaW1lKQoJCQkJfSB7CgkJCQkJzrUuZXJyb3IoJ25ld3RvblJhcGhzb25NZXRob2Q6IHkgPCDOtScsIFt0b2xlcmFuY2UsIGl0ZXJhdGlvbkNvdW50XSkKCQkJCX07CgkJCQkoKHgxIC0geDApLmFicyA8PSB0b2xlcmFuY2UpLmlmVHJ1ZSB7CgkJCQkJeDEucmV0dXJuCgkJCQl9OwoJCQkJeDAgOj0geDEKCQkJfTsKCQkJJ25ld3RvblJhcGhzb25NZXRob2Q6IGZhaWxlZCB0byBjb252ZXJnZScuZXJyb3IKCQl9Cgl9",
  sl.annotateFunction(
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
      ); /* Statements */
      return _withReturn_1(sl.annotateFunction(function (_return_1) {
        sl.splArityCheck(
          _return_1,
          1,
          "Function definition: _return_1",
        ); /* Statements */
        _timesRepeat_2(
          _iterationCount,
          sl.annotateFunction(function () {
            /* Statements */
            let _y = _f_1(_x0);
            let _yPrime = _fPrime_1(_x0);
            let _x1 = _if_3(
              _greaterThanSign_2(_abs_1(_yPrime), _epsilon),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinus_2(_x0, _solidus_2(_y, _yPrime));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_3(_ε, "newtonRaphsonMethod: y < ε", [
                  _tolerance,
                  _iterationCount,
                ]);
              }, []),
            );
            _ifTrue_2(
              _lessThanSignEqualsSign_2(
                _abs_1(_hyphenMinus_2(_x1, _x0)),
                _tolerance,
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _return_1(_x1);
              }, []),
            );
            return _x0 = _x1;
          }, []),
        );
        return _error_1("newtonRaphsonMethod: failed to converge");
      }, ["return/1"]));
    },
    ["epsilon", "tolerance", "iterationCount", "x0", "f/1", "fPrime/1"],
  ),
], [
  ["nthRoot"],
  ["self", "aPositiveInteger"],
  "eyA6c2VsZiA6YVBvc2l0aXZlSW50ZWdlciB8CgkJKAoJCQlhUG9zaXRpdmVJbnRlZ2VyLmlzSW50ZWdlclZhbHVlZE51bWJlci5ub3QgfCB7CgkJCQlhUG9zaXRpdmVJbnRlZ2VyLmlzTmVnYXRpdmUKCQkJfQoJCSkuaWZUcnVlIHsKCQkJJ250aFJvb3Q6IG9ubHkgZGVmaW5lZCBmb3IgcG9zaXRpdmUgaW50ZWdlcnMnLmVycm9yCgkJfTsKCQlzZWxmLmlzTmVnYXRpdmUuaWYgewoJCQlhUG9zaXRpdmVJbnRlZ2VyLmlzT2RkLmlmIHsKCQkJCShzZWxmLm5lZ2F0ZSBeICgxLjAgLyBhUG9zaXRpdmVJbnRlZ2VyKSkubmVnYXRlCgkJCX0gewoJCQkJJ250aFJvb3Q6IG5lZ2F0aXZlIG51bWJlcnMgZG8gbm90IGhhdmUgZXZlbiByb290cy4nLmVycm9yCgkJCX0KCQl9IHsKCQkJc2VsZiBeICgxLjAgLyBhUG9zaXRpdmVJbnRlZ2VyKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aPositiveInteger) {
    /* Statements */
    _ifTrue_2(
      _verticalLine_2(
        _not_1(_isIntegerValuedNumber_1(_aPositiveInteger)),
        sl.annotateFunction(function () {
          /* Statements */
          return _isNegative_1(_aPositiveInteger);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("nthRoot: only defined for positive integers");
      }, []),
    );
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOdd_1(_aPositiveInteger),
          sl.annotateFunction(function () {
            /* Statements */
            return _negate_1(
              _circumflexAccent_2(
                _negate_1(_self),
                _solidus_2(1.0, _aPositiveInteger),
              ),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_1(
              "nthRoot: negative numbers do not have even roots.",
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _circumflexAccent_2(_self, _solidus_2(1.0, _aPositiveInteger));
      }, []),
    );
  }, ["self", "aPositiveInteger"]),
], [
  ["numerator"],
  ["self"],
  "eyA6c2VsZiB8CgkJSW50ZWdlcihzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Integer_1(_self);
  }, ["self"]),
], [
  ["one"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkxLjAKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 1.0;
  }, ["unused"]),
], [
  ["plus", "plusSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0Zsb2F0KF9vcGVyYW5kKSkgewoJCQljb25zdCBhbnN3ZXIgPSBfc2VsZiArIF9vcGVyYW5kOwoJCQlyZXR1cm4gc2wuY2hlY2tTbWFsbEludGVnZXJPdmVyZmxvdyhfc2VsZiwgX29wZXJhbmQsIGFuc3dlciwgJysnLCBfcGx1c18yKTsKCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIHBsdXMvMikKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      const answer = _self + _operand;
      return sl.checkSmallIntegerOverflow(
        _self,
        _operand,
        answer,
        "+",
        _plus_2,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _plus_2);
  }, ["self", "operand"]),
], [
  ["power", "circumflexAccent"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0Zsb2F0LmlmIHsKCQkJb3BlcmFuZC5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWYgewoJCQkJc2VsZi5yYWlzZWRUb0ludGVnZXIoCgkJCQkJSW50ZWdlcihvcGVyYW5kKQoJCQkJKQoJCQl9IHsKCQkJCXNlbGYuaXNOZWdhdGl2ZS5pZiB7CgkJCQkJQ29tcGxleChzZWxmLCAwLjApIF4gb3BlcmFuZAoJCQkJfSB7CgkJCQkJc2VsZi5yYWlzZWRUb0Zsb2F0KG9wZXJhbmQpCgkJCQl9CgkJCX0KCQl9IHsKCQkJb3BlcmFuZC5hZGFwdFRvTnVtYmVyQW5kQXBwbHkoc2VsZiwgcG93ZXIvMikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isFloat_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isIntegerValuedNumber_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _raisedToInteger_2(_self, _Integer_1(_operand));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isNegative_1(_self),
              sl.annotateFunction(function () {
                /* Statements */
                return _circumflexAccent_2(_Complex_2(_self, 0.0), _operand);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _raisedToFloat_2(_self, _operand);
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_operand, _self, _power_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mbG9hdFN0cmluZygxMEwpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floatString_2(_self, 10n);
  }, ["self"]),
], [
  ["printStringToAtMostPlaces"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmlzSW50ZWdlclZhbHVlZE51bWJlci5pZiB7CgkJCXNlbGYucHJpbnRTdHJpbmcKCQl9IHsKCQkJc2VsZi5kZWNpbWFsU3RyaW5nVG9TY2FsZShhbkludGVnZXIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _printString_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _decimalStringToScale_2(_self, _anInteger);
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["printStringWithCommas"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi50b0xvY2FsZVN0cmluZygnZW4tVVMnKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.toLocaleString("en-US"),
    );
  }, ["self"]),
], [
  ["quotientFloat"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5xdW90aWVudEJ5KG9wZXJhbmQsIHRydW5jYXRlRmxvYXQvMSkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _quotientBy_3(_self, _operand, _truncateFloat_1);
  }, ["self", "operand"]),
], [
  ["radixString"],
  ["self", "radix"],
  "eyA6c2VsZiBTbWFsbEludGVnZXIgOnJhZGl4IFNtYWxsSW50ZWdlciB8CgkJKHJhZGl4ID0gMTBMKS5pZiB7CgkJCXNlbGYucHJpbnRTdHJpbmcKCQl9IHsKCQkJbGV0IHVuc2lnbmVkQW5zd2VyID0gJyViJScuZm9ybWF0KAoJCQkJWwoJCQkJCXJhZGl4LmludGVnZXJTdHJpbmcoMTBMKSwKCQkJCQlzZWxmLmFicy5pbnRlZ2VyU3RyaW5nKHJhZGl4KQoJCQkJXQoJCQkpOwoJCQlzZWxmLmlzTmVnYXRpdmUuaWYgewoJCQkJJy0nICsrIHVuc2lnbmVkQW5zd2VyCgkJCX0gewoJCQkJdW5zaWduZWRBbnN3ZXIKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    _self = _SmallInteger_1(_self);
    _radix = _SmallInteger_1(_radix);
    return _if_3(
      _equalsSign_2(_radix, 10n),
      sl.annotateFunction(function () {
        /* Statements */
        return _printString_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _unsignedAnswer = _format_2("%b%", [
          _integerString_2(_radix, 10n),
          _integerString_2(_abs_1(_self), _radix),
        ]);
        return _if_3(
          _isNegative_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSignPlusSign_2("-", _unsignedAnswer);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _unsignedAnswer;
          }, []),
        );
      }, []),
    );
  }, ["self", "radix"]),
], [
  ["raisedToFloat"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0Zsb2F0KF9vcGVyYW5kKSkgewoJCQlsZXQgYW5zd2VyID0gTWF0aC5wb3coX3NlbGYsIF9vcGVyYW5kKTsKCQkJcmV0dXJuIHNsLmNoZWNrU21hbGxJbnRlZ2VyT3ZlcmZsb3coX3NlbGYsIF9vcGVyYW5kLCBhbnN3ZXIsICdeJywgX3Bvd2VyXzIpOwoJCX0KCQk+CgkJJ0Zsb2F0Pj5yYWlzZWRUb0Zsb2F0OiBub3QgRmxvYXQnLmVycm9yCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      let answer = Math.pow(_self, _operand);
      return sl.checkSmallIntegerOverflow(
        _self,
        _operand,
        answer,
        "^",
        _power_2,
      );
    }
    /* Statements */
    return _error_1("Float>>raisedToFloat: not Float");
  }, ["self", "operand"]),
], [
  ["raisedToPositiveInteger"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi51bmNoZWNrZWRQb3dlcigKCQkJU21hbGxJbnRlZ2VyKG9wZXJhbmQpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _uncheckedPower_2(_self, _SmallInteger_1(_operand));
  }, ["self", "operand"]),
], [
  ["realDigits"],
  ["self", "base", "size"],
  "eyA6c2VsZiA6YmFzZSA6c2l6ZSB8CgkJKGJhc2UgIT0gMTApLmlmIHsKCQkJc2VsZi5lcnJvcignRmxvYXQ+PnJlYWxEaWdpdHM6IG5vdCBpbXBsZW1lbnRlZCB1bmxlc3MgYmFzZT0xMCcpCgkJfSB7CgkJCWxldCB4ID0gc2VsZi5hYnM7CgkJCSh4ID0gMCkuaWYgewoJCQkJW0xpc3Qoc2l6ZSwgMC4wKSwgMS4wXQoJCQl9IHsKCQkJCWxldCBleHBvbmVudCA9ICh4LmxvZzEwICsgMS4wKS5yb3VuZDsKCQkJCVsKCQkJCQkoCgkJCQkJCSh4ICogKDEwLjAgXiAoc2l6ZSAtIGV4cG9uZW50KSkpCgkJCQkJCS5yb3VuZAoJCQkJCQkuaW50ZWdlckRpZ2l0cygxMEwsIHNpemUpCgkJCQkJKSwKCQkJCQlleHBvbmVudAoJCQkJXQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _base, _size) {
    /* Statements */
    return _if_3(
      _exclamationMarkEqualsSign_2(_base, 10n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "Float>>realDigits: not implemented unless base=10",
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _abs_1(_self);
        return _if_3(
          _equalsSign_2(_x, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return [_List_2(_size, 0.0), 1.0];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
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
          }, []),
        );
      }, []),
    );
  }, ["self", "base", "size"]),
], [
  ["realExponent"],
  ["x", "b"],
  "eyA6eCA6YiB8CgkJeC5hYnMubG9nKGIpCgl9",
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _log_2(_abs_1(_x), _b);
  }, ["x", "b"]),
], [
  ["remainder", "reverseSolidusReverseSolidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0Zsb2F0KF9vcGVyYW5kKSkgewoJCQlyZXR1cm4gc2wuZmxvYXQoCgkJCQlfc2VsZiAlIF9vcGVyYW5kCgkJCSk7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCByZW1haW5kZXIvMikKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      return sl.float(
        _self % _operand,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _remainder_2);
  }, ["self", "operand"]),
], [
  ["replaceNaN"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJeC5pc05hTi5pZiB7CgkJCXkKCQl9IHsKCQkJeAoJCX0KCX0=",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _if_3(
      _isNaN_1(_x),
      sl.annotateFunction(function () {
        /* Statements */
        return _y;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _x;
      }, []),
    );
  }, ["x", "y"]),
], [
  ["round"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gTnVtYmVyLmlzRmluaXRlKF9zZWxmKQoJCT8gc2wuaW50ZWdlcihNYXRoLnJvdW5kKF9zZWxmKSkKCQk6IHNsLmZsb2F0KF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Number.isFinite(_self)
      ? sl.integer(Math.round(_self))
      : sl.float(_self);
  }, ["self"]),
], [
  ["roundFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCU1hdGgucm91bmQoX3NlbGYpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.float(
      Math.round(_self),
    );
  }, ["self"]),
], [
  ["roundTiesEven"],
  ["n"],
  "eyA6biB8CgkJKG4uZnJhY3Rpb25hbFBhcnQuYWJzID0gMC41KS5pZiB7CgkJCTJMICogKG4gLyAyLjApLnJvdW5kCgkJfSB7CgkJCW4ucm91bmQKCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_abs_1(_fractionalPart_1(_n)), 0.5),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(2n, _round_1(_solidus_2(_n, 2.0)));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _round_1(_n);
      }, []),
    );
  }, ["n"]),
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["sign"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCU1hdGguc2lnbihfc2VsZikKCQkpOwoJCT4KCQkvKgoJCShzZWxmIDwgMCkuaWYgewoJCQktMQoJCX0gewoJCQkoc2VsZiA+IDApLmlmIHsKCQkJCTEKCQkJfSB7CgkJCQkwCgkJCX0KCQl9CgkJKi8KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.float(
      Math.sign(_self),
    );
  }, ["self"]),
], [
  ["signExponentMantissa"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBmbG9hdCA9IG5ldyBGbG9hdDY0QXJyYXkoMSk7CgkJY29uc3QgYnl0ZXMgPSBuZXcgVWludDhBcnJheShmbG9hdC5idWZmZXIpOwoJCWZsb2F0WzBdID0gX3NlbGY7CgkJY29uc3Qgc2lnbiA9IGJ5dGVzWzddID4+IDc7CgkJY29uc3QgZXhwb25lbnQgPSAoKGJ5dGVzWzddICYgMHg3ZikgPDwgNCB8IGJ5dGVzWzZdID4+IDQpIC0gMHgzZmY7CgkJYnl0ZXNbN10gPSAweDNmOwoJCWJ5dGVzWzZdIHw9IDB4ZjA7CgkJcmV0dXJuIHNsLmZsb2F0TGlzdCgKCQkJW3NpZ24sIGV4cG9uZW50LCBmbG9hdFswXV0KCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const float = new Float64Array(1);
    const bytes = new Uint8Array(float.buffer);
    float[0] = _self;
    const sign = bytes[7] >> 7;
    const exponent = ((bytes[7] & 0x7f) << 4 | bytes[6] >> 4) - 0x3ff;
    bytes[7] = 0x3f;
    bytes[6] |= 0xf0;
    return sl.floatList(
      [sign, exponent, float[0]],
    );
  }, ["self"]),
], [
  ["signedPower", "circumflexAccentAsterisk"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZiAoc2wuaXNGbG9hdChfb3BlcmFuZCkpIHsKCQkJaWYoX3NlbGYgPCAwKSB7CgkJCQlyZXR1cm4gc2wuZmxvYXQoCgkJCQkJMCAtIE1hdGgucG93KDAuMCAtIF9zZWxmLCBfb3BlcmFuZCkKCQkJCSk7CgkJCX0gewoJCQkJcmV0dXJuIHNsLmZsb2F0KAoJCQkJCU1hdGgucG93KF9zZWxmLCBfb3BlcmFuZCkKCQkJCSk7CgkJCX0KCQl9CgkJPgoJCW9wZXJhbmQuYWRhcHRUb051bWJlckFuZEFwcGx5KHNlbGYsIHNpZ25lZFBvd2VyLzIpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      if (_self < 0) {
        return sl.float(
          0 - Math.pow(0.0 - _self, _operand),
        );
      }
      {
        return sl.float(
          Math.pow(_self, _operand),
        );
      }
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _signedPower_2);
  }, ["self", "operand"]),
], [
  ["squareRoot", "sqrt"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc05lZ2F0aXZlLmlmIHsKCQkJQ29tcGxleChzZWxmLCAwLjApLnNxcnQKCQl9IHsKCQkJc2VsZi51bmNoZWNrZWRTcXVhcmVSb290CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _sqrt_1(_Complex_2(_self, 0.0));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedSquareRoot_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmludFN0cmluZwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _printString_1(_self);
  }, ["self"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0Zsb2F0KF9vcGVyYW5kKSkgewoJCQljb25zdCBhbnN3ZXIgPSBfc2VsZiAtIF9vcGVyYW5kOwoJCQlyZXR1cm4gc2wuY2hlY2tTbWFsbEludGVnZXJPdmVyZmxvdyhfc2VsZiwgX29wZXJhbmQsIGFuc3dlciwgJy0nLCBfc3VidHJhY3RfMik7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCBzdWJ0cmFjdC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      const answer = _self - _operand;
      return sl.checkSmallIntegerOverflow(
        _self,
        _operand,
        answer,
        "-",
        _subtract_2,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _subtract_2);
  }, ["self", "operand"]),
], [
  ["surd"],
  ["x", "n"],
  "eyA6eCA6biB8CgkJKHggPCAwKS5pZiB7CgkJCTAgLSBzdXJkKDAgLSB4LCBuKQoJCX0gewoJCQl4IF4gRmxvYXQoMSAvIG4pCgkJfQoJfQ==",
  sl.annotateFunction(function (_x, _n) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_x, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(0n, _surd_2(_hyphenMinus_2(0n, _x), _n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _circumflexAccent_2(_x, _Float_1(_solidus_2(1n, _n)));
      }, []),
    );
  }, ["x", "n"]),
], [
  ["times", "asterisk"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0Zsb2F0KF9vcGVyYW5kKSkgewoJCQljb25zdCBhbnN3ZXIgPSBfc2VsZiAqIF9vcGVyYW5kOwoJCQlyZXR1cm4gc2wuY2hlY2tTbWFsbEludGVnZXJPdmVyZmxvdyhfc2VsZiwgX29wZXJhbmQsIGFuc3dlciwgJyonLCBfdGltZXNfMik7CgkJfQoJCT4KCQlvcGVyYW5kLmFkYXB0VG9OdW1iZXJBbmRBcHBseShzZWxmLCB0aW1lcy8yKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    if (sl.isFloat(_operand)) {
      const answer = _self * _operand;
      return sl.checkSmallIntegerOverflow(
        _self,
        _operand,
        answer,
        "*",
        _times_2,
      );
    }
    /* Statements */
    return _adaptToNumberAndApply_3(_operand, _self, _times_2);
  }, ["self", "operand"]),
], [
  ["truncateFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCU1hdGgudHJ1bmMoX3NlbGYpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.float(
      Math.trunc(_self),
    );
  }, ["self"]),
], [
  ["uncheckedCountLeadingZeroes"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlpZihzbC5pc0JpdHdpc2UoX3NlbGYpKSB7CgkJCXJldHVybiBzbC5mbG9hdCgKCQkJCU1hdGguY2x6MzIoX3NlbGYpCgkJCSk7CgkJfQoJCT4KCQlzZWxmLmVycm9yKCdGbG9hdD4+dW5jaGVja2VkQ291bnRMZWFkaW5nWmVyb2VzJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    if (sl.isBitwise(_self)) {
      return sl.float(
        Math.clz32(_self),
      );
    }
    /* Statements */
    return _error_2(_self, "Float>>uncheckedCountLeadingZeroes");
  }, ["self"]),
], [
  ["uncheckedCountTrailingZeroes"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlsZXQgbiA9IF9zZWxmOwoJCW4gPj4+PSAwLjA7CgkJaWYgKG4gPT09IDAuMCkgewoJCQlyZXR1cm4gMzIuMDsKCQl9CgkJbiAmPSAtbjsKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCTMxLjAgLSBNYXRoLmNsejMyKG4pCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    let n = _self;
    n >>>= 0.0;
    if (n === 0.0) {
      return 32.0;
    }
    n &= -n;
    return sl.float(
      31.0 - Math.clz32(n),
    );
  }, ["self"]),
], [
  ["uncheckedDivide"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCV9zZWxmIC8gX29wZXJhbmQKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    return sl.float(
      _self / _operand,
    );
  }, ["self", "operand"]),
], [
  ["uncheckedFloatString"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCTxwcmltaXRpdmU6CgkJaWYoT2JqZWN0LmlzKF9zZWxmLCAtMC4wKSkgewoJCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQkJIi0wIgoJCQkpCgkJfTsKCQlpZihOdW1iZXIuaXNGaW5pdGUoX3NlbGYpKSB7CgkJCXJldHVybiBzbC5zdHJpbmcoCgkJCQlfc2VsZi50b1N0cmluZygKCQkJCQlzbC50b0Zsb2F0KF9yYWRpeCkKCQkJCSkudG9VcHBlckNhc2UoKQoJCQkpOwoJCX07CgkJcmV0dXJuIHNsLnN0cmluZygKCQkJX3NlbGYudG9TdHJpbmcoKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _radix) {
    /* Primitive */
    if (Object.is(_self, -0.0)) {
      return sl.string(
        "-0",
      );
    }
    if (Number.isFinite(_self)) {
      return sl.string(
        _self.toString(
          sl.toFloat(_radix),
        ).toUpperCase(),
      );
    }
    return sl.string(
      _self.toString(),
    );
  }, ["self", "radix"]),
], [
  ["uncheckedIeeeRemainder"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBkaXZpZGVuZCA9IF9zZWxmOwoJCWNvbnN0IGRpdmlzb3IgPSBfb3BlcmFuZDsKCQlpZiAoT2JqZWN0LmlzKGRpdmlzb3IsIDAuMCkKCQkJfHwgIU51bWJlci5pc0Zpbml0ZShkaXZpZGVuZCkKCQkJfHwgTnVtYmVyLmlzTmFOKGRpdmlkZW5kKQoJCQl8fCBOdW1iZXIuaXNOYU4oZGl2aXNvcikKCQkpIHsKCQkJcmV0dXJuIHNsLmZsb2F0KE5hTik7CgkJfQoJCWlmICghTnVtYmVyLmlzRmluaXRlKGRpdmlzb3IpCgkJCXx8IE9iamVjdC5pcyhkaXZpZGVuZCwgMC4wKQoJCSkgewoJCQlyZXR1cm4gc2wuZmxvYXQoZGl2aWRlbmQpOwoJCX0KCQljb25zdCBleGFjdFF1b3RpZW50ID0gZGl2aWRlbmQgLyBkaXZpc29yOwoJCWxldCByb3VuZGVkUXVvdGllbnQgPSBNYXRoLnJvdW5kKGV4YWN0UXVvdGllbnQpOwoJCWlmIChNYXRoLmFicyhleGFjdFF1b3RpZW50IC0gcm91bmRlZFF1b3RpZW50KSA9PT0gMC41KSB7CgkJCWlmIChyb3VuZGVkUXVvdGllbnQgJSAyLjAgIT09IDAuMCkgewoJCQkJcm91bmRlZFF1b3RpZW50ID0gcm91bmRlZFF1b3RpZW50ICsgKGV4YWN0UXVvdGllbnQgPiByb3VuZGVkUXVvdGllbnQgPyAxLjAgOiAtMS4wKTsKCQkJfQoJCX0KCQljb25zdCByZW1haW5kZXIgPSBkaXZpZGVuZCAtIChkaXZpc29yICogcm91bmRlZFF1b3RpZW50KTsKCQlyZXR1cm4gc2wuZmxvYXQocmVtYWluZGVyKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const dividend = _self;
    const divisor = _operand;
    if (
      Object.is(divisor, 0.0) ||
      !Number.isFinite(dividend) ||
      Number.isNaN(dividend) ||
      Number.isNaN(divisor)
    ) {
      return sl.float(NaN);
    }
    if (
      !Number.isFinite(divisor) ||
      Object.is(dividend, 0.0)
    ) {
      return sl.float(dividend);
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
    return sl.float(remainder);
  }, ["self", "operand"]),
], [
  ["uncheckedPower"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBhbnN3ZXIgPSBNYXRoLnBvdyhfc2VsZiwgX29wZXJhbmQpOwoJCXJldHVybiBzbC5jaGVja1NtYWxsSW50ZWdlck92ZXJmbG93KF9zZWxmLCBfb3BlcmFuZCwgYW5zd2VyLCAnXicsIF9wb3dlcl8yKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const answer = Math.pow(_self, _operand);
    return sl.checkSmallIntegerOverflow(_self, _operand, answer, "^", _power_2);
  }, ["self", "operand"]),
], [
  ["uncheckedSquareRoot"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCU1hdGguc3FydChfc2VsZikKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.float(
      Math.sqrt(_self),
    );
  }, ["self"]),
], [
  ["unsigned32BitWordList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBmNjQgPSBuZXcgRmxvYXQ2NEFycmF5KDEpOwoJCWNvbnN0IHUzMiA9IG5ldyBVaW50MzJBcnJheShmNjQuYnVmZmVyKTsKCQlmNjRbMF0gPSBfc2VsZjsKCQlyZXR1cm4gc2wuZmxvYXRMaXN0KAoJCQlbdTMyWzBdLCB1MzJbMV1dCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const f64 = new Float64Array(1);
    const u32 = new Uint32Array(f64.buffer);
    f64[0] = _self;
    return sl.floatList(
      [u32[0], u32[1]],
    );
  }, ["self"]),
], [
  ["zero"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkwLjAKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 0.0;
  }, ["unused"]),
]]);
_declareMethodList_3(["@Collection"], "Float", [[
  ["isNaN"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGlzTmFOLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _isNaN_1);
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Float", [[
  ["isRadixIntegerString"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYuaXNFbXB0eS5pZiB7CgkJCWZhbHNlCgkJfSB7CgkJCXJhZGl4LmNhc2VPZigKCQkJCVsKCQkJCQkyTCAtPiB7CgkJCQkJCXNlbGYubWF0Y2hlc1JlZ3VsYXJFeHByZXNzaW9uKCdeWzAtMSstXSskJykKCQkJCQl9LAoJCQkJCTRMIC0+IHsKCQkJCQkJc2VsZi5tYXRjaGVzUmVndWxhckV4cHJlc3Npb24oJ15bMC0zKy1dKyQnKQoJCQkJCX0sCgkJCQkJOEwgLT4gewoJCQkJCQlzZWxmLm1hdGNoZXNSZWd1bGFyRXhwcmVzc2lvbignXlswLTcrLV0rJCcpCgkJCQkJfSwKCQkJCQkxMEwgLT4gewoJCQkJCQlzZWxmLm1hdGNoZXNSZWd1bGFyRXhwcmVzc2lvbignXlswLTkrLV0rJCcpCgkJCQkJfSwKCQkJCQkxNkwgLT4gewoJCQkJCQlzZWxmLm1hdGNoZXNSZWd1bGFyRXhwcmVzc2lvbignXlswLTlBLUZhLWYrLV0rJCcpCgkJCQkJfQoJCQkJXQoJCQkpIHsKCQkJCWxldCBjID0gc2VsZi5jaGFyYWN0ZXJzOwoJCQkJKAoJCQkJCWNbMV0gPSAnLScgfCB7CgkJCQkJCWNbMV0gPSAnKycKCQkJCQl9CgkJCQkpLmlmVHJ1ZSB7CgkJCQkJYy5yZW1vdmVBdCEoMSkKCQkJCX07CgkJCQljLmNvbGxlY3QoZGlnaXRWYWx1ZS8xKS5hbGxUcnVlIHsgOmVhY2ggfAoJCQkJCWVhY2ggPj0gMEwgJiB7CgkJCQkJCWVhY2ggPCByYWRpeAoJCQkJCX0KCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOf_3(
          _radix,
          [
            _hyphenMinusGreaterThanSign_2(
              2n,
              sl.annotateFunction(function () {
                /* Statements */
                return _matchesRegularExpression_2(_self, "^[0-1+-]+$");
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              4n,
              sl.annotateFunction(function () {
                /* Statements */
                return _matchesRegularExpression_2(_self, "^[0-3+-]+$");
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              8n,
              sl.annotateFunction(function () {
                /* Statements */
                return _matchesRegularExpression_2(_self, "^[0-7+-]+$");
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              10n,
              sl.annotateFunction(function () {
                /* Statements */
                return _matchesRegularExpression_2(_self, "^[0-9+-]+$");
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              16n,
              sl.annotateFunction(function () {
                /* Statements */
                return _matchesRegularExpression_2(_self, "^[0-9A-Fa-f+-]+$");
              }, []),
            ),
          ],
          sl.annotateFunction(function () {
            /* Statements */
            let _c = _characters_1(_self);
            _ifTrue_2(
              _verticalLine_2(
                _equalsSign_2(_at_2(_c, 1n), "-"),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_at_2(_c, 1n), "+");
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _removeAtInPlace_2(_c, 1n);
              }, []),
            );
            return _allTrue_2(
              _collect_2(_c, _digitValue_1),
              sl.annotateFunction(function (_each) {
                /* Statements */
                return _ampersand_2(
                  _greaterThanSignEqualsSign_2(_each, 0n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lessThanSign_2(_each, _radix);
                  }, []),
                );
              }, ["each"]),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "radix"]),
], [
  ["parseDecimalNumeral"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlzZWxmLmlzRGVjaW1hbE51bWVyYWxTdHJpbmcuaWYgewoJCQlzZWxmLnVuY2hlY2tlZFBhcnNlRmxvYXQKCQl9IHsKCQkJZWxzZUNsYXVzZSgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isDecimalNumeralString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedParseFloat_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
], [
  ["parseDecimalNumeral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZURlY2ltYWxOdW1lcmFsIHsKCQkJc2VsZi5lcnJvcigncGFyc2VEZWNpbWFsTnVtZXJhbDogaW52YWxpZCBpbnB1dCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseDecimalNumeral_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseDecimalNumeral: invalid input");
      }, []),
    );
  }, ["self"]),
], [
  ["parseFloat"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlzZWxmLmlzRmxvYXRTdHJpbmcuaWYgewoJCQlzZWxmLnVuY2hlY2tlZFBhcnNlRmxvYXQKCQl9IHsKCQkJZWxzZUNsYXVzZSgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isFloatString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedParseFloat_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
], [
  ["parseFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZUZsb2F0IHsKCQkJc2VsZi5lcnJvcigncGFyc2VGbG9hdDogaW52YWxpZCBpbnB1dCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseFloat_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseFloat: invalid input");
      }, []),
    );
  }, ["self"]),
], [
  ["parseScientificNotation"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlzZWxmLmlzU2NpZW50aWZpY05vdGF0aW9uU3RyaW5nLmlmIHsKCQkJc2VsZi51bmNoZWNrZWRQYXJzZUZsb2F0CgkJfSB7CgkJCWVsc2VDbGF1c2UoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isScientificNotationString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedParseFloat_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
], [
  ["parseScientificNotation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZVNjaWVudGlmaWNOb3RhdGlvbiB7CgkJCXNlbGYuZXJyb3IoJ3BhcnNlU2NpZW50aWZpY05vdGF0aW9uOiBpbnZhbGlkIGlucHV0JykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseScientificNotation_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseScientificNotation: invalid input");
      }, []),
    );
  }, ["self"]),
], [
  ["parseSexagesimal"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYuc3BsaXRPbignOycpOwoJCWxldCBbcCwgcV0gPSBbYSwgYl0uY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5zcGxpdE9uKCcsJykuY29sbGVjdChwYXJzZURlY2ltYWxJbnRlZ2VyLzEpCgkJfTsKCQlsZXQgW20sIG5dID0gW3AsIHFdLmNvbGxlY3Qoc2l6ZS8xKTsKCQkocCAqICg2MEwgXiAobSAtIDFMKS50b0J5KDBMLCAtMUwpKSkuc3VtICsgKHEgLyAoNjBMIF4gMUwudG8obikpKS5zdW0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_splitOn_2(_self, ";"), 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let __SplVar2 = _assertIsOfSize_2(
      _collect_2(
        [_a, _b],
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _collect_2(_splitOn_2(_each, ","), _parseDecimalInteger_1);
        }, ["each"]),
      ),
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
  }, ["self"]),
], [
  ["parseSmallInteger"],
  ["self", "radix", "elseClause/0"],
  "eyA6c2VsZiA6cmFkaXggOmVsc2VDbGF1c2UvMCB8CgkJcmFkaXguaXNJbnRlZ2VyVmFsdWVkTnVtYmVyLmlmIHsKCQkJKAoJCQkJcmFkaXguaXNCZXR3ZWVuKDFMLCAzNkwpICYgewoJCQkJCXNlbGYuaXNSYWRpeEludGVnZXJTdHJpbmcocmFkaXgpCgkJCQl9CgkJCSkuaWYgewoJCQkJbGV0IGFuc3dlciA9IHNlbGYudW5jaGVja2VkUGFyc2VTbWFsbEludGVnZXIocmFkaXgpOwoJCQkJYW5zd2VyLmlzU21hbGxJbnRlZ2VyLmlmIHsKCQkJCQlhbnN3ZXIKCQkJCX0gewoJCQkJCWVsc2VDbGF1c2UoKQoJCQkJfQoJCQl9IHsKCQkJCWVsc2VDbGF1c2UoKQoJCQl9CgkJfSB7CgkJCWVsc2VDbGF1c2UoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _radix, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _radix, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_radix),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _ampersand_2(
            _isBetween_3(_radix, 1n, 36n),
            sl.annotateFunction(function () {
              /* Statements */
              return _isRadixIntegerString_2(_self, _radix);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            let _answer = _uncheckedParseSmallInteger_2(_self, _radix);
            return _if_3(
              _isSmallInteger_1(_answer),
              sl.annotateFunction(function () {
                /* Statements */
                return _answer;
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
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "radix", "elseClause/0"]),
], [
  ["parseSmallInteger"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCXNlbGYucGFyc2VTbWFsbEludGVnZXIocmFkaXgpIHsKCQkJc2VsZi5lcnJvcigncGFyc2VTbWFsbEludGVnZXI6IGludmFsaWQgaW5wdXQnLCBbcmFkaXhdKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _parseSmallInteger_3(
      _self,
      _radix,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "parseSmallInteger: invalid input", [_radix]);
      }, []),
    );
  }, ["self", "radix"]),
], [
  ["uncheckedParseFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZmxvYXQoCgkJCU51bWJlci5wYXJzZUZsb2F0KF9zZWxmKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.float(
      Number.parseFloat(_self),
    );
  }, ["self"]),
], [
  ["uncheckedParseSmallInteger"],
  ["self", "radix"],
  "eyA6c2VsZiA6cmFkaXggfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNsLmZsb2F0KAoJCQlOdW1iZXIucGFyc2VJbnQoX3NlbGYsIHNsLnRvRmxvYXQoX3JhZGl4KSkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _radix) {
    /* Primitive */
    return sl.float(
      Number.parseInt(_self, sl.toFloat(_radix)),
    );
  }, ["self", "radix"]),
]]);
_declareMethodList_3(["List"], "Float", [[
  ["fromSignExponentMantissa"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtzLCBlLCBtXSA9IHNlbGY7CgkJKC0xTCBeIHMpICogRmxvYXQoMkwgXiBlKSAqIG0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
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
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "Float", [[
  ["eulersNumber"],
  [],
  "ewoJCTEuMC5leHAKCX0=",
  sl.annotateFunction(function () {
    /* Statements */
    return _exp_1(1.0);
  }, []),
]]);
