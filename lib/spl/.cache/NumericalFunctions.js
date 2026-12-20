_declareMethodList_3(["Float", "Fraction"], "NumericalFunctions", [[
  ["cosineWave"],
  ["x"],
  "eyA6eCB8CgkJKHggKiAyLjAucGkpLmNvcwoJfQ==",
  function (_x) {
    return _cos_1(_asterisk_2(_x, _pi_1(2.0)));
  },
], [["sawtoothWave"], ["x"], "eyA6eCB8CgkJeCAlIDEuMAoJfQ==", function (_x) {
  return _percentSign_2(_x, 1.0);
}], [
  ["squareWave"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHUgPSB4ICUgMS4wOwoJCSh1ID49IDAuNSkuaWYgewoJCQktMS4wCgkJfSB7CgkJCTEuMAoJCX0KCX0=",
  function (_x) {
    let _u = _percentSign_2(_x, 1.0);
    return _if_3(_greaterThanSignEqualsSign_2(_u, 0.5), function () {
      return -1.0;
    }, function () {
      return 1.0;
    });
  },
], [
  ["triangleWave"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHUgPSB4ICUgMS4wOwoJCSh1ID49IDAuNzUpLmlmIHsKCQkJNC4wICogKHUgLSAxLjApCgkJfSB7CgkJCSh1ID49IDAuMjUpLmlmIHsKCQkJCS0yLjAgKiAoKDIuMCAqIHUpIC0gMS4wKQoJCQl9IHsKCQkJCTQuMCAqIHUKCQkJfQoJCX0KCX0=",
  function (_x) {
    let _u = _percentSign_2(_x, 1.0);
    return _if_3(_greaterThanSignEqualsSign_2(_u, 0.75), function () {
      return _asterisk_2(4.0, _hyphenMinus_2(_u, 1.0));
    }, function () {
      return _if_3(_greaterThanSignEqualsSign_2(_u, 0.25), function () {
        return _asterisk_2(-2.0, _hyphenMinus_2(_asterisk_2(2.0, _u), 1.0));
      }, function () {
        return _asterisk_2(4.0, _u);
      });
    });
  },
]]);
_declareMethodList_3(["List", "Range"], "NumericalFunctions", [[
  ["cosineWave"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNvc2luZVdhdmUvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _cosineWave_1);
  },
], [
  ["sawtoothWave"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNhd3Rvb3RoV2F2ZS8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _sawtoothWave_1);
  },
], [
  ["squareWave"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNxdWFyZVdhdmUvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _squareWave_1);
  },
], [
  ["triangleWave"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHRyaWFuZ2xlV2F2ZS8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _triangleWave_1);
  },
]]);
