_declareMethodList_3(["@RandomNumberGenerator"], "BetaBinomialDistribution", [[
  ["betaBinomialDistribution"],
  ["self", "alpha", "beta", "n"],
  "eyA6c2VsZiA6YWxwaGEgOmJldGEgOm4gfAoJCWxldCBwID0gc2VsZi5iZXRhRGlzdHJpYnV0aW9uKGFscGhhLCBiZXRhKTsKCQlzZWxmLmJpbm9taWFsRGlzdHJpYnV0aW9uKG4sIHApCgl9",
  function (_self, _alpha, _beta, _n) {
    let _p = _betaDistribution_3(_self, _alpha, _beta);
    return _binomialDistribution_3(_self, _n, _p);
  },
]]);
_declareType_6(
  "BetaBinomialDistribution",
  false,
  "BetaBinomialDistribution",
  ["@Object", "@Store", "@Equal", "@ProbabilityDistribution"],
  ["alpha", "beta", "n"],
  null,
);
_declareMethodList_3(["BetaBinomialDistribution"], "BetaBinomialDistribution", [
  [
    ["mean"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQlsZXQgbiA9IHNlbGYubjsKCQkobiAqIGFscGhhKSAvIChhbHBoYSArIGJldGEpCgl9",
    function (_self) {
      let _alpha = _alpha_1(_self);
      let _beta = _beta_1(_self);
      let _n = _n_1(_self);
      return _solidus_2(_asterisk_2(_n, _alpha), _plusSign_2(_alpha, _beta));
    },
  ],
  [
    ["pdf"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQlsZXQgbiA9IHNlbGYubjsKCQl7IDp4IHwKCQkJYmlub21pYWwobiwgeCkgKiAoYmV0YSh4ICsgYWxwaGEsIG4gLSB4ICsgYmV0YSkgLyBiZXRhKGFscGhhLCBiZXRhKSkKCQl9Cgl9",
    function (_self) {
      let _alpha = _alpha_1(_self);
      let _beta = _beta_1(_self);
      let _n = _n_1(_self);
      return function (_x) {
        return _asterisk_2(
          _binomial_2(_n, _x),
          _solidus_2(
            _beta_2(
              _plusSign_2(_x, _alpha),
              _plusSign_2(_hyphenMinus_2(_n, _x), _beta),
            ),
            _beta_2(_alpha, _beta),
          ),
        );
      };
    },
  ],
  [
    ["randomVariate"],
    ["self", "rng", "shape"],
    "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQlsZXQgbiA9IHNlbGYubjsKCQl7CgkJCXJuZy5iZXRhQmlub21pYWxEaXN0cmlidXRpb24oYWxwaGEsIGJldGEsIG4pCgkJfSAhIHNoYXBlCgl9",
    function (_self, _rng, _shape) {
      let _alpha = _alpha_1(_self);
      let _beta = _beta_1(_self);
      let _n = _n_1(_self);
      return _exclamationMark_2(function () {
        return _betaBinomialDistribution_4(_rng, _alpha, _beta, _n);
      }, _shape);
    },
  ],
  [
    ["variance"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQlsZXQgbiA9IHNlbGYubjsKCQkobiAqIGFscGhhICogYmV0YSAqIChuICsgKGFscGhhICogYmV0YSkpKSAvICgoKGFscGhhICsgYmV0YSkgXiAyKSArICgxICsgYWxwaGEgKyBiZXRhKSkKCX0=",
    function (_self) {
      let _alpha = _alpha_1(_self);
      let _beta = _beta_1(_self);
      let _n = _n_1(_self);
      return _solidus_2(
        _asterisk_2(
          _asterisk_2(_asterisk_2(_n, _alpha), _beta),
          _plusSign_2(_n, _asterisk_2(_alpha, _beta)),
        ),
        _plusSign_2(
          _circumflexAccent_2(_plusSign_2(_alpha, _beta), 2n),
          _plusSign_2(_plusSign_2(1n, _alpha), _beta),
        ),
      );
    },
  ],
]);
_declareMethodList_3(
  ["Float", "Fraction", "Symbol"],
  "BetaBinomialDistribution",
  [[
    ["BetaBinomialDistribution"],
    ["alpha", "beta", "n"],
    "eyA6YWxwaGEgOmJldGEgOm4gfAoJCW5ld0JldGFCaW5vbWlhbERpc3RyaWJ1dGlvbigpLmluaXRpYWxpemVTbG90cyhhbHBoYSwgYmV0YSwgbikKCX0=",
    function (_alpha, _beta, _n) {
      return _initializeSlots_4(
        _newBetaBinomialDistribution_0(),
        _alpha,
        _beta,
        _n,
      );
    },
  ]],
);
