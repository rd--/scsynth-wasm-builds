_declareMethodList_3(["@RandomNumberGenerator"], "PoissonDistribution", [[
  ["poissonDistribution"],
  ["self", "mu"],
  "eyA6c2VsZiA6bXUgfAoJCWxldCBrID0gMEw7CgkJbGV0IHIgPSBzZWxmLm5leHRSYW5kb21GbG9hdDsKCQlsZXQgdCA9IG11Lm5lZ2F0ZS5leHA7CgkJewoJCQlyID4gdAoJCX0ud2hpbGVUcnVlIHsKCQkJayA6PSBrICsgMUw7CgkJCXIgOj0gciAqIHNlbGYubmV4dFJhbmRvbUZsb2F0CgkJfTsKCQlrCgl9",
  sl.annotateFunction(function (_self, _mu) {
    /* Statements */
    let _k = 0n;
    let _r = _nextRandomFloat_1(_self);
    let _t = _exp_1(_negate_1(_mu));
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_r, _t);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _k = _plusSign_2(_k, 1n);
        return _r = _asterisk_2(_r, _nextRandomFloat_1(_self));
      }, []),
    );
    return _k;
  }, ["self", "mu"]),
]]);
_declareType_6(
  "PoissonDistribution",
  false,
  "PoissonDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["mu"],
  null,
);
_declareMethodList_3(["PoissonDistribution"], "PoissonDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgYSA9IG11Li0uZXhwOwoJCXsgOnggfAoJCQkwLjAudG8oeCkuY29sbGVjdCB7IDppIHwKCQkJCShhICogKG11IF4gaSkpIC8gaS4hCgkJCX0uc3VtCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _a = _exp_1(_hyphenMinus_1(_mu));
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _sum_1(
        _collect_2(
          _to_2(0.0, _x),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _solidus_2(
              _asterisk_2(_a, _circumflexAccent_2(_mu, _i)),
              _exclamationMark_1(_i),
            );
          }, ["i"]),
        ),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["kurtosis"],
  ["self"],
  "eyA6c2VsZiB8CgkJMy4wICsgKDEuMCAvIHNlbGYubXUpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(3.0, _solidus_2(1.0, _mu_1(_self)));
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
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQl7IDp4IHwKCQkJKHggKiBtdS5sb2cgLSBtdSAtICh4ICsgMS4wKS5sb2dHYW1tYSkuZXhwCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _exp_1(
        _hyphenMinus_2(
          _hyphenMinus_2(_asterisk_2(_x, _log_1(_mu)), _mu),
          _logGamma_1(_plusSign_2(_x, 1.0)),
        ),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQl7CgkJCXJuZy5wb2lzc29uRGlzdHJpYnV0aW9uKG11KQoJCX0gISBzaGFwZQoJfQ==",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _mu = _mu_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _poissonDistribution_2(_rng, _mu);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
], [
  ["skewness"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS4wIC8gc2VsZi5tdS5zcXJ0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1.0, _sqrt_1(_mu_1(_self)));
  }, ["self"]),
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tdQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mu_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(
  ["Float", "@ImplicitFloat", "Symbol"],
  "PoissonDistribution",
  [[
    ["PoissonDistribution"],
    ["mu"],
    "eyA6bXUgfAoJCW5ld1BvaXNzb25EaXN0cmlidXRpb24oKS5pbml0aWFsaXplU2xvdHMobXUpCgl9",
    sl.annotateFunction(function (_mu) {
      /* Statements */
      return _initializeSlots_2(_newPoissonDistribution_0(), _mu);
    }, ["mu"]),
  ]],
);
