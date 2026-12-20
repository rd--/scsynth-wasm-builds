_declareType_6("WeightedData", false, "WeightedData", ["@Object", "@Equal"], [
  "inputData",
  "weights",
], "List");
_declareMethodList_3(["WeightedData"], "WeightedData", [[
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHggPSBzZWxmLmlucHV0RGF0YTsKCQlsZXQgdyA9IHNlbGYud2VpZ2h0czsKCQkoeCAqIHcpLnN1bSAvIHcuc3VtCgl9",
  function (_self) {
    let _x = _inputData_1(_self);
    let _w = _weights_1(_self);
    return _solidus_2(_sum_1(_asterisk_2(_x, _w)), _sum_1(_w));
  },
], [
  ["median"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHggPSBzZWxmLmlucHV0RGF0YTsKCQlsZXQgdyA9IHNlbGYud2VpZ2h0czsKCQlsZXQgayA9IHguc2l6ZTsKCQlsZXQgd0ggPSB3LnN1bSAvIDI7CgkJbGV0IG8gPSB4Lm9yZGVyaW5nKGlzTGVzcy8yKTsKCQlsZXQgeE8gPSB4LmF0QWxsKG8pOwoJCWxldCB3TyA9IHcuYXRBbGwobyk7CgkJbGV0IHogPSB3Ty5wcmVmaXhTdW07CgkJbGV0IGkgPSB6LmRldGVjdEluZGV4IHsgOmVhY2ggfCBlYWNoID49IHdIIH07CgkJeE9baV0gLyogbm8gaW50ZXJwb2xhdGlvbiAqLwoJfQ==",
  function (_self) {
    let _x = _inputData_1(_self);
    let _w = _weights_1(_self);
    let _k = _size_1(_x);
    let _wH = _solidus_2(_sum_1(_w), 2n);
    let _o = _ordering_2(_x, _isLess_2);
    let _xO = _atAll_2(_x, _o);
    let _wO = _atAll_2(_w, _o);
    let _z = _prefixSum_1(_wO);
    let _i = _detectIndex_2(_z, function (_each) {
      return _greaterThanSignEqualsSign_2(_each, _wH);
    });
    return _at_2(_xO, _i);
  },
], [
  ["randomChoice"],
  ["self", "r", "shape"],
  "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCXIucmFuZG9tV2VpZ2h0ZWRDaG9pY2UoCgkJCXNlbGYuaW5wdXREYXRhLAoJCQlzZWxmLndlaWdodHMsCgkJCXNoYXBlCgkJKQoJfQ==",
  function (_self, _r, _shape) {
    return _randomWeightedChoice_4(
      _r,
      _inputData_1(_self),
      _weights_1(_self),
      _shape,
    );
  },
], [
  ["rootMeanSquare"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHggPSBzZWxmLmlucHV0RGF0YTsKCQlsZXQgdyA9IHNlbGYud2VpZ2h0czsKCQkoKHguc3F1YXJlICogdykgLyB3LnN1bSkuc3VtLnNxcnQKCX0=",
  function (_self) {
    let _x = _inputData_1(_self);
    let _w = _weights_1(_self);
    return _sqrt_1(
      _sum_1(_solidus_2(_asterisk_2(_square_1(_x), _w), _sum_1(_w))),
    );
  },
], [
  ["sampleVariance"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHggPSBzZWxmLmlucHV0RGF0YTsKCQlsZXQgdyA9IHNlbGYud2VpZ2h0czsKCQlsZXQgbXUgPSBzZWxmLm1lYW47CgkJKHcgKiAoKHggLSBtdSkgXiAyKSkuc3VtIC8gdy5zdW0KCX0=",
  function (_self) {
    let _x = _inputData_1(_self);
    let _w = _weights_1(_self);
    let _mu = _mean_1(_self);
    return _solidus_2(
      _sum_1(_asterisk_2(_w, _circumflexAccent_2(_hyphenMinus_2(_x, _mu), 2n))),
      _sum_1(_w),
    );
  },
], [
  ["standardDeviation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YXJpYW5jZS5zcXJ0Cgl9",
  function (_self) {
    return _sqrt_1(_variance_1(_self));
  },
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHggPSBzZWxmLmlucHV0RGF0YTsKCQlsZXQgdyA9IHNlbGYud2VpZ2h0czsKCQlsZXQgd1N1bSA9IHcuc3VtOwoJCWxldCB2ID0gdy5zcXVhcmUuc3VtOwoJCWxldCBuID0geC5zaXplOwoJCWxldCBtdSA9IHNlbGYubWVhbjsKCQkod1N1bSAvICh3U3VtLnNxdWFyZSAtIHYpKSAqICh3ICogKCh4IC0gbXUpIF4gMikpLnN1bQoJfQ==",
  function (_self) {
    let _x = _inputData_1(_self);
    let _w = _weights_1(_self);
    let _wSum = _sum_1(_w);
    let _v = _sum_1(_square_1(_w));
    let _n = _size_1(_x);
    let _mu = _mean_1(_self);
    return _asterisk_2(
      _solidus_2(_wSum, _hyphenMinus_2(_square_1(_wSum), _v)),
      _sum_1(_asterisk_2(_w, _circumflexAccent_2(_hyphenMinus_2(_x, _mu), 2n))),
    );
  },
]]);
_declareMethodList_3(["List"], "WeightedData", [[
  ["WeightedData"],
  ["x", "wSpecifier"],
  "eyA6eCA6d1NwZWNpZmllciB8CgkJbGV0IHcgPSB3U3BlY2lmaWVyLmlzRnVuY3Rpb24uaWYgewoJCQl4LmNvbGxlY3Qod1NwZWNpZmllcikKCQl9IHsKCQkJd1NwZWNpZmllcgoJCX07CgkJdW5jaGVja2VkV2VpZ2h0ZWREYXRhKHgsIHcpCgl9",
  function (_x, _wSpecifier) {
    let _w = _if_3(_isFunction_1(_wSpecifier), function () {
      return _collect_2(_x, _wSpecifier);
    }, function () {
      return _wSpecifier;
    });
    return _uncheckedWeightedData_2(_x, _w);
  },
]]);
