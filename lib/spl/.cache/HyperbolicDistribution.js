_declareType_6(
  "HyperbolicDistribution",
  false,
  "HyperbolicDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["alpha", "beta", "delta", "mu"],
  null,
);
_declareMethodList_3(["HyperbolicDistribution"], "HyperbolicDistribution", [[
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgYmV0YSA9IHNlbGYuYmV0YTsKCQlsZXQgZGVsdGEgPSBzZWxmLmRlbHRhOwoJCWxldCBtdSA9IHNlbGYubXU7CgkJbGV0IHAgPSAoYWxwaGEuc3F1YXJlIC0gYmV0YS5zcXVhcmUpLnNxcnQ7CgkJbGV0IHEgPSAyICogYWxwaGEgKiBkZWx0YSAqIGJlc3NlbEsoMSwgcCAqIGRlbHRhKTsKCQl7IDp4IHwKCQkJbGV0IGIgPSBiZXRhICogKHggLSBtdSk7CgkJCWxldCBhID0gYWxwaGEgKiAoZGVsdGEuc3F1YXJlICsgKHggLSBtdSkuc3F1YXJlKS5zcXJ0OwoJCQkoYiAtIGEpLmV4cCAqIHAgLyBxCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _beta = _beta_1(_self);
    let _delta = _delta_1(_self);
    let _mu = _mu_1(_self);
    let _p = _sqrt_1(_hyphenMinus_2(_square_1(_alpha), _square_1(_beta)));
    let _q = _asterisk_2(
      _asterisk_2(_asterisk_2(2n, _alpha), _delta),
      _besselK_2(1n, _asterisk_2(_p, _delta)),
    );
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _b = _asterisk_2(_beta, _hyphenMinus_2(_x, _mu));
      let _a = _asterisk_2(
        _alpha,
        _sqrt_1(
          _plusSign_2(_square_1(_delta), _square_1(_hyphenMinus_2(_x, _mu))),
        ),
      );
      return _solidus_2(_asterisk_2(_exp_1(_hyphenMinus_2(_b, _a)), _p), _q);
    }, ["x"]);
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "HyperbolicDistribution", [[
  ["HyperbolicDistribution"],
  ["alpha", "beta", "delta", "mu"],
  "eyA6YWxwaGEgOmJldGEgOmRlbHRhIDptdSB8CgkJbmV3SHlwZXJib2xpY0Rpc3RyaWJ1dGlvbigpLmluaXRpYWxpemVTbG90cyhhbHBoYSwgYmV0YSwgZGVsdGEsIG11KQoJfQ==",
  sl.annotateFunction(function (_alpha, _beta, _delta, _mu) {
    /* Statements */
    return _initializeSlots_5(
      _newHyperbolicDistribution_0(),
      _alpha,
      _beta,
      _delta,
      _mu,
    );
  }, ["alpha", "beta", "delta", "mu"]),
]]);
