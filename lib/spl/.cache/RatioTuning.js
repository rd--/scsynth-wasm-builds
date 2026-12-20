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
  function (_self) {
    return _collect_2(_ratios_1(_self), function (_each) {
      return _asterisk_2(_log2_1(_each), 1200n);
    });
  },
], [
  ["integers"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYXRpb3MgLyBzZWxmLnJhdGlvcy5yZWR1Y2UoZ2NkLzIpCgl9",
  function (_self) {
    return _solidus_2(_ratios_1(_self), _reduce_2(_ratios_1(_self), _gcd_2));
  },
], [
  ["intervalMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnJhdGlvczsKCQluLndpdGhJbmRleENvbGxlY3QgeyA6cCA6aSB8CgkJCW4ucm90YXRlTGVmdChpIC0gMSkuY29sbGVjdCB7IDpxIHwKCQkJCShxIC8gcCkub2N0YXZlUmVkdWNlKHNlbGYub2N0YXZlKQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    let _n = _ratios_1(_self);
    return _withIndexCollect_2(_n, function (_p, _i) {
      return _collect_2(
        _rotateLeft_2(_n, _hyphenMinus_2(_i, 1n)),
        function (_q) {
          return _octaveReduce_2(_solidus_2(_q, _p), _octave_1(_self));
        },
      );
    });
  },
], [
  ["isConstantStructure"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLmludGVydmFsTWF0cml4OwoJCWxldCB0ID0gbS50cmFuc3Bvc2U7CgkJbGV0IGkgPSBtLmZsYXR0ZW4ubnViLnJlamVjdChpc09uZS8xKTsKCQlpLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXQuY29sbGVjdCB7IDpjIHwKCQkJCWMuaW5jbHVkZXMoZWFjaCkKCQkJfS5ib29sZS5zdW0KCQl9LmFsbFNhdGlzZnkgeyA6ayB8CgkJCWsgPSAxCgkJfQoJfQ==",
  function (_self) {
    let _m = _intervalMatrix_1(_self);
    let _t = _transpose_1(_m);
    let _i = _reject_2(_nub_1(_flatten_1(_m)), _isOne_1);
    return _allSatisfy_2(
      _collect_2(_i, function (_each) {
        return _sum_1(_boole_1(_collect_2(_t, function (_c) {
          return _includes_2(_c, _each);
        })));
      }),
      function (_k) {
        return _equalsSign_2(_k, 1n);
      },
    );
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1JhdGlvVHVuaW5nICYgewoJCQlzZWxmLmlzRXF1YWxCeUF0TmFtZWRTbG90cygKCQkJCWFuT2JqZWN0LAoJCQkJWyduYW1lJyAnZGVzY3JpcHRpb24nICdyYXRpb3MnICdvY3RhdmUnXSwKCQkJCWFGdW5jdGlvbi8yCgkJCSkKCQl9Cgl9",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _ampersand_2(_isRatioTuning_1(_anObject), function () {
      return _isEqualByAtNamedSlots_4(_self, _anObject, [
        "name",
        "description",
        "ratios",
        "octave",
      ], _aFunction_2);
    });
  },
], [
  ["isPythagorean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltZUxpbWl0ID0gMwoJfQ==",
  function (_self) {
    return _equalsSign_2(_primeLimit_1(_self), 3n);
  },
], [
  ["isRational"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYXRpb3MuYWxsU2F0aXNmeShpc1JhdGlvbmFsLzEpCgl9",
  function (_self) {
    return _allSatisfy_2(_ratios_1(_self), _isRational_1);
  },
], [
  ["modeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLnJhdGlvczsKCQlsZXQgbyA9IHNlbGYub2N0YXZlOwoJCWxldCBrID0gci5zaXplOwoJCTE6ay5jb2xsZWN0IHsgOmkgfAoJCQlsZXQgZCA9IHJbaV07CgkJCTE6ay5jb2xsZWN0IHsgOmogfAoJCQkJci5hdFdyYXAoaSArIGogLSAxKSAvIGQKCQkJfS5vY3RhdmVSZWR1Y2UobykKCQl9Cgl9",
  function (_self) {
    let _r = _ratios_1(_self);
    let _o = _octave_1(_self);
    let _k = _size_1(_r);
    return _collect_2(_Range_2(1n, _k), function (_i) {
      let _d = _at_2(_r, _i);
      return _octaveReduce_2(
        _collect_2(_Range_2(1n, _k), function (_j) {
          return _solidus_2(
            _atWrap_2(_r, _hyphenMinus_2(_plusSign_2(_i, _j), 1n)),
            _d,
          );
        }),
        _o,
      );
    });
  },
], [
  ["primeLimit"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3ByaW1lTGltaXQnKSB7CgkJCXNlbGYucmF0aW9zLnByaW1lTGltaXQubWF4CgkJfQoJfQ==",
  function (_self) {
    return _cached_3(_self, "primeLimit", function () {
      return _max_1(_primeLimit_1(_ratios_1(_self)));
    });
  },
], [
  ["primeLimit"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlhbkludGVnZXIuaXNJbnRlZ2VyLmlmIHsKCQkJc2VsZi5jYWNoZVsncHJpbWVMaW1pdCddIDo9IGFuSW50ZWdlcgoJCX0gewoJCQlzZWxmLmVycm9yKCdwcmltZUxpbWl0OiBpbnZhbGlkIGxpbWl0JywgYW5JbnRlZ2VyKQoJCX07CgkJc2VsZgoJfQ==",
  function (_self, _anInteger) {
    _if_3(_isInteger_1(_anInteger), function () {
      return _putInPlace_3(_cache_1(_self), "primeLimit", _anInteger);
    }, function () {
      return _error_3(_self, "primeLimit: invalid limit", _anInteger);
    });
    return _self;
  },
], [
  ["ratiosWithOctave"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYXRpb3MgKysgW3NlbGYub2N0YXZlXQoJfQ==",
  function (_self) {
    return _plusSignPlusSign_2(_ratios_1(_self), [_octave_1(_self)]);
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYXRpb3Muc2l6ZQoJfQ==",
  function (_self) {
    return _size_1(_ratios_1(_self));
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ0FzSW5pdGlhbGl6ZVNsb3RzT21pdHRpbmcoWydjYWNoZSddKQoJfQ==",
  function (_self) {
    return _storeStringAsInitializeSlotsOmitting_2(_self, ["cache"]);
  },
]]);
_declareMethodList_3(["String"], "RatioTuning", [[
  ["RatioTuning"],
  ["self", "description", "ratiosOrIntegers", "octave"],
  "eyA6c2VsZiA6ZGVzY3JpcHRpb24gOnJhdGlvc09ySW50ZWdlcnMgOm9jdGF2ZSB8CgkJbGV0IHJhdGlvcyA9IHJhdGlvc09ySW50ZWdlcnM7CgkJcmF0aW9zLmFueVNhdGlzZnkoaXNGcmFjdGlvbi8xKS5pZkZhbHNlIHsKCQkJbGV0IGQgPSByYXRpb3MuZmlyc3Q7CgkJCXJhdGlvcyA6PSByYXRpb3MuY29sbGVjdCB7IDpuIHwKCQkJCW4gLyBkCgkJCX0KCQl9OwoJCXVuY2hlY2tlZFJhdGlvVHVuaW5nKHNlbGYsIGRlc2NyaXB0aW9uLCByYXRpb3MsIG9jdGF2ZSwgUmVjb3JkKCkpCgl9",
  function (_self, _description, _ratiosOrIntegers, _octave) {
    let _ratios = _ratiosOrIntegers;
    _ifFalse_2(_anySatisfy_2(_ratios, _isFraction_1), function () {
      let _d = _first_1(_ratios);
      return _ratios = _collect_2(_ratios, function (_n) {
        return _solidus_2(_n, _d);
      });
    });
    return _uncheckedRatioTuning_5(
      _self,
      _description,
      _ratios,
      _octave,
      _Record_0(),
    );
  },
], [
  ["RatioTuning"],
  ["name", "description", "ratiosOrIntegers", "octave", "primeLimit"],
  "eyA6bmFtZSA6ZGVzY3JpcHRpb24gOnJhdGlvc09ySW50ZWdlcnMgOm9jdGF2ZSA6cHJpbWVMaW1pdCB8CgkJUmF0aW9UdW5pbmcobmFtZSwgZGVzY3JpcHRpb24sIHJhdGlvc09ySW50ZWdlcnMsIG9jdGF2ZSkucHJpbWVMaW1pdChwcmltZUxpbWl0KQoJfQ==",
  function (_name, _description, _ratiosOrIntegers, _octave, _primeLimit) {
    return _primeLimit_2(
      _RatioTuning_4(_name, _description, _ratiosOrIntegers, _octave),
      _primeLimit,
    );
  },
]]);
_declareMethodList_3(["List"], "RatioTuning", [[
  ["RatioTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmF0aW9UdW5pbmcoCgkJCScqVW5uYW1lZCB0dW5pbmcqJywKCQkJJypVbmRlc2NyaWJlZCB0dW5pbmcqJywKCQkJc2VsZiwKCQkJMi8xCgkJKQoJfQ==",
  function (_self) {
    return _RatioTuning_4(
      "*Unnamed tuning*",
      "*Undescribed tuning*",
      _self,
      _Fraction_2(2n, 1n),
    );
  },
]]);
_declareMethodList_3(["ScalaTuning"], "RatioTuning", [[
  ["RatioTuning"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmF0aW9UdW5pbmcoCgkJCXNlbGYubmFtZSwKCQkJc2VsZi5kZXNjcmlwdGlvbiwKCQkJc2VsZi5yYXRpb3MsCgkJCXNlbGYub2N0YXZlLAoJCQlzZWxmLnByaW1lTGltaXQKCQkpCgl9",
  function (_self) {
    return _RatioTuning_5(
      _name_1(_self),
      _description_1(_self),
      _ratios_1(_self),
      _octave_1(_self),
      _primeLimit_1(_self),
    );
  },
]]);
