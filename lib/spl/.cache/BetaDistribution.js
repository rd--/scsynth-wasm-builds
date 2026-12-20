_declareMethodList_3(["@RandomNumberGenerator"], "BetaDistribution", [[
  ["betaDistribution"],
  ["self", "alpha", "beta"],
  "eyA6c2VsZiA6YWxwaGEgOmJldGEgfAoJCWxldCB4ID0gc2VsZi5nYW1tYURpc3RyaWJ1dGlvbihhbHBoYSwgMS4wKTsKCQlsZXQgeSA9IHNlbGYuZ2FtbWFEaXN0cmlidXRpb24oYmV0YSwgMS4wKTsKCQl4IC8gKHggKyB5KQoJfQ==",
  function (_self, _alpha, _beta) {
    let _x = _gammaDistribution_3(_self, _alpha, 1.0);
    let _y = _gammaDistribution_3(_self, _beta, 1.0);
    return _solidus_2(_x, _plusSign_2(_x, _y));
  },
]]);
_declareType_6(
  "BetaDistribution",
  false,
  "BetaDistribution",
  ["@Object", "@Store", "@Equal", "@ProbabilityDistribution"],
  ["alpha", "beta"],
  null,
);
_declareMethodList_3(["BetaDistribution"], "BetaDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7IDp4IHwKCQkJeC5iZXRhUmVndWxhcml6ZWQoYWxwaGEsIGJldGEpCgkJfQoJfQ==",
  function (_self) {
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return function (_x) {
      return _betaRegularized_3(_x, _alpha, _beta);
    };
  },
], [
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQlhbHBoYSAvIChhbHBoYSArIGJldGEpCgl9",
  function (_self) {
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return _solidus_2(_alpha, _plusSign_2(_alpha, _beta));
  },
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7IDp4IHwKCQkJeC5pc0JldHdlZW4oMC4wLCAxLjApLmlmIHsKCQkJCWxldCBiID0gKGFscGhhLmdhbW1hICogYmV0YS5nYW1tYSkgLyAoYWxwaGEgKyBiZXRhKS5nYW1tYTsKCQkJCSgoeCBeIChhbHBoYSAtIDEuMCkpICogKCgxLjAgLSB4KSBeIChiZXRhIC0gMS4wKSkpIC8gYgoJCQl9IHsKCQkJCTAuMAoJCQl9CgkJfQoJfQ==",
  function (_self) {
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return function (_x) {
      return _if_3(_isBetween_3(_x, 0.0, 1.0), function () {
        let _b = _solidus_2(
          _asterisk_2(_gamma_1(_alpha), _gamma_1(_beta)),
          _gamma_1(_plusSign_2(_alpha, _beta)),
        );
        return _solidus_2(
          _asterisk_2(
            _circumflexAccent_2(_x, _hyphenMinus_2(_alpha, 1.0)),
            _circumflexAccent_2(
              _hyphenMinus_2(1.0, _x),
              _hyphenMinus_2(_beta, 1.0),
            ),
          ),
          _b,
        );
      }, function () {
        return 0.0;
      });
    };
  },
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7CgkJCXJuZy5iZXRhRGlzdHJpYnV0aW9uKGFscGhhLCBiZXRhKQoJCX0gISBzaGFwZQoJfQ==",
  function (_self, _rng, _shape) {
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    return _exclamationMark_2(function () {
      return _betaDistribution_3(_rng, _alpha, _beta);
    }, _shape);
  },
]]);
_declareMethodList_3(["Float", "Symbol"], "BetaDistribution", [[
  ["BetaDistribution"],
  ["alpha", "beta"],
  "eyA6YWxwaGEgOmJldGEgfAoJCW5ld0JldGFEaXN0cmlidXRpb24oKS5pbml0aWFsaXplU2xvdHMoYWxwaGEsIGJldGEpCgl9",
  function (_alpha, _beta) {
    return _initializeSlots_3(_newBetaDistribution_0(), _alpha, _beta);
  },
]]);
