_declareType_6(
  "ExtremeValueDistribution",
  false,
  "ExtremeValueDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["alpha", "beta"],
  null,
);
_declareMethodList_3(["ExtremeValueDistribution"], "ExtremeValueDistribution", [
  [
    ["cdf"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7IDp4IHwKCQkJKCh4IC0gYWxwaGEpLi0gLyBiZXRhKS5leHAuLS5leHAKCQl9Cgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      let _alpha = _alpha_1(_self);
      let _beta = _beta_1(_self);
      return sl.annotateFunction(function (_x) {
        /* Statements */
        return _exp_1(
          _hyphenMinus_1(
            _exp_1(
              _solidus_2(_hyphenMinus_1(_hyphenMinus_2(_x, _alpha)), _beta),
            ),
          ),
        );
      }, ["x"]);
    }, ["self"]),
  ],
  [
    ["inverseCdf"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7IDpwIHwKCQkJKHAgPD0gMCkuaWYgewoJCQkJLUluZmluaXR5CgkJCX0gewoJCQkJKHAgPj0gMSkuaWYgewoJCQkJCUluZmluaXR5CgkJCQl9IHsKCQkJCQlhbHBoYSAtIChiZXRhICogcC5sb2cuLS5sb2cpCgkJCQl9CgkJCX0KCQl9Cgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      let _alpha = _alpha_1(_self);
      let _beta = _beta_1(_self);
      return sl.annotateFunction(function (_p) {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_p, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return -Infinity;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _greaterThanSignEqualsSign_2(_p, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return Infinity;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinus_2(
                  _alpha,
                  _asterisk_2(_beta, _log_1(_hyphenMinus_1(_log_1(_p)))),
                );
              }, []),
            );
          }, []),
        );
      }, ["p"]);
    }, ["self"]),
  ],
  [
    ["pdf"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7IDp4IHwKCQkJbGV0IHogPSAoeCAtIGFscGhhKSAvIGJldGE7CgkJCSgxIC8gYmV0YSkJKiAoeiArIHouLS5leHApLi0uZXhwCgkJfQoJfQ==",
    sl.annotateFunction(function (_self) {
      /* Statements */
      let _alpha = _alpha_1(_self);
      let _beta = _beta_1(_self);
      return sl.annotateFunction(function (_x) {
        /* Statements */
        let _z = _solidus_2(_hyphenMinus_2(_x, _alpha), _beta);
        return _asterisk_2(
          _solidus_2(1n, _beta),
          _exp_1(_hyphenMinus_1(_plusSign_2(_z, _exp_1(_hyphenMinus_1(_z))))),
        );
      }, ["x"]);
    }, ["self"]),
  ],
  [
    ["randomVariate"],
    ["self", "rng", "shape"],
    "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7CgkJCWxldCB1ID0gcm5nLm5leHRSYW5kb21GbG9hdDsKCQkJYWxwaGEgLSAoYmV0YSAqIHUubG9nLi0ubG9nKQoJCX0gISBzaGFwZQoJfQ==",
    sl.annotateFunction(function (_self, _rng, _shape) {
      /* Statements */
      let _alpha = _alpha_1(_self);
      let _beta = _beta_1(_self);
      return _exclamationMark_2(
        sl.annotateFunction(function () {
          /* Statements */
          let _u = _nextRandomFloat_1(_rng);
          return _hyphenMinus_2(
            _alpha,
            _asterisk_2(_beta, _log_1(_hyphenMinus_1(_log_1(_u)))),
          );
        }, []),
        _shape,
      );
    }, ["self", "rng", "shape"]),
  ],
]);
_declareMethodList_3(["Float", "Symbol"], "ExtremeValueDistribution", [[
  ["ExtremeValueDistribution"],
  ["alpha", "beta"],
  "eyA6YWxwaGEgOmJldGEgfAoJCW5ld0V4dHJlbWVWYWx1ZURpc3RyaWJ1dGlvbigpLmluaXRpYWxpemVTbG90cyhhbHBoYSwgYmV0YSkKCX0=",
  sl.annotateFunction(function (_alpha, _beta) {
    /* Statements */
    return _initializeSlots_3(_newExtremeValueDistribution_0(), _alpha, _beta);
  }, ["alpha", "beta"]),
]]);
