_declareMethodList_3(["Float", "Fraction"], "NumericalFunctions", [[
  ["cosineWave"],
  ["x"],
  "eyA6eCB8CgkJKHggKiAyLjAucGkpLmNvcwoJfQ==",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _cos_1(_asterisk_2(_x, _pi_1(2.0)));
  }, ["x"]),
], [
  ["sawtoothWave"],
  ["x"],
  "eyA6eCB8CgkJeCAlIDEuMAoJfQ==",
  sl.annotateFunction(function (_x) {
    /* Statements */
    return _percentSign_2(_x, 1.0);
  }, ["x"]),
], [
  ["squareWave"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHUgPSB4ICUgMS4wOwoJCSh1ID49IDAuNSkuaWYgewoJCQktMS4wCgkJfSB7CgkJCTEuMAoJCX0KCX0=",
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _u = _percentSign_2(_x, 1.0);
    return _if_3(
      _greaterThanSignEqualsSign_2(_u, 0.5),
      sl.annotateFunction(function () {
        /* Statements */
        return -1.0;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 1.0;
      }, []),
    );
  }, ["x"]),
], [
  ["triangleWave"],
  ["x"],
  "eyA6eCB8CgkJbGV0IHUgPSB4ICUgMS4wOwoJCSh1ID49IDAuNzUpLmlmIHsKCQkJNC4wICogKHUgLSAxLjApCgkJfSB7CgkJCSh1ID49IDAuMjUpLmlmIHsKCQkJCS0yLjAgKiAoKDIuMCAqIHUpIC0gMS4wKQoJCQl9IHsKCQkJCTQuMCAqIHUKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_x) {
    /* Statements */
    let _u = _percentSign_2(_x, 1.0);
    return _if_3(
      _greaterThanSignEqualsSign_2(_u, 0.75),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(4.0, _hyphenMinus_2(_u, 1.0));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSignEqualsSign_2(_u, 0.25),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(-2.0, _hyphenMinus_2(_asterisk_2(2.0, _u), 1.0));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(4.0, _u);
          }, []),
        );
      }, []),
    );
  }, ["x"]),
]]);
_declareMethodList_3(["List", "Range"], "NumericalFunctions", [[
  ["cosineWave"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNvc2luZVdhdmUvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _cosineWave_1);
  }, ["self"]),
], [
  ["sawtoothWave"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNhd3Rvb3RoV2F2ZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _sawtoothWave_1);
  }, ["self"]),
], [
  ["squareWave"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHNxdWFyZVdhdmUvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _squareWave_1);
  }, ["self"]),
], [
  ["triangleWave"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHRyaWFuZ2xlV2F2ZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _triangleWave_1);
  }, ["self"]),
]]);
