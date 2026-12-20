_declareType_6(
  "RelativeRange",
  false,
  "RelativeRange",
  ["@Object", "@New", "@Store", "@Equal", "@Compare"],
  ["start", "stop", "step"],
  null,
);
_declareMethodList_3(["RelativeRange"], "RelativeRange", [[
  ["deriveRange"],
  ["self", "extent"],
  "eyA6c2VsZiA6ZXh0ZW50IHwKCQlsZXQgc3RhcnQgPSBzZWxmLnN0YXJ0OwoJCWxldCBzdG9wID0gc2VsZi5zdG9wOwoJCShzdGFydCA8IDEpLmlmVHJ1ZSB7CgkJCXN0YXJ0IDo9IGV4dGVudCAtIHN0YXJ0LmFicyArIDEKCQl9OwoJCShzdG9wIDwgMSkuaWZUcnVlIHsKCQkJc3RvcCA6PSBleHRlbnQgLSBzdG9wLmFicyArIDEKCQl9OwoJCVJhbmdlKHN0YXJ0LCBzdG9wLCBzZWxmLnN0ZXApCgl9",
  function (_self, _extent) {
    let _start = _start_1(_self);
    let _stop = _stop_1(_self);
    _ifTrue_2(_lessThanSign_2(_start, 1n), function () {
      return _start = _plusSign_2(_hyphenMinus_2(_extent, _abs_1(_start)), 1n);
    });
    _ifTrue_2(_lessThanSign_2(_stop, 1n), function () {
      return _stop = _plusSign_2(_hyphenMinus_2(_extent, _abs_1(_stop)), 1n);
    });
    return _Range_3(_start, _stop, _step_1(_self));
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmhhc0VxdWFsU2xvdHMoYW5PYmplY3QsIGFGdW5jdGlvbi8yKQoJfQ==",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _hasEqualSlots_3(_self, _anObject, _aFunction_2);
  },
], [
  ["isSorted"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9wIDwgMQoJfQ==",
  function (_self) {
    return _lessThanSign_2(_stop_1(_self), 1n);
  },
], [
  ["partIndex"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5hdEFsbChzZWxmLmRlcml2ZVJhbmdlKG9wZXJhbmQuc2l6ZSkpCgl9",
  function (_self, _operand) {
    return _atAll_2(_operand, _deriveRange_2(_self, _size_1(_operand)));
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lcnJvcignc2l6ZScpCgl9",
  function (_self) {
    return _error_2(_self, "size");
  },
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQluaWxMaXN0LzEKCX0=",
  function (_unused) {
    return _nilList_1;
  },
]]);
_declareMethodList_3(["Integer"], "RelativeRange", [[
  ["RelativeRange"],
  ["start", "stop", "step"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgfAoJCSgKCQkJaXNSZWxhdGl2ZVJhbmdlKHN0YXJ0LCBzdG9wLCBzdGVwKSAmIHsKCQkJCWlzSW50ZWdlclJhbmdlKHN0YXJ0LCBzdG9wLCBzdGVwKQoJCQl9CgkJKS5pZiB7CgkJCW5ld1JlbGF0aXZlUmFuZ2UoKS5pbml0aWFsaXplU2xvdHMoc3RhcnQsIHN0b3AsIHN0ZXApCgkJfSB7CgkJCVtzdGFydCwgc3RvcCwgc3RlcF0uZXJyb3IoJ1JlbGF0aXZlUmFuZ2UnKQoJCX0KCX0=",
  function (_start, _stop, _step) {
    return _if_3(
      _ampersand_2(_isRelativeRange_3(_start, _stop, _step), function () {
        return _isIntegerRange_3(_start, _stop, _step);
      }),
      function () {
        return _initializeSlots_4(_newRelativeRange_0(), _start, _stop, _step);
      },
      function () {
        return _error_2([_start, _stop, _step], "RelativeRange");
      },
    );
  },
], [
  ["isIntegerRange"],
  ["start", "stop", "step"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgfAoJCVtzdGFydCBzdG9wIHN0ZXBdLmFsbFNhdGlzZnkoaXNJbnRlZ2VyVmFsdWVkTnVtYmVyLzEpCgl9",
  function (_start, _stop, _step) {
    return _allSatisfy_2([_start, _stop, _step], _isIntegerValuedNumber_1);
  },
], [
  ["isRelativeRange"],
  ["start", "stop", "step"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgfAoJCWxldCByZWxhdGl2ZVN0YXJ0ID0gc3RhcnQuaXNOZWdhdGl2ZSAmIHsKCQkJc3RvcC5pc1Bvc2l0aXZlICYgewoJCQkJc3RlcC5pc05lZ2F0aXZlCgkJCX0KCQl9OwoJCWxldCByZWxhdGl2ZVN0b3AgPSBzdGFydC5pc1Bvc2l0aXZlICYgewoJCQlzdG9wLmlzTmVnYXRpdmUgJiB7CgkJCQlzdGVwLmlzUG9zaXRpdmUKCQkJfQoJCX07CgkJcmVsYXRpdmVTdGFydCB8fCByZWxhdGl2ZVN0b3AKCX0=",
  function (_start, _stop, _step) {
    let _relativeStart = _ampersand_2(_isNegative_1(_start), function () {
      return _ampersand_2(_isPositive_1(_stop), function () {
        return _isNegative_1(_step);
      });
    });
    let _relativeStop = _ampersand_2(_isPositive_1(_start), function () {
      return _ampersand_2(_isNegative_1(_stop), function () {
        return _isPositive_1(_step);
      });
    });
    return _verticalLineVerticalLine_2(_relativeStart, _relativeStop);
  },
], [
  ["rangeOrRelativeRange"],
  ["start", "stop", "step"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgfAoJCWlzUmVsYXRpdmVSYW5nZShzdGFydCwgc3RvcCwgc3RlcCkuaWYgewoJCQlSZWxhdGl2ZVJhbmdlKHN0YXJ0LCBzdG9wLCBzdGVwKQoJCX0gewoJCQlSYW5nZShzdGFydCwgc3RvcCwgc3RlcCkKCQl9Cgl9",
  function (_start, _stop, _step) {
    return _if_3(_isRelativeRange_3(_start, _stop, _step), function () {
      return _RelativeRange_3(_start, _stop, _step);
    }, function () {
      return _Range_3(_start, _stop, _step);
    });
  },
]]);
_declareMethodList_3(["List"], "RelativeRange", [[
  ["RelativeRange"],
  ["start", "stop", "step"],
  "eyA6c3RhcnQgOnN0b3AgOnN0ZXAgfAoJCXN0b3AuYWRhcHRUb0NvbGxlY3Rpb25BbmRBcHBseShzdGFydCkgeyA6aSA6aiB8CgkJCVJlbGF0aXZlUmFuZ2UoaSwgaiwgc3RlcCkKCQl9Cgl9",
  function (_start, _stop, _step) {
    return _adaptToCollectionAndApply_3(_stop, _start, function (_i, _j) {
      return _RelativeRange_3(_i, _j, _step);
    });
  },
]]);
