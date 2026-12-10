_declareType_6(
  "LaplaceDistribution",
  false,
  "LaplaceDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["mu", "beta"],
  null,
);
_declareMethodList_3(["LaplaceDistribution"], "LaplaceDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7IDp4IHwKCQkJbGV0IHkgPSAoKHggLSBtdSkuYWJzLm5lZ2F0ZSAvIGJldGEpLmV4cCAvIDI7CgkJCSh4ID49IG11KS5pZiB7CgkJCQkxIC0geQoJCQl9IHsKCQkJCXkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _beta = _beta_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _y = _solidus_2(
        _exp_1(_solidus_2(_negate_1(_abs_1(_hyphenMinus_2(_x, _mu))), _beta)),
        2n,
      );
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, _mu),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(1n, _y);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _y;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["entropy"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDIgKiBzZWxmLmJldGEpLmxvZyArIDEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_log_1(_asterisk_2(2n, _beta_1(_self))), 1n);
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
  ["mode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tdQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mu_1(_self);
  }, ["self"]),
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7IDp4IHwKCQkJKCh4IC0gbXUpLmFicy5uZWdhdGUgLyBiZXRhKS5leHAgLyAoMiAqIGJldGEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _beta = _beta_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _solidus_2(
        _exp_1(_solidus_2(_negate_1(_abs_1(_hyphenMinus_2(_x, _mu))), _beta)),
        _asterisk_2(2n, _beta),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQl7CgkJCWxldCB1ID0gcm5nLm5leHRSYW5kb21GbG9hdCAtIDAuNTsKCQkJbXUgLSAoYmV0YSAqIHUuc2lnbiAqICgxIC0gKDIgKiB1LmFicykpLmxvZykKCQl9ICEgc2hhcGUKCX0=",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _beta = _beta_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _u = _hyphenMinus_2(_nextRandomFloat_1(_rng), 0.5);
        return _hyphenMinus_2(
          _mu,
          _asterisk_2(
            _asterisk_2(_beta, _sign_1(_u)),
            _log_1(_hyphenMinus_2(1n, _asterisk_2(2n, _abs_1(_u)))),
          ),
        );
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
], [
  ["skewness"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkwCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 0n;
  }, ["unused"]),
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJMiAqIHNlbGYuYmV0YS5zcXVhcmUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(2n, _square_1(_beta_1(_self)));
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "Symbol"], "LaplaceDistribution", [[
  ["LaplaceDistribution"],
  ["mu", "beta"],
  "eyA6bXUgOmJldGEgfAoJCW5ld0xhcGxhY2VEaXN0cmlidXRpb24oKS5pbml0aWFsaXplU2xvdHMobXUsIGJldGEpCgl9",
  sl.annotateFunction(function (_mu, _beta) {
    /* Statements */
    return _initializeSlots_3(_newLaplaceDistribution_0(), _mu, _beta);
  }, ["mu", "beta"]),
]]);
