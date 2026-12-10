_declareMethodList_3(["Float"], "BipolarCoordinates", [[
  ["fromBipolarCoordinates"],
  ["a", "v"],
  "eyA6YSA6diB8CgkJdi5pc1ZlY3Rvci5pZiB7CgkJCWxldCBbc2lnbWEsIHRhdV0gPSB2OwoJCQlsZXQgeCA9IGEgKiAodGF1LnNpbmggLyAodGF1LmNvc2ggLSBzaWdtYS5jb3MpKTsKCQkJbGV0IHkgPSBhICogKHNpZ21hLnNpbiAvICh0YXUuY29zaCAtIHNpZ21hLmNvcykpOwoJCQlbeCwgeV0KCQl9IHsKCQkJdi5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJZnJvbUJpcG9sYXJDb29yZGluYXRlcyhhLCBlYWNoKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _v) {
    /* Statements */
    return _if_3(
      _isVector_1(_v),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_v, 2n);
        let _sigma = _at_2(__SplVar1, 1n);
        let _tau = _at_2(__SplVar1, 2n);
        let _x = _asterisk_2(
          _a,
          _solidus_2(
            _sinh_1(_tau),
            _hyphenMinus_2(_cosh_1(_tau), _cos_1(_sigma)),
          ),
        );
        let _y = _asterisk_2(
          _a,
          _solidus_2(
            _sin_1(_sigma),
            _hyphenMinus_2(_cosh_1(_tau), _cos_1(_sigma)),
          ),
        );
        return [_x, _y];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _v,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _fromBipolarCoordinates_2(_a, _each);
          }, ["each"]),
        );
      }, []),
    );
  }, ["a", "v"]),
]]);
