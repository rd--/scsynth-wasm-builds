/*  Requires: Cache Fraction ScalaTuning Tuning  */

_declareType_6(
  "RatioTuning",
  false,
  "RatioTuning",
  ["@Object", "@Store", "@Equal", "@Cache", "@Tuning"],
  ["name", "description", "ratios", "octave", "cache"],
  "String",
);
_declareMethodList_3(["RatioTuning"], "RatioTuning", [[
  ["cents"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYXRpb3MuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5sb2cyICogMTIwMAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _ratios_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _asterisk_2(_log2_1(_each), 1200n);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["integers"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYXRpb3MgLyBzZWxmLnJhdGlvcy5yZWR1Y2UoZ2NkLzIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_ratios_1(_self), _reduce_2(_ratios_1(_self), _gcd_2));
  }, ["self"]),
], [
  ["intervalMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnJhdGlvczsKCQluLndpdGhJbmRleENvbGxlY3QgeyA6cCA6aSB8CgkJCW4ucm90YXRlTGVmdChpIC0gMSkuY29sbGVjdCB7IDpxIHwKCQkJCShxIC8gcCkub2N0YXZlUmVkdWNlKHNlbGYub2N0YXZlKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _ratios_1(_self);
    return _withIndexCollect_2(
      _n,
      sl.annotateFunction(function (_p, _i) {
        /* Statements */
        return _collect_2(
          _rotateLeft_2(_n, _hyphenMinus_2(_i, 1n)),
          sl.annotateFunction(function (_q) {
            /* Statements */
            return _octaveReduce_2(_solidus_2(_q, _p), _octave_1(_self));
          }, ["q"]),
        );
      }, ["p", "i"]),
    );
  }, ["self"]),
], [
  ["isConstantStructure"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLmludGVydmFsTWF0cml4OwoJCWxldCB0ID0gbS50cmFuc3Bvc2U7CgkJbGV0IGkgPSBtLmZsYXR0ZW4ubnViLnJlamVjdChpc09uZS8xKTsKCQlpLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXQuY29sbGVjdCB7IDpjIHwKCQkJCWMuaW5jbHVkZXMoZWFjaCkKCQkJfS5ib29sZS5zdW0KCQl9LmFsbFNhdGlzZnkgeyA6ayB8CgkJCWsgPSAxCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = _intervalMatrix_1(_self);
    let _t = _transpose_1(_m);
    let _i = _reject_2(_nub_1(_flatten_1(_m)), _isOne_1);
    return _allSatisfy_2(
      _collect_2(
        _i,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _sum_1(
            _boole_1(_collect_2(
              _t,
              sl.annotateFunction(function (_c) {
                /* Statements */
                return _includes_2(_c, _each);
              }, ["c"]),
            )),
          );
        }, ["each"]),
      ),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _equalsSign_2(_k, 1n);
      }, ["k"]),
    );
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1JhdGlvVHVuaW5nICYgewoJCQlzZWxmLmlzRXF1YWxCeUF0TmFtZWRTbG90cygKCQkJCWFuT2JqZWN0LAoJCQkJWyduYW1lJyAnZGVzY3JpcHRpb24nICdyYXRpb3MnICdvY3RhdmUnXSwKCQkJCWFGdW5jdGlvbi8yCgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isRatioTuning_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _isEqualByAtNamedSlots_4(_self, _anObject, [
          "name",
          "description",
          "ratios",
          "octave",
        ], _aFunction_2);
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["isPythagorean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltZUxpbWl0ID0gMwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_primeLimit_1(_self), 3n);
  }, ["self"]),
], [
  ["isRational"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYXRpb3MuYWxsU2F0aXNmeShpc1JhdGlvbmFsLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_ratios_1(_self), _isRational_1);
  }, ["self"]),
], [
  ["primeLimit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3ByaW1lTGltaXQnKSB7CgkJCXNlbGYucmF0aW9zLnByaW1lTGltaXQubWF4CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "primeLimit",
      sl.annotateFunction(function () {
        /* Statements */
        return _max_1(_primeLimit_1(_ratios_1(_self)));
      }, []),
    );
  }, ["self"]),
], [
  ["primeLimit"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlhbkludGVnZXIuaXNJbnRlZ2VyVmFsdWVkTnVtYmVyLmlmIHsKCQkJc2VsZi5jYWNoZVsncHJpbWVMaW1pdCddIDo9IGFuSW50ZWdlcgoJCX0gewoJCQlzZWxmLmVycm9yKCdwcmltZUxpbWl0OiBpbnZhbGlkIGxpbWl0JykKCQl9OwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    _if_3(
      _isIntegerValuedNumber_1(_anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_cache_1(_self), "primeLimit", _anInteger);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "primeLimit: invalid limit");
      }, []),
    );
    return _self;
  }, ["self", "anInteger"]),
], [
  ["ratiosWithOctave"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYXRpb3MgKysgW3NlbGYub2N0YXZlXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSignPlusSign_2(_ratios_1(_self), [_octave_1(_self)]);
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYXRpb3Muc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_ratios_1(_self));
  }, ["self"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0FzSW5pdGlhbGl6ZVNsb3RzT21pdHRpbmcoWydjYWNoZSddKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringAsInitializeSlotsOmitting_2(_self, ["cache"]);
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "RatioTuning", [[
  ["RatioTuning"],
  ["self", "description", "ratiosOrIntegers", "octave"],
  "eyA6c2VsZiA6ZGVzY3JpcHRpb24gOnJhdGlvc09ySW50ZWdlcnMgOm9jdGF2ZSB8CgkJbGV0IHJhdGlvcyA9IHJhdGlvc09ySW50ZWdlcnM7CgkJcmF0aW9zLmFueVNhdGlzZnkoaXNGcmFjdGlvbi8xKS5pZkZhbHNlIHsKCQkJcmF0aW9zIDo9IHJhdGlvcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJRnJhY3Rpb24oZWFjaCwgcmF0aW9zLmZpcnN0KQoJCQl9CgkJfTsKCQl1bmNoZWNrZWRSYXRpb1R1bmluZyhzZWxmLCBkZXNjcmlwdGlvbiwgcmF0aW9zLCBvY3RhdmUsIFJlY29yZCgpKQoJfQ==",
  sl.annotateFunction(
    function (_self, _description, _ratiosOrIntegers, _octave) {
      /* Statements */
      let _ratios = _ratiosOrIntegers;
      _ifFalse_2(
        _anySatisfy_2(_ratios, _isFraction_1),
        sl.annotateFunction(function () {
          /* Statements */
          return _ratios = _collect_2(
            _ratios,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _Fraction_2(_each, _first_1(_ratios));
            }, ["each"]),
          );
        }, []),
      );
      return _uncheckedRatioTuning_5(
        _self,
        _description,
        _ratios,
        _octave,
        _Record_0(),
      );
    },
    ["self", "description", "ratiosOrIntegers", "octave"],
  ),
], [
  ["RatioTuning"],
  ["name", "description", "ratiosOrIntegers", "octave", "primeLimit"],
  "eyA6bmFtZSA6ZGVzY3JpcHRpb24gOnJhdGlvc09ySW50ZWdlcnMgOm9jdGF2ZSA6cHJpbWVMaW1pdCB8CgkJUmF0aW9UdW5pbmcobmFtZSwgZGVzY3JpcHRpb24sIHJhdGlvc09ySW50ZWdlcnMsIG9jdGF2ZSkucHJpbWVMaW1pdChwcmltZUxpbWl0KQoJfQ==",
  sl.annotateFunction(
    function (_name, _description, _ratiosOrIntegers, _octave, _primeLimit) {
      /* Statements */
      return _primeLimit_2(
        _RatioTuning_4(_name, _description, _ratiosOrIntegers, _octave),
        _primeLimit,
      );
    },
    ["name", "description", "ratiosOrIntegers", "octave", "primeLimit"],
  ),
]]);
_declareMethodList_3(["List"], "RatioTuning", [[
  ["RatioTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmF0aW9UdW5pbmcoCgkJCScqVW5uYW1lZCB0dW5pbmcqJywKCQkJJypVbmRlc2NyaWJlZCB0dW5pbmcqJywKCQkJc2VsZiwKCQkJMi8xCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _RatioTuning_4(
      "*Unnamed tuning*",
      "*Undescribed tuning*",
      _self,
      _Fraction_2(2n, 1n),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["ScalaTuning"], "RatioTuning", [[
  ["RatioTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmF0aW9UdW5pbmcoCgkJCXNlbGYubmFtZSwKCQkJc2VsZi5kZXNjcmlwdGlvbiwKCQkJc2VsZi5yYXRpb3MsCgkJCXNlbGYub2N0YXZlLAoJCQlzZWxmLnByaW1lTGltaXQKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _RatioTuning_5(
      _name_1(_self),
      _description_1(_self),
      _ratios_1(_self),
      _octave_1(_self),
      _primeLimit_1(_self),
    );
  }, ["self"]),
]]);
