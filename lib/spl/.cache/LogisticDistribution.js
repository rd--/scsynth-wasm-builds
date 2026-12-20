_declareMethodList_3(["@RandomNumberGenerator"], "LogisticDistribution", [[
  ["logisticDistribution"],
  ["self", "mu", "beta"],
  "eyA6c2VsZiA6bXUgOmJldGEgfAoJCWxldCB1ID0gc2VsZi5uZXh0UmFuZG9tRmxvYXQ7CgkJKHUgLyAoMSAtIHUpKS5sb2cgKiBiZXRhICsgbXUKCX0=",
  function (_self, _mu, _beta) {
    let _u = _nextRandomFloat_1(_self);
    return _plusSign_2(
      _asterisk_2(_log_1(_solidus_2(_u, _hyphenMinus_2(1n, _u))), _beta),
      _mu,
    );
  },
]]);
_declareType_6(
  "LogisticDistribution",
  false,
  "LogisticDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["mu", "beta"],
  null,
);
_declareMethodList_3(["LogisticDistribution"], "LogisticDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7IDp4IHwKCQkJbGV0IHogPSAoKHggLSBtdSkgLyBiZXRhKS4tLmV4cDsKCQkJMSAvICgxICsgeikKCQl9Cgl9",
  function (_self) {
    let _mu = _mu_1(_self);
    let _beta = _beta_1(_self);
    return function (_x) {
      let _z = _exp_1(
        _hyphenMinus_1(_solidus_2(_hyphenMinus_2(_x, _mu), _beta)),
      );
      return _solidus_2(1n, _plusSign_2(1n, _z));
    };
  },
], [["mean"], ["self"], "eyA6c2VsZiB8CgkJc2VsZi5tdQoJfQ==", function (_self) {
  return _mu_1(_self);
}], [
  ["median"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tdQoJfQ==",
  function (_self) {
    return _mu_1(_self);
  },
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7IDp4IHwKCQkJbGV0IHogPSAoKHggLSBtdSkgLyBiZXRhKS4tLmV4cDsKCQkJeiAvICgoMSArIHopLnNxdWFyZSAqIGJldGEpCgkJfQoJfQ==",
  function (_self) {
    let _mu = _mu_1(_self);
    let _beta = _beta_1(_self);
    return function (_x) {
      let _z = _exp_1(
        _hyphenMinus_1(_solidus_2(_hyphenMinus_2(_x, _mu), _beta)),
      );
      return _solidus_2(_z, _asterisk_2(_square_1(_plusSign_2(1n, _z)), _beta));
    };
  },
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7CgkJCXJuZy5sb2dpc3RpY0Rpc3RyaWJ1dGlvbihtdSwgYmV0YSkKCQl9ICEgc2hhcGUKCX0=",
  function (_self, _rng, _shape) {
    let _mu = _mu_1(_self);
    let _beta = _beta_1(_self);
    return _exclamationMark_2(function () {
      return _logisticDistribution_3(_rng, _mu, _beta);
    }, _shape);
  },
]]);
_declareMethodList_3(["Float", "Symbol"], "LogisticDistribution", [[
  ["LogisticDistribution"],
  ["mu", "beta"],
  "eyA6bXUgOmJldGEgfAoJCW5ld0xvZ2lzdGljRGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKG11LCBiZXRhKQoJfQ==",
  function (_mu, _beta) {
    return _initializeSlots_3(_newLogisticDistribution_0(), _mu, _beta);
  },
]]);
