/*  Requires: Float Fraction Integer List String System  */

_declareType_6(
  "Decimal",
  false,
  "Decimal",
  ["@Object", "@Store", "@Equal", "@Compare", "@Number"],
  ["decimalFraction", "scale"],
  "Fraction",
);
_declareMethodList_3(["Decimal"], "Decimal", [[
  ["Decimal", "rescaleDecimal"],
  ["self", "scale"],
  "eyA6c2VsZiA6c2NhbGUgfAoJCURlY2ltYWwoCgkJCXNlbGYuZGVjaW1hbEZyYWN0aW9uLAoJCQlzY2FsZQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _Decimal_2(_decimalFraction_1(_self), _scale);
  }, ["self", "scale"]),
], [
  ["Float", "F", "decimalToFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZi5kZWNpbWFsRnJhY3Rpb24pCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Float_1(_decimalFraction_1(_self));
  }, ["self"]),
], [
  ["Integer", "L", "decimalToInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWYgewoJCQlJbnRlZ2VyKHNlbGYuZGVjaW1hbEZyYWN0aW9uKQoJCX0gewoJCQlzZWxmLmVycm9yKCdEZWNpbWFsPj5JbnRlZ2VyJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Integer_1(_decimalFraction_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Decimal>>Integer");
      }, []),
    );
  }, ["self"]),
], [
  ["SmallInteger", "decimalToSmallInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJU21hbGxJbnRlZ2VyKAoJCQlJbnRlZ2VyKHNlbGYpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _SmallInteger_1(_Integer_1(_self));
  }, ["self"]),
], [
  ["absoluteValue", "abs"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkRGVjaW1hbCgKCQkJc2VsZi5kZWNpbWFsRnJhY3Rpb24uYWJzLAoJCQlzZWxmLnNjYWxlCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedDecimal_2(
      _abs_1(_decimalFraction_1(_self)),
      _scale_1(_self),
    );
  }, ["self"]),
], [
  ["adaptToFractionAndApply"],
  ["self", "aFraction", "aFunction/2"],
  "eyA6c2VsZiA6YUZyYWN0aW9uIDphRnVuY3Rpb24vMiB8CgkJYUZ1bmN0aW9uKAoJCQlEZWNpbWFsKGFGcmFjdGlvbiwgc2VsZi5zY2FsZSksCgkJCXNlbGYKCQkpCgl9",
  sl.annotateFunction(function (_self, _aFraction, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFraction, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_Decimal_2(_aFraction, _scale_1(_self)), _self);
  }, ["self", "aFraction", "aFunction/2"]),
], [
  ["adaptToIntegerAndApply"],
  ["self", "anInteger", "aFunction/2"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphRnVuY3Rpb24vMiB8CgkJYUZ1bmN0aW9uKAoJCQlEZWNpbWFsKGFuSW50ZWdlciwgMEwpLAoJCQlzZWxmCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anInteger, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_Decimal_2(_anInteger, 0n), _self);
  }, ["self", "anInteger", "aFunction/2"]),
], [
  ["adaptToNumberAndApply"],
  ["self", "aNumber", "aFunction/2"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzIgfAoJCS8qIE1vZGVsOiBTbWFsbEludGVnZXIgfCBJbnRlZ2VyICovCgkJYU51bWJlci5pc0ludGVnZXIuaWYgewoJCQlhRnVuY3Rpb24oCgkJCQlEZWNpbWFsKGFOdW1iZXIsIDBMKSwKCQkJCXNlbGYKCQkJKQoJCX0gewoJCQlzZWxmLmVycm9yKCdEZWNpbWFsPj5hZGFwdFRvTnVtYmVyQW5kQXBwbHk6IG5vdCBpbnRlZ2VyJywgW2FOdW1iZXJdKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aNumber, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _isInteger_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_2(_Decimal_2(_aNumber, 0n), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Decimal>>adaptToNumberAndApply: not integer", [
          _aNumber,
        ]);
      }, []),
    );
  }, ["self", "aNumber", "aFunction/2"]),
], [
  ["ceiling"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGVjaW1hbChzZWxmLmRlY2ltYWxGcmFjdGlvbi5jZWlsaW5nLCAwTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Decimal_2(_ceiling_1(_decimalFraction_1(_self)), 0n);
  }, ["self"]),
], [
  ["continuedFraction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNpbWFsRnJhY3Rpb24uY29udGludWVkRnJhY3Rpb24KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _continuedFraction_1(_decimalFraction_1(_self));
  }, ["self"]),
], [
  ["decimalToFraction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNpbWFsRnJhY3Rpb24KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _decimalFraction_1(_self);
  }, ["self"]),
], [
  ["denominator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNpbWFsRnJhY3Rpb24uZGVub21pbmF0b3IKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _denominator_1(_decimalFraction_1(_self));
  }, ["self"]),
], [
  ["divide", "solidus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc1plcm8uaWYgewoJCQlJbmZpbml0eQoJCX0gewoJCQlvcGVyYW5kLmlzRGVjaW1hbC5pZiB7CgkJCQlkaXZpZGVEZWNpbWFsKHNlbGYsIG9wZXJhbmQsIG1heC8yKQoJCQl9IHsKCQkJCW9wZXJhbmQuYWRhcHRUb0RlY2ltYWxBbmRBcHBseShzZWxmLCBkaXZpZGUvMikKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isZero_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isDecimal_1(_operand),
          sl.annotateFunction(function () {
            /* Statements */
            return _divideDecimal_3(_self, _operand, _max_2);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToDecimalAndApply_3(_operand, _self, _divide_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["divideDecimal"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCURlY2ltYWwoCgkJCXNlbGYuZGVjaW1hbEZyYWN0aW9uIC8gb3BlcmFuZC5kZWNpbWFsRnJhY3Rpb24sCgkJCWFGdW5jdGlvbihzZWxmLnNjYWxlLCBvcGVyYW5kLnNjYWxlKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _Decimal_2(
      _solidus_2(_decimalFraction_1(_self), _decimalFraction_1(_operand)),
      _aFunction_2(_scale_1(_self), _scale_1(_operand)),
    );
  }, ["self", "operand", "aFunction/2"]),
], [
  ["floor"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNpbWFsRnJhY3Rpb24uZmxvb3IKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _floor_1(_decimalFraction_1(_self));
  }, ["self"]),
], [
  ["fractionalPart"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGVjaW1hbCgKCQkJc2VsZi5kZWNpbWFsRnJhY3Rpb24uZnJhY3Rpb25hbFBhcnQsCgkJCXNlbGYuc2NhbGUKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Decimal_2(
      _fractionalPart_1(_decimalFraction_1(_self)),
      _scale_1(_self),
    );
  }, ["self"]),
], [
  ["integerDigits", "decimalExpansion"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtkLCBuXSA9IHNlbGYucmVhbERpZ2l0czsKCQkobiA8IDBMKS5pZiB7CgkJCUxpc3Qobi5hYnMsIDBMKSArKyBkCgkJfSB7CgkJCWQKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_realDigits_1(_self), 2n);
    let _d = _at_2(__SplVar1, 1n);
    let _n = _at_2(__SplVar1, 2n);
    return _if_3(
      _lessThanSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSignPlusSign_2(_List_2(_abs_1(_n), 0n), _d);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _d;
      }, []),
    );
  }, ["self"]),
], [
  ["integerPart", "truncate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNpbWFsRnJhY3Rpb24uaW50ZWdlclBhcnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerPart_1(_decimalFraction_1(_self));
  }, ["self"]),
], [
  ["isCloseBy"],
  ["self", "aNumber", "epsilon"],
  "eyA6c2VsZiA6YU51bWJlciA6ZXBzaWxvbiB8CgkJRmxvYXQoc2VsZikuaXNDbG9zZUJ5KAoJCQlGbG9hdChhTnVtYmVyKSwKCQkJZXBzaWxvbgoJCSkKCX0=",
  sl.annotateFunction(function (_self, _aNumber, _epsilon) {
    /* Statements */
    return _isCloseBy_3(_Float_1(_self), _Float_1(_aNumber), _epsilon);
  }, ["self", "aNumber", "epsilon"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc0RlY2ltYWwuaWYgewoJCQlzZWxmLmRlY2ltYWxGcmFjdGlvbiA9IGFuT2JqZWN0LmRlY2ltYWxGcmFjdGlvbgoJCX0gewoJCQlhbk9iamVjdC5pc051bWJlci5pZiB7CgkJCQlhbk9iamVjdC5hZGFwdFRvRGVjaW1hbEFuZEFwcGx5KHNlbGYsIGFGdW5jdGlvbi8yKQoJCQl9IHsKCQkJCWZhbHNlCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _isDecimal_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(
          _decimalFraction_1(_self),
          _decimalFraction_1(_anObject),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isNumber_1(_anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToDecimalAndApply_3(_anObject, _self, _aFunction_2);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return false;
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["isExact"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isIntegerValuedNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNpbWFsRnJhY3Rpb24uaXNJbnRlZ2VyVmFsdWVkTnVtYmVyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumber_1(_decimalFraction_1(_self));
  }, ["self"]),
], [
  ["isLess", "lessThanSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0RlY2ltYWwuaWYgewoJCQlpc0xlc3NPbihzZWxmLCBvcGVyYW5kLCBkZWNpbWFsRnJhY3Rpb24vMSkKCQl9IHsKCQkJb3BlcmFuZC5hZGFwdFRvRGVjaW1hbEFuZEFwcGx5KHNlbGYsIGlzTGVzcy8yKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isDecimal_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _isLessOn_3(_self, _operand, _decimalFraction_1);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToDecimalAndApply_3(_operand, _self, _isLess_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["isNegative"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNpbWFsRnJhY3Rpb24uaXNOZWdhdGl2ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNegative_1(_decimalFraction_1(_self));
  }, ["self"]),
], [
  ["isNumber"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isPowerOfTwo"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNpbWFsRnJhY3Rpb24uaXNQb3dlck9mVHdvCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isPowerOfTwo_1(_decimalFraction_1(_self));
  }, ["self"]),
], [
  ["isRealValuedNumber"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isSmallIntegerValuedNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNpbWFsRnJhY3Rpb24uaXNTbWFsbEludGVnZXJWYWx1ZWROdW1iZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isSmallIntegerValuedNumber_1(_decimalFraction_1(_self));
  }, ["self"]),
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkRGVjaW1hbCgKCQkJc2VsZi5kZWNpbWFsRnJhY3Rpb24ubmVnYXRlLAoJCQlzZWxmLnNjYWxlCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedDecimal_2(
      _negate_1(_decimalFraction_1(_self)),
      _scale_1(_self),
    );
  }, ["self"]),
], [
  ["numerator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNpbWFsRnJhY3Rpb24ubnVtZXJhdG9yCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _numerator_1(_decimalFraction_1(_self));
  }, ["self"]),
], [
  ["one"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGVjaW1hbCgxLzEsIHNlbGYuc2NhbGUpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Decimal_2(_Fraction_2(1n, 1n), _scale_1(_self));
  }, ["self"]),
], [
  ["plus", "plusSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0RlY2ltYWwuaWYgewoJCQl1bmNoZWNrZWREZWNpbWFsKAoJCQkJc2VsZi5kZWNpbWFsRnJhY3Rpb24gKyBvcGVyYW5kLmRlY2ltYWxGcmFjdGlvbiwKCQkJCXNlbGYuc2NhbGUubWF4KG9wZXJhbmQuc2NhbGUpCgkJCSkKCQl9IHsKCQkJb3BlcmFuZC5hZGFwdFRvRGVjaW1hbEFuZEFwcGx5KHNlbGYsIHBsdXMvMikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isDecimal_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedDecimal_2(
          _plusSign_2(_decimalFraction_1(_self), _decimalFraction_1(_operand)),
          _max_2(_scale_1(_self), _scale_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToDecimalAndApply_3(_operand, _self, _plus_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["power", "circumflexAccent"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJLyogTW9kZWw6IFNtYWxsSW50ZWdlciB8IEludGVnZXIgKi8KCQlhTnVtYmVyLmlzSW50ZWdlci5pZiB7CgkJCXNlbGYucmFpc2VkVG9JbnRlZ2VyKGFOdW1iZXIpCgkJfSB7CgkJCXNlbGYudW5pbXBsZW1lbnRlZENhc2UoJ3Bvd2VyJykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _isInteger_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _raisedToInteger_2(_self, _aNumber);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _unimplementedCase_2(_self, "power");
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["precision"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cnVuY2F0ZS5pbnRlZ2VyTGVuZ3RoKDEwTCkgKyBzZWxmLnNjYWxlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(
      _integerLength_2(_truncate_1(_self), 10n),
      _scale_1(_self),
    );
  }, ["self"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNjYWxlID0gc2VsZi5zY2FsZTsKCQlzY2FsZS5pc1plcm8uaWYgewoJCQlJbnRlZ2VyKHNlbGYuaW50ZWdlclBhcnQpCgkJCS5pbnRlZ2VyU3RyaW5nKDEwTCkgKysgJ0QnCgkJfSB7CgkJCWxldCBmcmFjdGlvbiA9IHNlbGYuZGVjaW1hbEZyYWN0aW9uOwoJCQknJSUuJUQnLmZvcm1hdCgKCQkJCVsKCQkJCQlzZWxmLmlzTmVnYXRpdmUuaWYgewoJCQkJCQknLScKCQkJCQl9IHsKCQkJCQkJJycKCQkJCQl9LAoJCQkJCWZyYWN0aW9uCgkJCQkJLmludGVnZXJQYXJ0CgkJCQkJLmFicwoJCQkJCS5pbnRlZ2VyU3RyaW5nKDEwTCksCgkJCQkJKGZyYWN0aW9uLmZyYWN0aW9uYWxQYXJ0LmFicyAqICgxMEwgXiBzY2FsZSkpCgkJCQkJLkwKCQkJCQkuaW50ZWdlclN0cmluZygxMEwpCgkJCQkJLnBhZExlZnQoW3NjYWxlXSwgJzAnKQoJCQkJXQoJCQkpCgkJfQoKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _scale = _scale_1(_self);
    return _if_3(
      _isZero_1(_scale),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSignPlusSign_2(
          _integerString_2(_Integer_1(_integerPart_1(_self)), 10n),
          "D",
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _fraction = _decimalFraction_1(_self);
        return _format_2("%%.%D", [
          _if_3(
            _isNegative_1(_self),
            sl.annotateFunction(function () {
              /* Statements */
              return "-";
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return "";
            }, []),
          ),
          _integerString_2(_abs_1(_integerPart_1(_fraction)), 10n),
          _padLeft_3(
            _integerString_2(
              _L_1(
                _asterisk_2(
                  _abs_1(_fractionalPart_1(_fraction)),
                  _circumflexAccent_2(10n, _scale),
                ),
              ),
              10n,
            ),
            [_scale],
            "0",
          ),
        ]);
      }, []),
    );
  }, ["self"]),
], [
  ["raisedToInteger"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJdW5jaGVja2VkRGVjaW1hbCgKCQkJc2VsZi5kZWNpbWFsRnJhY3Rpb24ucmFpc2VkVG9JbnRlZ2VyKGFOdW1iZXIpLAoJCQlzZWxmLmlzSW50ZWdlclZhbHVlZE51bWJlci5pZiB7CgkJCQlzZWxmLnNjYWxlCgkJCX0gewoJCQkJc2VsZi5zY2FsZSAqIGFOdW1iZXIKCQkJfQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _uncheckedDecimal_2(
      _raisedToInteger_2(_decimalFraction_1(_self), _aNumber),
      _if_3(
        _isIntegerValuedNumber_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _scale_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(_scale_1(_self), _aNumber);
        }, []),
      ),
    );
  }, ["self", "aNumber"]),
], [
  ["realDigits"],
  ["self", "base", "size"],
  "eyA6c2VsZiA6YmFzZSA6c2l6ZSB8CgkJc2VsZi5kZWNpbWFsRnJhY3Rpb24ucmVhbERpZ2l0cyhiYXNlLCBzaXplKQoJfQ==",
  sl.annotateFunction(function (_self, _base, _size) {
    /* Statements */
    return _realDigits_3(_decimalFraction_1(_self), _base, _size);
  }, ["self", "base", "size"]),
], [
  ["realDigits"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlbTGlzdChzZWxmLnNjYWxlICsgMUwsIDBMKSwgMUxdCgkJfSB7CgkJCWxldCB1ID0gc2VsZi51bnNjYWxlZEludGVnZXIuYWJzOwoJCQlbCgkJCQl1LmludGVnZXJEaWdpdHMoMTBMKSwKCQkJCXUuaW50ZWdlckxlbmd0aCgxMEwpIC0gc2VsZi5zY2FsZQoJCQldCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return [_List_2(_plusSign_2(_scale_1(_self), 1n), 0n), 1n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _u = _abs_1(_unscaledInteger_1(_self));
        return [
          _integerDigits_2(_u, 10n),
          _hyphenMinus_2(_integerLength_2(_u, 10n), _scale_1(_self)),
        ];
      }, []),
    );
  }, ["self"]),
], [
  ["reciprocal", "solidus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQlzZWxmLmVycm9yKCdEZWNpbWFsPj5yZWNpcHJvY2FsOiB6ZXJvIGRpdmlkZScpCgkJfSB7CgkJCURlY2ltYWwoCgkJCQlzZWxmLmRlY2ltYWxGcmFjdGlvbi5yZWNpcHJvY2FsLAoJCQkJc2VsZi5zY2FsZS5pc1plcm8uaWYgewoJCQkJCXN5c3RlbS5kZWZhdWx0RGVjaW1hbFNjYWxlCgkJCQl9IHsKCQkJCQlzZWxmLnNjYWxlCgkJCQl9CgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Decimal>>reciprocal: zero divide");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Decimal_2(
          _reciprocal_1(_decimalFraction_1(_self)),
          _if_3(
            _isZero_1(_scale_1(_self)),
            sl.annotateFunction(function () {
              /* Statements */
              return _defaultDecimalScale_1(_system);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _scale_1(_self);
            }, []),
          ),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["round"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWNpbWFsRnJhY3Rpb24ucm91bmQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _round_1(_decimalFraction_1(_self));
  }, ["self"]),
], [
  ["square"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkRGVjaW1hbCgKCQkJc2VsZi5kZWNpbWFsRnJhY3Rpb24uc3F1YXJlLAoJCQlzZWxmLnNjYWxlICogMgoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedDecimal_2(
      _square_1(_decimalFraction_1(_self)),
      _asterisk_2(_scale_1(_self), 2n),
    );
  }, ["self"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0RlY2ltYWwuaWYgewoJCQl1bmNoZWNrZWREZWNpbWFsKAoJCQkJc2VsZi5kZWNpbWFsRnJhY3Rpb24gLSBvcGVyYW5kLmRlY2ltYWxGcmFjdGlvbiwKCQkJCXNlbGYuc2NhbGUubWF4KG9wZXJhbmQuc2NhbGUpCgkJCSkKCQl9IHsKCQkJb3BlcmFuZC5hZGFwdFRvRGVjaW1hbEFuZEFwcGx5KHNlbGYsIHN1YnRyYWN0LzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isDecimal_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedDecimal_2(
          _hyphenMinus_2(
            _decimalFraction_1(_self),
            _decimalFraction_1(_operand),
          ),
          _max_2(_scale_1(_self), _scale_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToDecimalAndApply_3(_operand, _self, _subtract_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["times", "asterisk"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0RlY2ltYWwuaWYgewoJCQl0aW1lc0RlY2ltYWwoc2VsZiwgb3BlcmFuZCwgbWF4LzIpIC8qIHBsdXMvMiAqLwoJCX0gewoJCQlvcGVyYW5kLmFkYXB0VG9EZWNpbWFsQW5kQXBwbHkoc2VsZiwgdGltZXMvMikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isDecimal_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _timesDecimal_3(_self, _operand, _max_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToDecimalAndApply_3(_operand, _self, _times_2);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["timesDecimal"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCURlY2ltYWwoCgkJCXNlbGYuZGVjaW1hbEZyYWN0aW9uICogb3BlcmFuZC5kZWNpbWFsRnJhY3Rpb24sCgkJCWFGdW5jdGlvbihzZWxmLnNjYWxlLCBvcGVyYW5kLnNjYWxlKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _Decimal_2(
      _asterisk_2(_decimalFraction_1(_self), _decimalFraction_1(_operand)),
      _aFunction_2(_scale_1(_self), _scale_1(_operand)),
    );
  }, ["self", "operand", "aFunction/2"]),
], [
  ["truncateScale"],
  ["self", "k", "mode/1"],
  "eyA6c2VsZiA6ayA6bW9kZS8xIHwKCQlsZXQgcyA9IHNlbGYuc2NhbGU7CgkJKGsgPCBzKS5pZiB7CgkJCWxldCBmID0gc2VsZi5kZWNpbWFsRnJhY3Rpb247CgkJCWxldCBuID0gZi5udW1lcmF0b3I7CgkJCWxldCBkID0gZi5kZW5vbWluYXRvcjsKCQkJbGV0IGkgPSBuICogKCgxMEwgXiBzKSAvIGQpOwoJCQlsZXQgaiA9IDEwTCBeIChzIC0gayk7CgkJCURlY2ltYWwoCgkJCQlGcmFjdGlvbigKCQkJCQltb2RlKGkgLyBqKSwKCQkJCQkxMEwgXiBrCgkJCQkpLAoJCQkJawoJCQkpCgkJfSB7CgkJCShrID0gcykuaWYgewoJCQkJc2VsZgoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ3RydW5jYXRlU2NhbGU6IGsgPiBzJykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _k, _mode_1) {
    sl.splArityCheck(
      _mode_1,
      1,
      "Function definition: _self, _k, _mode_1",
    ); /* Statements */
    let _s = _scale_1(_self);
    return _if_3(
      _lessThanSign_2(_k, _s),
      sl.annotateFunction(function () {
        /* Statements */
        let _f = _decimalFraction_1(_self);
        let _n = _numerator_1(_f);
        let _d = _denominator_1(_f);
        let _i = _asterisk_2(_n, _solidus_2(_circumflexAccent_2(10n, _s), _d));
        let _j = _circumflexAccent_2(10n, _hyphenMinus_2(_s, _k));
        return _Decimal_2(
          _Fraction_2(
            _mode_1(_solidus_2(_i, _j)),
            _circumflexAccent_2(10n, _k),
          ),
          _k,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_k, _s),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "truncateScale: k > s");
          }, []),
        );
      }, []),
    );
  }, ["self", "k", "mode/1"]),
], [
  ["truncateScale"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJc2VsZi50cnVuY2F0ZVNjYWxlKGssIHRydW5jYXRlLzEpCgl9",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _truncateScale_3(_self, _k, _truncate_1);
  }, ["self", "k"]),
], [
  ["unscaledInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuZGVjaW1hbEZyYWN0aW9uICogKDEwTCBeIHNlbGYuc2NhbGUpKS5MCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _L_1(
      _asterisk_2(
        _decimalFraction_1(_self),
        _circumflexAccent_2(10n, _scale_1(_self)),
      ),
    );
  }, ["self"]),
], [
  ["zero"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGVjaW1hbCgwLzEsIHNlbGYuc2NhbGUpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Decimal_2(_Fraction_2(0n, 1n), _scale_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Fraction"], "Decimal", [[
  ["Decimal"],
  ["self", "scale"],
  "eyA6c2VsZiA6c2NhbGUgfAoJCXNjYWxlLmlzQ29sbGVjdGlvbi5pZiB7CgkJCXNjYWxlLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQlEZWNpbWFsKHNlbGYsIGVhY2gpCgkJCX0KCQl9IHsKCQkJdW5jaGVja2VkRGVjaW1hbCgKCQkJCXNlbGYuZGVyaXZlRGVjaW1hbEZyYWN0aW9uKHNjYWxlKSwKCQkJCUludGVnZXIoc2NhbGUpCgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _if_3(
      _isCollection_1(_scale),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _scale,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _Decimal_2(_self, _each);
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedDecimal_2(
          _deriveDecimalFraction_2(_self, _scale),
          _Integer_1(_scale),
        );
      }, []),
    );
  }, ["self", "scale"]),
], [
  ["adaptToDecimalAndApply"],
  ["self", "receiver", "aFunction/2"],
  "eyA6c2VsZiA6cmVjZWl2ZXIgOmFGdW5jdGlvbi8yIHwKCQlhRnVuY3Rpb24oCgkJCXJlY2VpdmVyLAoJCQlEZWNpbWFsKHNlbGYsIHJlY2VpdmVyLnNjYWxlKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _receiver, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _receiver, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_receiver, _Decimal_2(_self, _scale_1(_receiver)));
  }, ["self", "receiver", "aFunction/2"]),
], [
  ["fractionToDecimal"],
  ["self", "defaultScale"],
  "eyA6c2VsZiA6ZGVmYXVsdFNjYWxlIHwKCQlsZXQgZCA9IHNlbGYuZGVub21pbmF0b3I7CgkJbGV0IGsgPSAoCgkJCWQgIT0gMUwmIHsKCQkJCXBvd2VyTW9kKDEwTCwgZCwgZCkuaXNaZXJvCgkJCX0KCQkpLmlmIHsKCQkJZC5wcmltZVNpZ25hdHVyZS5maXJzdAoJCX0gewoJCQlJbnRlZ2VyKGRlZmF1bHRTY2FsZSkKCQl9OwoJCXVuY2hlY2tlZERlY2ltYWwoc2VsZiwgaykKCX0=",
  sl.annotateFunction(function (_self, _defaultScale) {
    /* Statements */
    let _d = _denominator_1(_self);
    let _k = _if_3(
      _ampersand_2(
        _exclamationMarkEqualsSign_2(_d, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _isZero_1(_powerMod_3(10n, _d, _d));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _first_1(_primeSignature_1(_d));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Integer_1(_defaultScale);
      }, []),
    );
    return _uncheckedDecimal_2(_self, _k);
  }, ["self", "defaultScale"]),
]]);
_declareMethodList_3(["Float"], "Decimal", [[
  ["Decimal"],
  ["self", "scale"],
  "eyA6c2VsZiA6c2NhbGUgfAoJCXNjYWxlLmlzQ29sbGVjdGlvbi5pZiB7CgkJCXNjYWxlLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQlEZWNpbWFsKHNlbGYsIGVhY2gpCgkJCX0KCQl9IHsKCQkJLyogTW9kZWw6IFNtYWxsSW50ZWdlciB8IEludGVnZXIgKi8KCQkJc2VsZi5pc0ludGVnZXIuaWYgewoJCQkJdW5jaGVja2VkRGVjaW1hbCgKCQkJCQlGcmFjdGlvbihzZWxmLCAxTCksCgkJCQkJc2NhbGUKCQkJCSkKCQkJfSB7CgkJCQlEZWNpbWFsKAoJCQkJCXNlbGYuZGVyaXZlRGVjaW1hbEZyYWN0aW9uKAoJCQkJCQlzY2FsZQoJCQkJCSksCgkJCQkJc2NhbGUKCQkJCSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _if_3(
      _isCollection_1(_scale),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _scale,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _Decimal_2(_self, _each);
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isInteger_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedDecimal_2(_Fraction_2(_self, 1n), _scale);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Decimal_2(_deriveDecimalFraction_2(_self, _scale), _scale);
          }, []),
        );
      }, []),
    );
  }, ["self", "scale"]),
], [
  ["adaptToDecimalAndApply"],
  ["self", "receiver", "aFunction/2"],
  "eyA6c2VsZiA6cmVjZWl2ZXIgOmFGdW5jdGlvbi8yIHwKCQkvKiBNb2RlbDogU21hbGxJbnRlZ2VyIHwgSW50ZWdlciAqLwoJCWFGdW5jdGlvbigKCQkJRmxvYXQocmVjZWl2ZXIpLAoJCQlzZWxmCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _receiver, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _receiver, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_Float_1(_receiver), _self);
  }, ["self", "receiver", "aFunction/2"]),
]]);
_declareMethodList_3(["Integer"], "Decimal", [[
  ["Decimal", "integerToDecimal"],
  ["self", "scale"],
  "eyA6c2VsZiA6c2NhbGUgfAoJCXVuY2hlY2tlZERlY2ltYWwoCgkJCUZyYWN0aW9uKHNlbGYsIDFMKSwKCQkJc2NhbGUKCQkpCgl9",
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _uncheckedDecimal_2(_Fraction_2(_self, 1n), _scale);
  }, ["self", "scale"]),
], [
  ["adaptToDecimalAndApply"],
  ["self", "aNumber", "aFunction/2"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihhTnVtYmVyLCBEZWNpbWFsKHNlbGYsIDBMKSkKCX0=",
  sl.annotateFunction(function (_self, _aNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aNumber, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_aNumber, _Decimal_2(_self, 0n));
  }, ["self", "aNumber", "aFunction/2"]),
]]);
_declareMethodList_3(["@Collection"], "Decimal", [[
  ["adaptToDecimalAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJYUZ1bmN0aW9uKG9wZXJhbmQsIGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_2(_operand, _each);
      }, ["each"]),
    );
  }, ["self", "operand", "aFunction/2"]),
], [
  ["truncateScale"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnRydW5jYXRlU2NhbGUoaykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _truncateScale_2(_each, _k);
      }, ["each"]),
    );
  }, ["self", "k"]),
]]);
_declareMethodList_3(["@Sequence"], "Decimal", [[
  ["Decimal"],
  ["self", "scale"],
  "eyA6c2VsZiA6c2NhbGUgfAoJCXNjYWxlLmFkYXB0VG9Db2xsZWN0aW9uQW5kQXBwbHkoc2VsZiwgRGVjaW1hbC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _scale) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_scale, _self, _Decimal_2);
  }, ["self", "scale"]),
]]);
_declareMethodList_3(["List"], "Decimal", [[
  ["Decimal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCWxldCBbeCwgc10gPSBlYWNoOwoJCQlEZWNpbWFsKHgsIHMpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_each, 2n);
        let _x = _at_2(__SplVar2, 1n);
        let _s = _at_2(__SplVar2, 2n);
        return _Decimal_2(_x, _s);
      }, ["each"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Decimal", [[
  ["parseDecimal"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlsZXQgcGFydHMgPSBzZWxmLnNwbGl0T24oJ0QnKTsKCQkocGFydHMuc2l6ZSA9IDJMKS5pZiB7CgkJCXBhcnNlRGVjaW1hbFdpdGhTY2FsZSgKCQkJCXBhcnRzWzFdLAoJCQkJcGFydHNbMl0uaXNFbXB0eS5pZiB7CgkJCQkJbmlsCgkJCQl9IHsKCQkJCQlwYXJ0c1syXS5wYXJzZURlY2ltYWxJbnRlZ2VyIHsKCQkJCQkJc2VsZi5lcnJvcigncGFyc2VEZWNpbWFsOiBpbnZhbGlkIHNjYWxlJykKCQkJCQl9CgkJCQl9LAoJCQkJZWxzZUNsYXVzZS8wCgkJCSkKCQl9IHsKCQkJZWxzZUNsYXVzZSgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    ); /* Statements */
    let _parts = _splitOn_2(_self, "D");
    return _if_3(
      _equalsSign_2(_size_1(_parts), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _parseDecimalWithScale_3(
          _at_2(_parts, 1n),
          _if_3(
            _isEmpty_1(_at_2(_parts, 2n)),
            sl.annotateFunction(function () {
              /* Statements */
              return null;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _parseDecimalInteger_2(
                _at_2(_parts, 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _error_2(_self, "parseDecimal: invalid scale");
                }, []),
              );
            }, []),
          ),
          _elseClause_0,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
], [
  ["parseDecimal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZURlY2ltYWwgewoJCQlzZWxmLmVycm9yKCdTdHJpbmc+PnBhcnNlRGVjaW1hbCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseDecimal_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>parseDecimal");
      }, []),
    );
  }, ["self"]),
], [
  ["parseDecimalWithScale"],
  ["self", "scaleOrNil", "elseClause/0"],
  "eyA6c2VsZiA6c2NhbGVPck5pbCA6ZWxzZUNsYXVzZS8wIHwKCQlsZXQgcGFydHMgPSBzZWxmLnNwbGl0T24oJy4nKTsKCQlwYXJ0cy5zaXplLmNhc2VPZigKCQkJWwoJCQkJMUwgLT4gewoJCQkJCXVuY2hlY2tlZERlY2ltYWwoCgkJCQkJCXVuY2hlY2tlZEZyYWN0aW9uKAoJCQkJCQkJcGFydHNbMV0ucGFyc2VEZWNpbWFsSW50ZWdlcihlbHNlQ2xhdXNlLzApLAoJCQkJCQkJMUwKCQkJCQkJKSwKCQkJCQkJc2NhbGVPck5pbC5pZk5pbCB7IDBMIH0KCQkJCQkpCgkJCQl9LAoJCQkJMkwgLT4gewoJCQkJCWxldCBzaWduID0gc2VsZi5iZWdpbnNXaXRoKCctJykuaWYgeyAtMUwgfSB7IDFMIH07CgkJCQkJbGV0IGkgPSBwYXJ0c1sxXS5wYXJzZURlY2ltYWxJbnRlZ2VyKGVsc2VDbGF1c2UvMCk7CgkJCQkJbGV0IGYgPSBzaWduLmNvcHlTaWduKAoJCQkJCQlwYXJ0c1syXS5wYXJzZURlY2ltYWxJbnRlZ2VyKGVsc2VDbGF1c2UvMCkKCQkJCQkpOwoJCQkJCWxldCBrID0gcGFydHNbMl0uc2l6ZTsKCQkJCQlzY2FsZU9yTmlsLmlmTm90TmlsIHsKCQkJCQkJKHNjYWxlT3JOaWwgPj0gaykuaWYgewoJCQkJCQkJZiA6PSBmICogKDEwTCBeIChzY2FsZU9yTmlsIC0gaykpOwoJCQkJCQkJayA6PSBzY2FsZU9yTmlsCgkJCQkJCX0gewoJCQkJCQkJc2VsZi5lcnJvcigncGFyc2VEZWNpbWFsOiBpbnZhbGlkIHNjYWxlJykKCQkJCQkJfQoJCQkJCX07CgkJCQkJdW5jaGVja2VkRGVjaW1hbCgKCQkJCQkJaSArIEZyYWN0aW9uKGYsIDEwTCBeIGspLAoJCQkJCQlrCgkJCQkJKQoJCQkJfQoJCQldCgkJKSB7CgkJCWVsc2VDbGF1c2UoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _scaleOrNil, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _scaleOrNil, _elseClause_0",
    ); /* Statements */
    let _parts = _splitOn_2(_self, ".");
    return _caseOf_3(
      _size_1(_parts),
      [
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedDecimal_2(
              _uncheckedFraction_2(
                _parseDecimalInteger_2(_at_2(_parts, 1n), _elseClause_0),
                1n,
              ),
              _ifNil_2(
                _scaleOrNil,
                sl.annotateFunction(function () {
                  /* Statements */
                  return 0n;
                }, []),
              ),
            );
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            let _sign = _if_3(
              _beginsWith_2(_self, "-"),
              sl.annotateFunction(function () {
                /* Statements */
                return -1n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 1n;
              }, []),
            );
            let _i = _parseDecimalInteger_2(_at_2(_parts, 1n), _elseClause_0);
            let _f = _copySign_2(
              _sign,
              _parseDecimalInteger_2(_at_2(_parts, 2n), _elseClause_0),
            );
            let _k = _size_1(_at_2(_parts, 2n));
            _ifNotNil_2(
              _scaleOrNil,
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _greaterThanSignEqualsSign_2(_scaleOrNil, _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _f = _asterisk_2(
                      _f,
                      _circumflexAccent_2(10n, _hyphenMinus_2(_scaleOrNil, _k)),
                    );
                    return _k = _scaleOrNil;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _error_2(_self, "parseDecimal: invalid scale");
                  }, []),
                );
              }, []),
            );
            return _uncheckedDecimal_2(
              _plusSign_2(_i, _Fraction_2(_f, _circumflexAccent_2(10n, _k))),
              _k,
            );
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "scaleOrNil", "elseClause/0"]),
]]);
_declareMethodList_3(["System"], "Decimal", [[
  ["defaultDecimalScale"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkyOEwKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 28n;
  }, ["unused"]),
]]);
