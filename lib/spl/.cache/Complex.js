/*  Requires: Compare List Number Object  */

_declareType_6(
  "Complex",
  false,
  "Complex",
  ["@Object", "@Copy", "@Store", "@Equal", "@Compare", "@Number"],
  ["real", "imaginary"],
  "Float",
);
_declareMethodList_3(["Complex"], "Complex", [[
  ["Float", "F", "complexToFloat"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1JlYWxWYWx1ZWROdW1iZXIuaWYgewoJCQlGbG9hdChzZWxmLnJlYWwpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ2NvbXBsZXhUb0Zsb2F0OiBub3QgcmVhbCB2YWx1ZScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isRealValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Float_1(_real_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "complexToFloat: not real value");
      }, []),
    );
  }, ["self"]),
], [
  ["Integer", "L", "complexToInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIuaWYgewoJCQlJbnRlZ2VyKHNlbGYucmVhbCkKCQl9IHsKCQkJc2VsZi5lcnJvcignY29tcGxleFRvSW50ZWdlcjogbm90IHJlYWwgaW50ZWdlciB2YWx1ZScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Integer_1(_real_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "complexToInteger: not real integer value");
      }, []),
    );
  }, ["self"]),
], [
  ["Record", "complexToRecord"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHJlYWw6IHNlbGYucmVhbCwgaW1hZ2luYXJ5OiBzZWxmLmltYWdpbmFyeSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([["real", _real_1(_self)], [
      "imaginary",
      _imaginary_1(_self),
    ]]);
  }, ["self"]),
], [
  ["absoluteValue", "abs"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hYnNvbHV0ZVZhbHVlU3F1YXJlLnNxcnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sqrt_1(_absoluteValueSquare_1(_self));
  }, ["self"]),
], [
  ["absoluteValueArgument", "absArg"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuYWJzb2x1dGVWYWx1ZSwgc2VsZi5hcmd1bWVudF0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_absoluteValue_1(_self), _argument_1(_self)];
  }, ["self"]),
], [
  ["absoluteValueSquare", "absSquare"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHggPSBzZWxmLnJlYWw7CgkJbGV0IHkgPSBzZWxmLmltYWdpbmFyeTsKCQkoeCAqIHgpICsgKHkgKiB5KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x = _real_1(_self);
    let _y = _imaginary_1(_self);
    return _plusSign_2(_asterisk_2(_x, _x), _asterisk_2(_y, _y));
  }, ["self"]),
], [
  ["adaptToFractionAndApply", "adaptToIntegerAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbigKCQkJQ29tcGxleChGbG9hdChvcGVyYW5kKSwgMC4wKSwKCQkJc2VsZgoJCSkKCX0=",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_Complex_2(_Float_1(_operand), 0.0), _self);
  }, ["self", "operand", "aFunction/2"]),
], [
  ["adaptToNumberAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCW9wZXJhbmQuaXNOYU4uaWYgewoJCQlOYU4KCQl9IHsKCQkJYUZ1bmN0aW9uKAoJCQkJQ29tcGxleChGbG9hdChvcGVyYW5kKSwgMC4wKSwKCQkJCXNlbGYKCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _isNaN_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return NaN;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_2(_Complex_2(_Float_1(_operand), 0.0), _self);
      }, []),
    );
  }, ["self", "operand", "aFunction/2"]),
], [
  ["argument", "arg"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQkvKiBzZWxmLmVycm9yKCdaZXJvIGhhcyBubyBhcmd1bWVudCcpICovCgkJCTAuMAoJCX0gewoJCQlzZWxmLnJlYWwuYXJjVGFuKHNlbGYuaW1hZ2luYXJ5KQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.0;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _arcTan_2(_real_1(_self), _imaginary_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["assertIsComplex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["ceiling"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29tcGxleCgKCQkJc2VsZi5yZWFsLmNlaWxpbmdGbG9hdCwKCQkJc2VsZi5pbWFnaW5hcnkuY2VpbGluZ0Zsb2F0CgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(
      _ceilingFloat_1(_real_1(_self)),
      _ceilingFloat_1(_imaginary_1(_self)),
    );
  }, ["self"]),
], [
  ["chop"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJbGV0IHggPSBzZWxmLnJlYWw7CgkJbGV0IHkgPSBzZWxmLmltYWdpbmFyeTsKCQkoeS5hYnMgPCAxLjBFLTEwKS5pZiB7CgkJCXguY2hvcChlcHNpbG9uKQoJCX0gewoJCQlDb21wbGV4KAoJCQkJeC5jaG9wKGVwc2lsb24pLAoJCQkJeQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    let _x = _real_1(_self);
    let _y = _imaginary_1(_self);
    return _if_3(
      _lessThanSign_2(_abs_1(_y), _times_2(1.0, _power_2(10.0, -10.0))),
      sl.annotateFunction(function () {
        /* Statements */
        return _chop_2(_x, _epsilon);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Complex_2(_chop_2(_x, _epsilon), _y);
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
  ["compare", "lexicographicCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJY29tcGFyZU9uKHNlbGYsIG9wZXJhbmQsIHJlYWxJbWFnaW5hcnkvMSkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _compareOn_3(_self, _operand, _realImaginary_1);
  }, ["self", "operand"]),
], [
  ["compareMagnitudes"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJY29tcGFyZU9uKHNlbGYsIG9wZXJhbmQsIGFicy8xKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _compareOn_3(_self, _operand, _abs_1);
  }, ["self", "operand"]),
], [
  ["compareOn"],
  ["self", "operand", "f/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6Zi8xIHwKCQlvcGVyYW5kLmlzQ29tcGxleC5pZiB7CgkJCWNvbXBhcmUoZihzZWxmKSwgZihvcGVyYW5kKSkKCQl9IHsKCQkJc2VsZi5lcnJvcignY29tcGFyZU9uOiBub3QgQ29tcGxleCcsIFtvcGVyYW5kXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _operand, _f_1",
    ); /* Statements */
    return _if_3(
      _isComplex_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _compare_2(_f_1(_self), _f_1(_operand));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "compareOn: not Complex", [_operand]);
      }, []),
    );
  }, ["self", "operand", "f/1"]),
], [
  ["complexModulus", "norm"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hYnMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _abs_1(_self);
  }, ["self"]),
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQl7IHNlbGYuaXNSZWFsVmFsdWVkTnVtYmVyIH0gLT4geyBzZWxmLnJlYWwuY29uY2lzZVByaW50U3RyaW5nIH0sCgkJCXsgc2VsZi5pc1B1cmVseUltYWdpbmFyeSB9IC0+IHsgc2VsZi5pbWFnaW5hcnkuY29uY2lzZVByaW50U3RyaW5nICsrICdJJyB9LAoJCQl7IHRydWUgfSAtPiB7CgkJCQlbCgkJCQkJc2VsZi5yZWFsLmNvbmNpc2VQcmludFN0cmluZywKCQkJCQlzZWxmLmltYWdpbmFyeS5jb25jaXNlUHJpbnRTdHJpbmcKCQkJCV0uc3RyaW5nSW50ZXJjYWxhdGUoJ0onKQoJCQl9CgkJXS53aGljaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isRealValuedNumber_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _concisePrintString_1(_real_1(_self));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isPurelyImaginary_1(_self);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSignPlusSign_2(
            _concisePrintString_1(_imaginary_1(_self)),
            "I",
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return true;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _stringIntercalate_2([
            _concisePrintString_1(_real_1(_self)),
            _concisePrintString_1(_imaginary_1(_self)),
          ], "J");
        }, []),
      ),
    ]);
  }, ["self"]),
], [
  ["conjugate"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29tcGxleCgKCQkJc2VsZi5yZWFsLAoJCQlzZWxmLmltYWdpbmFyeS5uZWdhdGUKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(_real_1(_self), _negate_1(_imaginary_1(_self)));
  }, ["self"]),
], [
  ["decimalStringToScale"],
  ["self", "k"],
  "eyA6c2VsZiA6ayB8CgkJWwoJCQlzZWxmLnJlYWwuZGVjaW1hbFN0cmluZ1RvU2NhbGUoayksCgkJCXNlbGYuaW1hZ2luYXJ5LmRlY2ltYWxTdHJpbmdUb1NjYWxlKGspCgkJXS5zdHJpbmdJbnRlcmNhbGF0ZSgnSicpCgl9",
  sl.annotateFunction(function (_self, _k) {
    /* Statements */
    return _stringIntercalate_2([
      _decimalStringToScale_2(_real_1(_self), _k),
      _decimalStringToScale_2(_imaginary_1(_self), _k),
    ], "J");
  }, ["self", "k"]),
], [
  ["divide", "solidus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzQ29tcGxleC5pZiB7CgkJCWxldCBhID0gc2VsZi5yZWFsOwoJCQlsZXQgYiA9IHNlbGYuaW1hZ2luYXJ5OwoJCQlsZXQgYyA9IGFuT2JqZWN0LnJlYWw7CgkJCWxldCBkID0gYW5PYmplY3QuaW1hZ2luYXJ5OwoJCQlDb21wbGV4KAoJCQkJKChhICogYykgKyAoYiAqIGQpKSAvICgoYyAqIGMpICsgKGQgKiBkKSksCgkJCQkoKGIgKiBjKSAtIChhICogZCkpIC8gKChjICogYykgKyAoZCAqIGQpKQoJCQkpCgkJfSB7CgkJCWFuT2JqZWN0LmFkYXB0VG9Db21wbGV4QW5kQXBwbHkoc2VsZiwgZGl2aWRlLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isComplex_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _real_1(_self);
        let _b = _imaginary_1(_self);
        let _c = _real_1(_anObject);
        let _d = _imaginary_1(_anObject);
        return _Complex_2(
          _solidus_2(
            _plusSign_2(_asterisk_2(_a, _c), _asterisk_2(_b, _d)),
            _plusSign_2(_asterisk_2(_c, _c), _asterisk_2(_d, _d)),
          ),
          _solidus_2(
            _hyphenMinus_2(_asterisk_2(_b, _c), _asterisk_2(_a, _d)),
            _plusSign_2(_asterisk_2(_c, _c), _asterisk_2(_d, _d)),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToComplexAndApply_3(_anObject, _self, _divide_2);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["exp"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFsLmV4cCAqIChzZWxmLmltYWdpbmFyeS5jb3MgKyBzZWxmLmltYWdpbmFyeS5zaW4uSSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(
      _exp_1(_real_1(_self)),
      _plusSign_2(
        _cos_1(_imaginary_1(_self)),
        _I_1(_sin_1(_imaginary_1(_self))),
      ),
    );
  }, ["self"]),
], [
  ["floor"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29tcGxleCgKCQkJc2VsZi5yZWFsLmZsb29yRmxvYXQsCgkJCXNlbGYuaW1hZ2luYXJ5LmZsb29yRmxvYXQKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(
      _floorFloat_1(_real_1(_self)),
      _floorFloat_1(_imaginary_1(_self)),
    );
  }, ["self"]),
], [
  ["fractionalPart"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29tcGxleCgKCQkJc2VsZi5yZWFsLmZyYWN0aW9uYWxQYXJ0LAoJCQlzZWxmLmltYWdpbmFyeS5mcmFjdGlvbmFsUGFydAoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(
      _fractionalPart_1(_real_1(_self)),
      _fractionalPart_1(_imaginary_1(_self)),
    );
  }, ["self"]),
], [
  ["i"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29tcGxleCgKCQkJc2VsZi5pbWFnaW5hcnkubmVnYXRlLAoJCQlzZWxmLnJlYWwKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(_negate_1(_imaginary_1(_self)), _real_1(_self));
  }, ["self"]),
], [
  ["integerChop"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJbGV0IHggPSBzZWxmLnJlYWwuaW50ZWdlckNob3AoZXBzaWxvbik7CgkJbGV0IHkgPSBzZWxmLmltYWdpbmFyeS5pbnRlZ2VyQ2hvcChlcHNpbG9uKTsKCQl5LmlzWmVyby5pZiB7CgkJCXgKCQl9IHsKCQkJQ29tcGxleCh4LCB5KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    let _x = _integerChop_2(_real_1(_self), _epsilon);
    let _y = _integerChop_2(_imaginary_1(_self), _epsilon);
    return _if_3(
      _isZero_1(_y),
      sl.annotateFunction(function () {
        /* Statements */
        return _x;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Complex_2(_x, _y);
      }, []),
    );
  }, ["self", "epsilon"]),
], [
  ["integerChop"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlZ2VyQ2hvcCgxLjBFLTEwKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _integerChop_2(_self, _times_2(1.0, _power_2(10.0, -10.0)));
  }, ["self"]),
], [
  ["integerPart", "truncate"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29tcGxleCgKCQkJc2VsZi5yZWFsLnRydW5jYXRlRmxvYXQsCgkJCXNlbGYuaW1hZ2luYXJ5LnRydW5jYXRlRmxvYXQKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(
      _truncateFloat_1(_real_1(_self)),
      _truncateFloat_1(_imaginary_1(_self)),
    );
  }, ["self"]),
], [
  ["isCloseBy"],
  ["self", "anObject", "epsilon"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmVwc2lsb24gfAoJCWFuT2JqZWN0LmlzTnVtYmVyLmlmIHsKCQkJYW5PYmplY3QuaXNDb21wbGV4LmlmIHsKCQkJCXNlbGYucmVhbC5pc0Nsb3NlQnkoYW5PYmplY3QucmVhbCwgZXBzaWxvbikgJiB7CgkJCQkJc2VsZi5pbWFnaW5hcnkuaXNDbG9zZUJ5KGFuT2JqZWN0LmltYWdpbmFyeSwgZXBzaWxvbikKCQkJCX0KCQkJfSB7CgkJCQlhbk9iamVjdC5hZGFwdFRvQ29tcGxleEFuZEFwcGx5KHNlbGYpIHsgOnAgOnEgfAoJCQkJCXAuaXNDbG9zZUJ5KHEsIGVwc2lsb24pCgkJCQl9CgkJCX0KCQl9IHsKCQkJZmFsc2UKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject, _epsilon) {
    /* Statements */
    return _if_3(
      _isNumber_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isComplex_1(_anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _isCloseBy_3(_real_1(_self), _real_1(_anObject), _epsilon),
              sl.annotateFunction(function () {
                /* Statements */
                return _isCloseBy_3(
                  _imaginary_1(_self),
                  _imaginary_1(_anObject),
                  _epsilon,
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToComplexAndApply_3(
              _anObject,
              _self,
              sl.annotateFunction(function (_p, _q) {
                /* Statements */
                return _isCloseBy_3(_p, _q, _epsilon);
              }, ["p", "q"]),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
    );
  }, ["self", "anObject", "epsilon"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc051bWJlci5pZiB7CgkJCWFuT2JqZWN0LmlzQ29tcGxleC5pZiB7CgkJCQlhRnVuY3Rpb24oc2VsZi5yZWFsLCBhbk9iamVjdC5yZWFsKSAmIHsKCQkJCQlhRnVuY3Rpb24oc2VsZi5pbWFnaW5hcnksIGFuT2JqZWN0LmltYWdpbmFyeSkKCQkJCX0KCQkJfSB7CgkJCQlhbk9iamVjdC5hZGFwdFRvQ29tcGxleEFuZEFwcGx5KHNlbGYsIGFGdW5jdGlvbi8yKQoJCQl9CgkJfSB7CgkJCWZhbHNlCgkJfQoJfQ==",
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
          _isComplex_1(_anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _aFunction_2(_real_1(_self), _real_1(_anObject)),
              sl.annotateFunction(function () {
                /* Statements */
                return _aFunction_2(
                  _imaginary_1(_self),
                  _imaginary_1(_anObject),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _adaptToComplexAndApply_3(_anObject, _self, _aFunction_2);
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
  ["isExact"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFsLmlzRXhhY3QgJiB7CgkJCXNlbGYuaW1hZ2luYXJ5LmlzRXhhY3QKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isExact_1(_real_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _isExact_1(_imaginary_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["isFinite"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hcmcuaXNGaW5pdGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isFinite_1(_arg_1(_self));
  }, ["self"]),
], [
  ["isGaussianInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFsLmlzSW50ZWdlclZhbHVlZE51bWJlciAmIHsKCQkJc2VsZi5pbWFnaW5hcnkuaXNJbnRlZ2VyVmFsdWVkTnVtYmVyCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_real_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _isIntegerValuedNumber_1(_imaginary_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["isGaussianUnit"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQkxLjBKMC4wCgkJCS0xLjBKMC4wCgkJCTAuMEoxLjAKCQkJMC4wSi0xLjAKCQldLmluY2x1ZGVzKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includes_2([
      _Complex_2(1.0, 0.0),
      _Complex_2(-1.0, 0.0),
      _Complex_2(0.0, 1.0),
      _Complex_2(0.0, -1.0),
    ], _self);
  }, ["self"]),
], [
  ["isIntegerValuedNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1JlYWxWYWx1ZWROdW1iZXIgJiB7CgkJCXNlbGYucmVhbC5pc1NtYWxsSW50ZWdlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isRealValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isSmallInteger_1(_real_1(_self));
      }, []),
    );
  }, ["self"]),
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
  "eyA6dW51c2VkU2VsZiA6dW51c2VkRXBzaWxvbiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_unusedSelf, _unusedEpsilon) {
    /* Statements */
    return false;
  }, ["unusedSelf", "unusedEpsilon"]),
], [
  ["isNegative"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
], [
  ["isPurelyImaginary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWFsLmlzWmVybwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isZero_1(_real_1(_self));
  }, ["self"]),
], [
  ["isRational"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
], [
  ["isRealValuedNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbWFnaW5hcnkuaXNaZXJvCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isZero_1(_imaginary_1(_self));
  }, ["self"]),
], [
  ["isVeryClose"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaXNDbG9zZUJ5KGFuT2JqZWN0LCAwLjAwMDAwMDAwMDAwMSkKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isCloseBy_3(_self, _anObject, 0.000000000001);
  }, ["self", "anObject"]),
], [
  ["log"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQktSW5maW5pdHkKCQl9IHsKCQkJLyogc2VsZi5hYnMubG9nICsgc2VsZi5hcmcuSSAqLwoJCQlsZXQgeCA9IHNlbGYucmVhbDsKCQkJbGV0IHkgPSBzZWxmLmltYWdpbmFyeTsKCQkJQ29tcGxleCgKCQkJCTAuNSAqICgoeCBeIDIuMCkgKyAoeSBeIDIuMCkpLmxvZywKCQkJCXNlbGYuYXJnCgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return -Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _real_1(_self);
        let _y = _imaginary_1(_self);
        return _Complex_2(
          _asterisk_2(
            0.5,
            _log_1(
              _plusSign_2(
                _circumflexAccent_2(_x, 2.0),
                _circumflexAccent_2(_y, 2.0),
              ),
            ),
          ),
          _arg_1(_self),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["log"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5sb2cgLyBhTnVtYmVyLmxvZwoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _solidus_2(_log_1(_self), _log_1(_aNumber));
  }, ["self", "aNumber"]),
], [
  ["matrixForm"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLnJlYWw7CgkJbGV0IGIgPSBzZWxmLmltYWdpbmFyeTsKCQlbYSBiLm5lZ2F0ZTsgYiBhXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _real_1(_self);
    let _b = _imaginary_1(_self);
    return [[_a, _negate_1(_b)], [_b, _a]];
  }, ["self"]),
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29tcGxleCgKCQkJc2VsZi5yZWFsLm5lZ2F0ZSwKCQkJc2VsZi5pbWFnaW5hcnkubmVnYXRlCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(
      _negate_1(_real_1(_self)),
      _negate_1(_imaginary_1(_self)),
    );
  }, ["self"]),
], [
  ["normalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQkwLjBKMC4wCgkJfSB7CgkJCXNlbGYgLyBzZWxmLmFicwoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Complex_2(0.0, 0.0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_self, _abs_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["one"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29tcGxleCgxLjAsIDAuMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(1.0, 0.0);
  }, ["self"]),
], [
  ["plus", "plusSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzQ29tcGxleC5pZiB7CgkJCWxldCBhID0gc2VsZi5yZWFsOwoJCQlsZXQgYiA9IHNlbGYuaW1hZ2luYXJ5OwoJCQlsZXQgYyA9IGFuT2JqZWN0LnJlYWw7CgkJCWxldCBkID0gYW5PYmplY3QuaW1hZ2luYXJ5OwoJCQlDb21wbGV4KAoJCQkJYSArIGMsCgkJCQliICsgZAoJCQkpCgkJfSB7CgkJCWFuT2JqZWN0LmFkYXB0VG9Db21wbGV4QW5kQXBwbHkoc2VsZiwgcGx1cy8yKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isComplex_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _real_1(_self);
        let _b = _imaginary_1(_self);
        let _c = _real_1(_anObject);
        let _d = _imaginary_1(_anObject);
        return _Complex_2(_plusSign_2(_a, _c), _plusSign_2(_b, _d));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToComplexAndApply_3(_anObject, _self, _plus_2);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["power", "circumflexAccent"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJWwoJCQl7IGFOdW1iZXIuaXNDb2xsZWN0aW9uIH0gLT4gewoJCQkJYU51bWJlci5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJCXNlbGYgXiBlYWNoCgkJCQl9CgkJCX0sCgkJCXsgYU51bWJlci5pc0NvbXBsZXggfSAtPiB7CgkJCQlzZWxmLmlzWmVyby5pZiB7CgkJCQkJTmFOCgkJCQl9IHsKCQkJCQkoYU51bWJlciAqIHNlbGYubG9nKS5leHAKCQkJCX0KCQkJfSwKCQkJeyBhTnVtYmVyLmlzSW50ZWdlclZhbHVlZE51bWJlciB9IC0+IHsKCQkJCXNlbGYucmFpc2VkVG9JbnRlZ2VyKEludGVnZXIoYU51bWJlcikpCgkJCX0sCgkJCXsgdHJ1ZSB9IC0+IHsKCQkJCShhTnVtYmVyICogc2VsZi5sb2cpLmV4cAoJCQl9CgkJXS53aGljaAoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isCollection_1(_aNumber);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _collect_2(
            _aNumber,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _circumflexAccent_2(_self, _each);
            }, ["each"]),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isComplex_1(_aNumber);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _isZero_1(_self),
            sl.annotateFunction(function () {
              /* Statements */
              return NaN;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _exp_1(_asterisk_2(_aNumber, _log_1(_self)));
            }, []),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _isIntegerValuedNumber_1(_aNumber);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _raisedToInteger_2(_self, _Integer_1(_aNumber));
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return true;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _exp_1(_asterisk_2(_aNumber, _log_1(_self)));
        }, []),
      ),
    ]);
  }, ["self", "aNumber"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLnJlYWwucHJpbnRTdHJpbmcsCgkJCXNlbGYuaW1hZ2luYXJ5LnByaW50U3RyaW5nCgkJXS5zdHJpbmdJbnRlcmNhbGF0ZSgnSicpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringIntercalate_2([
      _printString_1(_real_1(_self)),
      _printString_1(_imaginary_1(_self)),
    ], "J");
  }, ["self"]),
], [
  ["quotient", "solidusSolidus"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5zaG91bGROb3RJbXBsZW1lbnQoJ3F1b3RpZW50JykKCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _shouldNotImplement_2(_self, "quotient");
  }, ["self", "aNumber"]),
], [
  ["realImaginary", "components"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYucmVhbCwgc2VsZi5pbWFnaW5hcnldCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_real_1(_self), _imaginary_1(_self)];
  }, ["self"]),
], [
  ["reciprocal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8uaWYgewoJCQkvKiBzZWxmLmVycm9yKCdyZWNpcHJvY2FsOiB6ZXJvIGRpdmlkZScpICovCgkJCUluZmluaXR5CgkJfSB7CgkJCTEuMEowLjAgLyBzZWxmCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isZero_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_Complex_2(1.0, 0.0), _self);
      }, []),
    );
  }, ["self"]),
], [
  ["remainder", "reverseSolidusReverseSolidus"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5zaG91bGROb3RJbXBsZW1lbnQoJ3JlbWFpbmRlcicpCgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _shouldNotImplement_2(_self, "remainder");
  }, ["self", "aNumber"]),
], [
  ["round", "gaussianInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29tcGxleCgKCQkJc2VsZi5yZWFsLnJvdW5kRmxvYXQsCgkJCXNlbGYuaW1hZ2luYXJ5LnJvdW5kRmxvYXQKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(
      _roundFloat_1(_real_1(_self)),
      _roundFloat_1(_imaginary_1(_self)),
    );
  }, ["self"]),
], [
  ["sign"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAvIHNlbGYuYWJzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_self, _abs_1(_self));
  }, ["self"]),
], [
  ["square"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAqIHNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_self, _self);
  }, ["self"]),
], [
  ["squareRoot", "sqrt"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHggPSBzZWxmLnJlYWw7CgkJbGV0IHkgPSBzZWxmLmltYWdpbmFyeTsKCQl5LmlzWmVyby5pZiB7CgkJCXguaXNOb25OZWdhdGl2ZS5pZiB7CgkJCQlDb21wbGV4KHguc3FydCwgMC4wKQoJCQl9IHsKCQkJCUNvbXBsZXgoMC4wLCAteC5zcXJ0KQoJCQl9CgkJfSB7CgkJCWxldCBhID0gKCh4ICogeCkgKyAoeSAqIHkpKS5zcXJ0OwoJCQlsZXQgdSA9IChhICsgeCkuc3FydDsKCQkJbGV0IHYgPSB5LnNpZ24gKiAoYSAtIHgpLnNxcnQ7CgkJCTAuNSAqIDIuc3FydCAqIENvbXBsZXgodSwgdikKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x = _real_1(_self);
    let _y = _imaginary_1(_self);
    return _if_3(
      _isZero_1(_y),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isNonNegative_1(_x),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(_sqrt_1(_x), 0.0);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _Complex_2(0.0, _sqrt_1(_negate_1(_x)));
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _sqrt_1(_plusSign_2(_asterisk_2(_x, _x), _asterisk_2(_y, _y)));
        let _u = _sqrt_1(_plusSign_2(_a, _x));
        let _v = _asterisk_2(_sign_1(_y), _sqrt_1(_hyphenMinus_2(_a, _x)));
        return _asterisk_2(_asterisk_2(0.5, _sqrt_1(2n)), _Complex_2(_u, _v));
      }, []),
    );
  }, ["self"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzQ29tcGxleC5pZiB7CgkJCWxldCBhID0gc2VsZi5yZWFsOwoJCQlsZXQgYiA9IHNlbGYuaW1hZ2luYXJ5OwoJCQlsZXQgYyA9IGFuT2JqZWN0LnJlYWw7CgkJCWxldCBkID0gYW5PYmplY3QuaW1hZ2luYXJ5OwoJCQlDb21wbGV4KAoJCQkJYSAtIGMsCgkJCQliIC0gZAoJCQkpCgkJfSB7CgkJCWFuT2JqZWN0LmFkYXB0VG9Db21wbGV4QW5kQXBwbHkoc2VsZiwgc3VidHJhY3QvMikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isComplex_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _real_1(_self);
        let _b = _imaginary_1(_self);
        let _c = _real_1(_anObject);
        let _d = _imaginary_1(_anObject);
        return _Complex_2(_hyphenMinus_2(_a, _c), _hyphenMinus_2(_b, _d));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToComplexAndApply_3(_anObject, _self, _subtract_2);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["times", "asterisk"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzQ29tcGxleC5pZiB7CgkJCWxldCBhID0gc2VsZi5yZWFsOwoJCQlsZXQgYiA9IHNlbGYuaW1hZ2luYXJ5OwoJCQlsZXQgYyA9IGFuT2JqZWN0LnJlYWw7CgkJCWxldCBkID0gYW5PYmplY3QuaW1hZ2luYXJ5OwoJCQlsZXQgciA9IChhICogYykgLSAoYiAqIGQpOwoJCQlsZXQgaSA9IChhICogZCkgKyAoYiAqIGMpOwoJCQlDb21wbGV4KHIsIGkpCgkJfSB7CgkJCWFuT2JqZWN0LmFkYXB0VG9Db21wbGV4QW5kQXBwbHkoc2VsZiwgdGltZXMvMikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isComplex_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _real_1(_self);
        let _b = _imaginary_1(_self);
        let _c = _real_1(_anObject);
        let _d = _imaginary_1(_anObject);
        let _r = _hyphenMinus_2(_asterisk_2(_a, _c), _asterisk_2(_b, _d));
        let _i = _plusSign_2(_asterisk_2(_a, _d), _asterisk_2(_b, _c));
        return _Complex_2(_r, _i);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToComplexAndApply_3(_anObject, _self, _times_2);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["zero"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29tcGxleCgwLjAsIDAuMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(0.0, 0.0);
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "Complex", [[
  ["Complex", "J"],
  ["real", "imaginary"],
  "eyA6cmVhbCA6aW1hZ2luYXJ5IHwKCQlpbWFnaW5hcnkuaXNGbG9hdC5pZiB7CgkJCWNoZWNrZWRDb21wbGV4KHJlYWwsIGltYWdpbmFyeSkKCQl9IHsKCQkJaW1hZ2luYXJ5LmFkYXB0VG9OdW1iZXJBbmRBcHBseShyZWFsLCBDb21wbGV4LzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_real, _imaginary) {
    /* Statements */
    return _if_3(
      _isFloat_1(_imaginary),
      sl.annotateFunction(function () {
        /* Statements */
        return _checkedComplex_2(_real, _imaginary);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_imaginary, _real, _Complex_2);
      }, []),
    );
  }, ["real", "imaginary"]),
], [
  ["GaussianInteger"],
  ["real", "imaginary"],
  "eyA6cmVhbCA6aW1hZ2luYXJ5IHwKCQlyZWFsLmlzU21hbGxJbnRlZ2VyLmlmRmFsc2UgewoJCQlyZWFsLmVycm9yKCdHYXVzc2lhbkludGVnZXI6IG5vdCBzbWFsbCBpbnRlZ2VyJywgW2ltYWdpbmFyeV0pCgkJfTsKCQlpbWFnaW5hcnkuaXNDb2xsZWN0aW9uLmlmIHsKCQkJaW1hZ2luYXJ5LmFkYXB0VG9JbnRlZ2VyQW5kQXBwbHkocmVhbCwgQ29tcGxleC8yKQoJCX0gewoJCQl1bmNoZWNrZWRDb21wbGV4KAoJCQkJcmVhbCwKCQkJCVNtYWxsSW50ZWdlcihpbWFnaW5hcnkpCgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_real, _imaginary) {
    /* Statements */
    _ifFalse_2(
      _isSmallInteger_1(_real),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_real, "GaussianInteger: not small integer", [
          _imaginary,
        ]);
      }, []),
    );
    return _if_3(
      _isCollection_1(_imaginary),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToIntegerAndApply_3(_imaginary, _real, _Complex_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedComplex_2(_real, _SmallInteger_1(_imaginary));
      }, []),
    );
  }, ["real", "imaginary"]),
], [
  ["I"],
  ["imaginary"],
  "eyA6aW1hZ2luYXJ5IHwKCQlDb21wbGV4KDAuMCwgaW1hZ2luYXJ5KQoJfQ==",
  sl.annotateFunction(function (_imaginary) {
    /* Statements */
    return _Complex_2(0.0, _imaginary);
  }, ["imaginary"]),
], [
  ["Polar"],
  ["rho", "phi"],
  "eyA6cmhvIDpwaGkgfAoJCXBoaS5pc0Zsb2F0LmlmIHsKCQkJQ29tcGxleChyaG8gKiBwaGkuY29zLCByaG8gKiBwaGkuc2luKQoJCX0gewoJCQlwaGkuYWRhcHRUb051bWJlckFuZEFwcGx5KHJobywgUG9sYXIvMikKCQl9Cgl9",
  sl.annotateFunction(function (_rho, _phi) {
    /* Statements */
    return _if_3(
      _isFloat_1(_phi),
      sl.annotateFunction(function () {
        /* Statements */
        return _Complex_2(
          _asterisk_2(_rho, _cos_1(_phi)),
          _asterisk_2(_rho, _sin_1(_phi)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_phi, _rho, _Polar_2);
      }, []),
    );
  }, ["rho", "phi"]),
], [
  ["adaptToComplexAndApply"],
  ["self", "aComplexNumber", "aFunction/2"],
  "eyA6c2VsZiA6YUNvbXBsZXhOdW1iZXIgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmlzTmFOLmlmIHsKCQkJTmFOCgkJfSB7CgkJCWFGdW5jdGlvbigKCQkJCWFDb21wbGV4TnVtYmVyLAoJCQkJdW5jaGVja2VkQ29tcGxleChzZWxmLCAwLjApCgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aComplexNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aComplexNumber, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _isNaN_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return NaN;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_2(_aComplexNumber, _uncheckedComplex_2(_self, 0.0));
      }, []),
    );
  }, ["self", "aComplexNumber", "aFunction/2"]),
], [
  ["checkedComplex"],
  ["real", "imaginary"],
  "eyA6cmVhbCA6aW1hZ2luYXJ5IHwKCQkoCgkJCXJlYWwuaXNOYU4gfCB7CgkJCQlpbWFnaW5hcnkuaXNOYU4KCQkJfQoJCSkuaWYgewoJCQlOYU4KCQl9IHsKCQkJdW5jaGVja2VkQ29tcGxleCgKCQkJCXJlYWwsCgkJCQlpbWFnaW5hcnkKCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_real, _imaginary) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _isNaN_1(_real),
        sl.annotateFunction(function () {
          /* Statements */
          return _isNaN_1(_imaginary);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return NaN;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedComplex_2(_real, _imaginary);
      }, []),
    );
  }, ["real", "imaginary"]),
], [
  ["realToComplex"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29tcGxleChzZWxmLCAwLjApCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(_self, 0.0);
  }, ["self"]),
]]);
_declareMethodList_3(["@ImplicitFloat"], "Complex", [[
  ["Complex", "J"],
  ["real", "imaginary"],
  "eyA6cmVhbCA6aW1hZ2luYXJ5IHwKCQlDb21wbGV4KEZsb2F0KHJlYWwpLCBpbWFnaW5hcnkpCgl9",
  sl.annotateFunction(function (_real, _imaginary) {
    /* Statements */
    return _Complex_2(_Float_1(_real), _imaginary);
  }, ["real", "imaginary"]),
], [
  ["I"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQ29tcGxleCgKCQkJMC4wLAoJCQlGbG9hdChzZWxmKQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedComplex_2(0.0, _Float_1(_self));
  }, ["self"]),
], [
  ["Polar"],
  ["rho", "phi"],
  "eyA6cmhvIDpwaGkgfAoJCVBvbGFyKEZsb2F0KHJobyksIHBoaSkKCX0=",
  sl.annotateFunction(function (_rho, _phi) {
    /* Statements */
    return _Polar_2(_Float_1(_rho), _phi);
  }, ["rho", "phi"]),
], [
  ["adaptToComplexAndApply"],
  ["self", "aComplexNumber", "aFunction/2"],
  "eyA6c2VsZiA6YUNvbXBsZXhOdW1iZXIgOmFGdW5jdGlvbi8yIHwKCQlhRnVuY3Rpb24oCgkJCWFDb21wbGV4TnVtYmVyLAoJCQl1bmNoZWNrZWRDb21wbGV4KEZsb2F0KHNlbGYpLCAwLjApCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _aComplexNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aComplexNumber, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(
      _aComplexNumber,
      _uncheckedComplex_2(_Float_1(_self), 0.0),
    );
  }, ["self", "aComplexNumber", "aFunction/2"]),
]]);
_declareMethodList_3(["Integer"], "Complex", [[
  ["GaussianInteger"],
  ["real", "imaginary"],
  "eyA6cmVhbCA6aW1hZ2luYXJ5IHwKCQlHYXVzc2lhbkludGVnZXIoU21hbGxJbnRlZ2VyKHJlYWwpLCBpbWFnaW5hcnkpCgl9",
  sl.annotateFunction(function (_real, _imaginary) {
    /* Statements */
    return _GaussianInteger_2(_SmallInteger_1(_real), _imaginary);
  }, ["real", "imaginary"]),
]]);
_declareMethodList_3(["@Number"], "Complex", [[
  ["cayleyTransform"],
  ["z"],
  "eyA6eiB8CgkJKHogLSAwLjBKMS4wKSAvICh6ICsgMC4wSjEuMCkKCX0=",
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _solidus_2(
      _hyphenMinus_2(_z, _Complex_2(0.0, 1.0)),
      _plusSign_2(_z, _Complex_2(0.0, 1.0)),
    );
  }, ["z"]),
], [
  ["conjugate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["imaginary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi56ZXJvCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _zero_1(_self);
  }, ["self"]),
], [
  ["isGaussianInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0ludGVnZXJWYWx1ZWROdW1iZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumber_1(_self);
  }, ["self"]),
], [
  ["isPurelyImaginary"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlmYWxzZQoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
], [
  ["real"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["realToComplex"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ29tcGxleChGbG9hdChzZWxmKSwgMC4wKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Complex_2(_Float_1(_self), 0.0);
  }, ["self"]),
]]);
_declareMethodList_3(["@Collection"], "Complex", [[
  ["adaptToComplexAndApply"],
  ["self", "aComplexNumber", "aFunction/2"],
  "eyA6c2VsZiA6YUNvbXBsZXhOdW1iZXIgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWFDb21wbGV4TnVtYmVyLmFGdW5jdGlvbihlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aComplexNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aComplexNumber, _aFunction_2",
    ); /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_2(_aComplexNumber, _each);
      }, ["each"]),
    );
  }, ["self", "aComplexNumber", "aFunction/2"]),
], [
  ["realToComplex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHJlYWxUb0NvbXBsZXgvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _realToComplex_1);
  }, ["self"]),
]]);
_declareMethodList_3(["@Sequence"], "Complex", [[
  ["Complex", "J"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9Db2xsZWN0aW9uQW5kQXBwbHkoc2VsZiwgQ29tcGxleC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_anObject, _self, _Complex_2);
  }, ["self", "anObject"]),
], [
  ["GaussianInteger"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9Db2xsZWN0aW9uQW5kQXBwbHkoc2VsZiwgR2F1c3NpYW5JbnRlZ2VyLzIpCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_anObject, _self, _GaussianInteger_2);
  }, ["self", "anObject"]),
], [
  ["Polar"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9Db2xsZWN0aW9uQW5kQXBwbHkoc2VsZiwgUG9sYXIvMikKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_anObject, _self, _Polar_2);
  }, ["self", "anObject"]),
]]);
_declareMethodList_3(["List"], "Complex", [[
  ["Complex", "listToComplex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCWxldCBbYSwgYl0gPSBlYWNoOwoJCQlDb21wbGV4KGEsIGIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 2n);
        let _a = _at_2(__SplVar1, 1n);
        let _b = _at_2(__SplVar1, 2n);
        return _Complex_2(_a, _b);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["GaussianInteger", "listToGaussianInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCWxldCBbYSwgYl0gPSBlYWNoOwoJCQlHYXVzc2lhbkludGVnZXIoYSwgYikKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_each, 2n);
        let _a = _at_2(__SplVar2, 1n);
        let _b = _at_2(__SplVar2, 2n);
        return _GaussianInteger_2(_a, _b);
      }, ["each"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Complex", [[
  ["isComplexString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBhcnRzID0gc2VsZi5zdHJpbmdTcGxpdFJlZ3VsYXJFeHByZXNzaW9uKCdqfEonKTsKCQlwYXJ0cy5zaXplID0gMkwgJiB7CgkJCXBhcnRzLmFsbFNhdGlzZnkoaXNGbG9hdFN0cmluZy8xKSAmIHsKCQkJCXBhcnRzWzJMXS5iZWdpbnNXaXRoKCctJykubm90CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _parts = _stringSplitRegularExpression_2(_self, "j|J");
    return _ampersand_2(
      _equalsSign_2(_size_1(_parts), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _allSatisfy_2(_parts, _isFloatString_1),
          sl.annotateFunction(function () {
            /* Statements */
            return _not_1(_beginsWith_2(_at_2(_parts, 2n), "-"));
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["parseComplex"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQlzZWxmLmlzQ29tcGxleFN0cmluZy5pZiB7CgkJCWxldCBbcmVhbCwgaW1hZ2luYXJ5XSA9IHNlbGYuc3RyaW5nU3BsaXRSZWd1bGFyRXhwcmVzc2lvbignanxKJyk7CgkJCUNvbXBsZXgoCgkJCQlyZWFsLnBhcnNlRmxvYXQoZWxzZUNsYXVzZS8wKSwKCQkJCWltYWdpbmFyeS5wYXJzZUZsb2F0KGVsc2VDbGF1c2UvMCkKCQkJKQoJCX0gewoJCQllbHNlQ2xhdXNlKCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    ); /* Statements */
    return _if_3(
      _isComplexString_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar3 = _assertIsOfSize_2(
          _stringSplitRegularExpression_2(_self, "j|J"),
          2n,
        );
        let _real = _at_2(__SplVar3, 1n);
        let _imaginary = _at_2(__SplVar3, 2n);
        return _Complex_2(
          _parseFloat_2(_real, _elseClause_0),
          _parseFloat_2(_imaginary, _elseClause_0),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _elseClause_0();
      }, []),
    );
  }, ["self", "elseClause/0"]),
], [
  ["parseComplex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZUNvbXBsZXggewoJCQlzZWxmLmVycm9yKCdwYXJzZUNvbXBsZXg6IGludmFsaWQgaW5wdXQnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseComplex_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseComplex: invalid input");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Record"], "Complex", [[
  ["parseComplex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5rZXlzLmNhc2VPZigKCQkJWwoJCQkJWydyZWFsJyAnaW1hZ2luYXJ5J10gLT4geyBDb21wbGV4KHNlbGZbJ3JlYWwnXSwgc2VsZlsnaW1hZ2luYXJ5J10pIH0KCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_2(_keys_1(_self), [
      _hyphenMinusGreaterThanSign_2(
        ["real", "imaginary"],
        sl.annotateFunction(function () {
          /* Statements */
          return _Complex_2(_at_2(_self, "real"), _at_2(_self, "imaginary"));
        }, []),
      ),
    ]);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Complex", [[
  ["polyominoes"],
  ["n"],
  "eyA6biB8CgkJbGV0IHJvdCA9IHsgOnAgfAoJCQkxLjBJICogcAoJCX07CgkJbGV0IHJlZiA9IHsgOnAgfAoJCQlwLmNvbGxlY3QgeyA6eCB8CgkJCQl4IC0gKDIuMCAqIHgucmVhbCkKCQkJfQoJCX07CgkJbGV0IGN5Y2xpYyA9IHsgOnAgfAoJCQlsZXQgaSA9IHA7CgkJCWxldCBhID0gW3BdOwoJCQl7CgkJCQlpIDo9IHJvdChpKTsKCQkJCWkgIT0gcAoJCQl9LndoaWxlVHJ1ZSB7CgkJCQlhLmFkZCEoaSkKCQkJfTsKCQkJYQoJCX07CgkJbGV0IGRpaGVkcmFsID0geyA6cCB8CgkJCXAuY3ljbGljLmNvbGxlY3QgeyA6eCB8CgkJCQlbeCwgcmVmKHgpXQoJCQl9LmNhdGVuYXRlCgkJfTsKCQlsZXQgY2Fub25pY2FsID0geyA6cCB8CgkJCWxldCBhID0gcC5yZWFsLm1pbjsKCQkJbGV0IGIgPSBwLmltYWdpbmFyeS5taW47CgkJCXAuY29sbGVjdCB7IDp4IHwKCQkJCXggLSAoYSArIChiICogMS4wSSkpCgkJCX0udW5pcXVlKD0pCgkJfTsKCQlsZXQgYWxsUGllY2VzID0geyA6cCB8CgkJCXAuZGloZWRyYWwuY29sbGVjdChjYW5vbmljYWwvMSkudW5pcXVlKD0pCgkJfTsKCQkobiA9IDFMKS5pZiB7CgkJCVtbMC4wSjAuMF1dCgkJfSB7CgkJCWxldCBhID0gW107CgkJCWxldCBmaWcgPSAobiAtIDFMKS5wb2x5b21pbm9lcy5jb2xsZWN0IHsgOmYgfAoJCQkJZi5jb2xsZWN0IHsgOnggfAoJCQkJCVtmLCB4ICsgMS4wLCBmLCB4ICsgMS4wSSwgZiwgeCAtIDEuMCwgZiwgeCAtIDEuMEldCgkJCQl9CgkJCX0uZmxhdHRlbi5wYXJ0aXRpb24obik7CgkJCWxldCBmID0gZmlnLmNvbGxlY3QoY2Fub25pY2FsLzEpLnVuaXF1ZSg9KS5zZWxlY3QgeyA6eCB8CgkJCQl4LnNpemUgPSBuCgkJCX07CgkJCXsKCQkJCWYgIT0gW10KCQkJfS53aGlsZVRydWUgewoJCQkJbGV0IGcgPSBmWzFMXTsKCQkJCWEgOj0gW2EsIGddOwoJCQkJZiA6PSBjb21wbGVtZW50KGYsIGFsbFBpZWNlcyhnKSkKCQkJfTsKCQkJYS5mbGF0dGVuLnBhcnRpdGlvbihuKQoJCX0KCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _rot_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      return _asterisk_2(_Complex_2(0.0, 1.0), _p);
    }, ["p"]);
    sl.splArityCheck(_rot_1, 1, "Initializer: _rot_1");
    let _ref_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      return _collect_2(
        _p,
        sl.annotateFunction(function (_x) {
          /* Statements */
          return _hyphenMinus_2(_x, _asterisk_2(2.0, _real_1(_x)));
        }, ["x"]),
      );
    }, ["p"]);
    sl.splArityCheck(_ref_1, 1, "Initializer: _ref_1");
    let _cyclic_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      let _i = _p;
      let _a = [_p];
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          _i = _rot_1(_i);
          return _exclamationMarkEqualsSign_2(_i, _p);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _addInPlace_2(_a, _i);
        }, []),
      );
      return _a;
    }, ["p"]);
    sl.splArityCheck(_cyclic_1, 1, "Initializer: _cyclic_1");
    let _dihedral_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      return _catenate_1(
        _collect_2(
          _cyclic_1(_p),
          sl.annotateFunction(function (_x) {
            /* Statements */
            return [_x, _ref_1(_x)];
          }, ["x"]),
        ),
      );
    }, ["p"]);
    sl.splArityCheck(_dihedral_1, 1, "Initializer: _dihedral_1");
    let _canonical_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      let _a = _min_1(_real_1(_p));
      let _b = _min_1(_imaginary_1(_p));
      return _unique_2(
        _collect_2(
          _p,
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _hyphenMinus_2(
              _x,
              _plusSign_2(_a, _asterisk_2(_b, _Complex_2(0.0, 1.0))),
            );
          }, ["x"]),
        ),
        _equalsSign_2,
      );
    }, ["p"]);
    sl.splArityCheck(_canonical_1, 1, "Initializer: _canonical_1");
    let _allPieces_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      return _unique_2(
        _collect_2(_dihedral_1(_p), _canonical_1),
        _equalsSign_2,
      );
    }, ["p"]);
    sl.splArityCheck(_allPieces_1, 1, "Initializer: _allPieces_1");
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return [[_Complex_2(0.0, 0.0)]];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = [];
        let _fig = _partition_2(
          _flatten_1(
            _collect_2(
              _polyominoes_1(_hyphenMinus_2(_n, 1n)),
              sl.annotateFunction(function (_f) {
                /* Statements */
                return _collect_2(
                  _f,
                  sl.annotateFunction(function (_x) {
                    /* Statements */
                    return [
                      _f,
                      _plusSign_2(_x, 1.0),
                      _f,
                      _plusSign_2(_x, _Complex_2(0.0, 1.0)),
                      _f,
                      _hyphenMinus_2(_x, 1.0),
                      _f,
                      _hyphenMinus_2(_x, _Complex_2(0.0, 1.0)),
                    ];
                  }, ["x"]),
                );
              }, ["f"]),
            ),
          ),
          _n,
        );
        let _f = _select_2(
          _unique_2(_collect_2(_fig, _canonical_1), _equalsSign_2),
          sl.annotateFunction(function (_x) {
            /* Statements */
            return _equalsSign_2(_size_1(_x), _n);
          }, ["x"]),
        );
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _exclamationMarkEqualsSign_2(_f, []);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _g = _at_2(_f, 1n);
            _a = [_a, _g];
            return _f = _complement_2(_f, _allPieces_1(_g));
          }, []),
        );
        return _partition_2(_flatten_1(_a), _n);
      }, []),
    );
  }, ["n"]),
]]);
