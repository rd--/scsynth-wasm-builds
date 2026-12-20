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
    function (_self) {
      let _alpha = _alpha_1(_self);
      let _beta = _beta_1(_self);
      return function (_x) {
        return _exp_1(
          _hyphenMinus_1(
            _exp_1(
              _solidus_2(_hyphenMinus_1(_hyphenMinus_2(_x, _alpha)), _beta),
            ),
          ),
        );
      };
    },
  ],
  [
    ["inverseCdf"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7IDpwIHwKCQkJKHAgPD0gMCkuaWYgewoJCQkJLUluZmluaXR5CgkJCX0gewoJCQkJKHAgPj0gMSkuaWYgewoJCQkJCUluZmluaXR5CgkJCQl9IHsKCQkJCQlhbHBoYSAtIChiZXRhICogcC5sb2cuLS5sb2cpCgkJCQl9CgkJCX0KCQl9Cgl9",
    function (_self) {
      let _alpha = _alpha_1(_self);
      let _beta = _beta_1(_self);
      return function (_p) {
        return _if_3(_lessThanSignEqualsSign_2(_p, 0n), function () {
          return -Infinity;
        }, function () {
          return _if_3(_greaterThanSignEqualsSign_2(_p, 1n), function () {
            return Infinity;
          }, function () {
            return _hyphenMinus_2(
              _alpha,
              _asterisk_2(_beta, _log_1(_hyphenMinus_1(_log_1(_p)))),
            );
          });
        });
      };
    },
  ],
  [
    ["pdf"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7IDp4IHwKCQkJbGV0IHogPSAoeCAtIGFscGhhKSAvIGJldGE7CgkJCSgxIC8gYmV0YSkJKiAoeiArIHouLS5leHApLi0uZXhwCgkJfQoJfQ==",
    function (_self) {
      let _alpha = _alpha_1(_self);
      let _beta = _beta_1(_self);
      return function (_x) {
        let _z = _solidus_2(_hyphenMinus_2(_x, _alpha), _beta);
        return _asterisk_2(
          _solidus_2(1n, _beta),
          _exp_1(_hyphenMinus_1(_plusSign_2(_z, _exp_1(_hyphenMinus_1(_z))))),
        );
      };
    },
  ],
  [
    ["randomVariate"],
    ["self", "rng", "shape"],
    "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7CgkJCWxldCB1ID0gcm5nLm5leHRSYW5kb21GbG9hdDsKCQkJYWxwaGEgLSAoYmV0YSAqIHUubG9nLi0ubG9nKQoJCX0gISBzaGFwZQoJfQ==",
    function (_self, _rng, _shape) {
      let _alpha = _alpha_1(_self);
      let _beta = _beta_1(_self);
      return _exclamationMark_2(function () {
        let _u = _nextRandomFloat_1(_rng);
        return _hyphenMinus_2(
          _alpha,
          _asterisk_2(_beta, _log_1(_hyphenMinus_1(_log_1(_u)))),
        );
      }, _shape);
    },
  ],
]);
_declareMethodList_3(["Float", "Symbol"], "ExtremeValueDistribution", [[
  ["ExtremeValueDistribution"],
  ["alpha", "beta"],
  "eyA6YWxwaGEgOmJldGEgfAoJCW5ld0V4dHJlbWVWYWx1ZURpc3RyaWJ1dGlvbigpLmluaXRpYWxpemVTbG90cyhhbHBoYSwgYmV0YSkKCX0=",
  function (_alpha, _beta) {
    return _initializeSlots_3(_newExtremeValueDistribution_0(), _alpha, _beta);
  },
]]);
