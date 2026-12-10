_declareMethodList_3(["@RandomNumberGenerator"], "LogisticDistribution", [[
  ["logisticDistribution"],
  ["self", "mu", "beta"],
  "eyA6c2VsZiA6bXUgOmJldGEgfAoJCWxldCB1ID0gc2VsZi5uZXh0UmFuZG9tRmxvYXQ7CgkJKHUgLyAoMSAtIHUpKS5sb2cgKiBiZXRhICsgbXUKCX0=",
  sl.annotateFunction(function (_self, _mu, _beta) {
    /* Statements */
    let _u = _nextRandomFloat_1(_self);
    return _plusSign_2(
      _asterisk_2(_log_1(_solidus_2(_u, _hyphenMinus_2(1n, _u))), _beta),
      _mu,
    );
  }, ["self", "mu", "beta"]),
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
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _beta = _beta_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _z = _exp_1(
        _hyphenMinus_1(_solidus_2(_hyphenMinus_2(_x, _mu), _beta)),
      );
      return _solidus_2(1n, _plusSign_2(1n, _z));
    }, ["x"]);
  }, ["self"]),
], [
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tdQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mu_1(_self);
  }, ["self"]),
], [
  ["median"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tdQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mu_1(_self);
  }, ["self"]),
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7IDp4IHwKCQkJbGV0IHogPSAoKHggLSBtdSkgLyBiZXRhKS4tLmV4cDsKCQkJeiAvICgoMSArIHopLnNxdWFyZSAqIGJldGEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _beta = _beta_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _z = _exp_1(
        _hyphenMinus_1(_solidus_2(_hyphenMinus_2(_x, _mu), _beta)),
      );
      return _solidus_2(_z, _asterisk_2(_square_1(_plusSign_2(1n, _z)), _beta));
    }, ["x"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7CgkJCXJuZy5sb2dpc3RpY0Rpc3RyaWJ1dGlvbihtdSwgYmV0YSkKCQl9ICEgc2hhcGUKCX0=",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _beta = _beta_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _logisticDistribution_3(_rng, _mu, _beta);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
]]);
_declareMethodList_3(["Float", "Symbol"], "LogisticDistribution", [[
  ["LogisticDistribution"],
  ["mu", "beta"],
  "eyA6bXUgOmJldGEgfAoJCW5ld0xvZ2lzdGljRGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKG11LCBiZXRhKQoJfQ==",
  sl.annotateFunction(function (_mu, _beta) {
    /* Statements */
    return _initializeSlots_3(_newLogisticDistribution_0(), _mu, _beta);
  }, ["mu", "beta"]),
]]);
